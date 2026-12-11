#!/usr/bin/env node
/**
 * Rockclimber room server: rooms for climbing together (one WebSocket per player).
 *
 * The game itself is static files (served by Caddy / GitHub Pages). Only rooms talk to this server. Each room has a
 * 5-letter code, a name, the route (seed + level) and a mode:
 *   competitive    up to 4 players, one climber each (slot = lane), everyone on their own rope: first to the top wins.
 *   collaborative  up to 8 people sharing up to 4 climbers: each climber has a Hands person and a Feet person
 *                  (roles: id -> {char, role}). People pick a free spot; a new person gets the first free one.
 * The server relays each player's messages to the others in the room:
 *   client -> server: create {name, seed, level, mode} | join {code} | state {s} | clip {x, y} | pick {char, role}
 *                     | swap {with} | to {id, m} | leave
 *   server -> client: welcome {...room, you, slot, mode, roles} | join {p} | leave {id} | state {id, s}
 *                     | clip {x, y, by: id} | roles {roles} | from {id, m} | refused {why} | error {why}
 * `swap` trades Hands and Feet between the two people of one climber (sent by the one who accepted the other's request).
 * `to` delivers a message to one player of the room (collaborative: the Feet person sends foot moves to their Hands
 * person, who runs the climber). A room stays open while anyone is in it (and EMPTY_GRACE_MS after the last one
 * leaves, so a reload can rejoin).
 *
 * Env: PORT (8080), HOST (0.0.0.0; the Lightsail setup binds 127.0.0.1 behind Caddy),
 *      ALLOWED_ORIGINS (comma-separated site origins allowed to connect; empty = any), MAX_ROOMS (2000).
 * GET /health answers "ok …" (for checking the server is up).
 */
import { createServer } from 'node:http';
import { WebSocketServer } from 'ws';

const PORT = Number(process.env.PORT || 8080);
const HOST = process.env.HOST || '0.0.0.0';
const ORIGINS = (process.env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim().replace(/\/$/, '')).filter(Boolean);
const MAX_ROOMS = Number(process.env.MAX_ROOMS || 2000);
const LANES = 4, CODE_LEN = 5, EMPTY_GRACE_MS = 60_000;
const MAX_PLAYERS = { competitive: 4, collab: 8 };
const LEVELS = new Set(['easy', 'normal', 'hard']);
const ROLES = ['hands', 'feet'];
const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // no 0/O, 1/I/L

/** code -> { code, name, seed, level, mode, players: Map<id, ws>, roles: Map<id, {char, role}>, emptyTimer } */
const rooms = new Map();

const http = createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'content-type': 'text/plain' });
    res.end(`ok · ${rooms.size} rooms · ${wss.clients.size} players\n`);
    return;
  }
  res.writeHead(404, { 'content-type': 'text/plain' }); res.end('Rockclimber room server\n');
});

const wss = new WebSocketServer({
  server: http,
  maxPayload: 16 * 1024,
  verifyClient: ({ origin }, cb) => {
    const ok = !ORIGINS.length || ORIGINS.includes(String(origin || '').replace(/\/$/, ''));
    if (!ok) console.warn('refused origin', origin);
    cb(ok, 403, 'Origin not allowed');
  },
});

const send = (ws, m) => { if (ws.readyState === 1) ws.send(JSON.stringify(m)); };
const toOthers = (room, except, m) => { const s = JSON.stringify(m); for (const p of room.players.values()) if (p !== except && p.readyState === 1) p.send(s); };
const toAll = (room, m) => toOthers(room, null, m);
const num = (v, lo, hi) => (typeof v === 'number' && Number.isFinite(v) && v >= lo && v <= hi ? v : null);
const cleanName = s => String(s ?? '').replace(/[<>]/g, '').trim().slice(0, 24) || 'Climbing team';
const rolesOf = room => Object.fromEntries(room.roles);
function newCode() {
  for (let i = 0; i < 50; i++) {
    const c = Array.from({ length: CODE_LEN }, () => ALPHABET[Math.floor(Math.random() * ALPHABET.length)]).join('');
    if (!rooms.has(c)) return c;
  }
  return null;
}
/** Collaborative: the first free climber spot (a climber's Hands first, then its Feet). */
function freeSpot(room) {
  const taken = new Set([...room.roles.values()].map(r => r.char + r.role));
  for (let char = 0; char < LANES; char++) for (const role of ROLES) if (!taken.has(char + role)) return { char, role };
  return null;
}

function enter(ws, room) {
  const max = MAX_PLAYERS[room.mode];
  const used = new Set([...room.players.values()].map(p => p.slot));
  const slot = [...Array(max).keys()].find(i => !used.has(i));
  if (slot == null) { send(ws, { t: 'error', why: 'full' }); return; }
  clearTimeout(room.emptyTimer); room.emptyTimer = null;
  ws.room = room; ws.slot = slot;
  if (room.mode === 'collab') room.roles.set(ws.id, freeSpot(room));
  send(ws, {
    t: 'welcome', you: ws.id, slot, code: room.code, roomName: room.name, seed: room.seed, level: room.level, lanes: LANES,
    mode: room.mode, roles: rolesOf(room), players: [...room.players.values()].map(p => ({ id: p.id, slot: p.slot })),
  });
  room.players.set(ws.id, ws);
  toOthers(room, ws, { t: 'join', p: { id: ws.id, slot } });
  if (room.mode === 'collab') toOthers(room, ws, { t: 'roles', roles: rolesOf(room) });
}

function leave(ws) {
  const room = ws.room;
  if (!room) return;
  ws.room = null;
  room.players.delete(ws.id);
  toOthers(room, ws, { t: 'leave', id: ws.id });
  if (room.roles.delete(ws.id)) toAll(room, { t: 'roles', roles: rolesOf(room) });
  if (!room.players.size) room.emptyTimer = setTimeout(() => { if (!room.players.size) rooms.delete(room.code); }, EMPTY_GRACE_MS);
}

function handle(ws, m) {
  const room = ws.room;
  switch (m.t) {
    case 'create': {
      if (room) return;
      if (rooms.size >= MAX_ROOMS) return send(ws, { t: 'error', why: 'busy' });
      const code = newCode();
      if (!code) return send(ws, { t: 'error', why: 'busy' });
      const r = {
        code, name: cleanName(m.name), seed: Math.trunc(num(m.seed, -1e9, 1e9) ?? 777), level: LEVELS.has(m.level) ? m.level : 'normal',
        mode: m.mode === 'collab' ? 'collab' : 'competitive', players: new Map(), roles: new Map(), emptyTimer: null,
      };
      rooms.set(code, r);
      return enter(ws, r);
    }
    case 'join': {
      if (room) leave(ws);
      const r = rooms.get(String(m.code || '').toUpperCase());
      if (!r) return send(ws, { t: 'error', why: 'no-room' });
      return enter(ws, r);
    }
    case 'state': {
      if (!room || !m.s || !Array.isArray(m.s.p) || m.s.p.length !== 45) return;
      const s = m.s;
      if (!s.p.every(v => typeof v === 'number' && Number.isFinite(v) && Math.abs(v) < 1e6)) return;
      const out = { p: s.p, g: (s.g | 0) & 3, h: num(s.h, 0, 100) ?? 0, m: String(s.m ?? '').slice(0, 12), f: Math.min(1e6, s.f | 0), tm: Math.min(1e7, s.tm | 0) };
      // collaborative: the climber's stance (hold of each limb, hips), so the partner can mirror it
      if (Array.isArray(s.hs) && s.hs.length === 4 && s.hs.every(v => Number.isInteger(v) && v >= -1 && v < 1e5)) out.hs = s.hs;
      if (Array.isArray(s.bp) && s.bp.length === 3 && s.bp.every(v => Number.isFinite(v) && Math.abs(v) < 1e6)) out.bp = s.bp;
      if (Array.isArray(s.gr) && s.gr.length === 2 && s.gr.every(v => Number.isFinite(v))) out.gr = s.gr;
      if (Number.isInteger(s.mv)) out.mv = s.mv;
      return toOthers(room, ws, { t: 'state', id: ws.id, s: out });
    }
    case 'clip': {
      const x = num(m.x, -50, 50), y = num(m.y, 0, 100);
      if (!room || x == null || y == null) return;
      return toOthers(room, ws, { t: 'clip', x, y, by: ws.id });
    }
    case 'pick': {
      if (!room || room.mode !== 'collab') return;
      const char = num(m.char, 0, LANES - 1), role = ROLES.includes(m.role) ? m.role : null;
      if (char == null || !role) return;
      for (const [id, r] of room.roles) if (id !== ws.id && r && r.char === char && r.role === role) return send(ws, { t: 'refused', why: 'taken' });
      room.roles.set(ws.id, { char, role });
      return toAll(room, { t: 'roles', roles: rolesOf(room) });
    }
    case 'swap': {
      if (!room || room.mode !== 'collab' || typeof m.with !== 'string') return;
      const a = room.roles.get(ws.id), b = room.roles.get(m.with);
      if (!a || !b || a.char !== b.char || a.role === b.role) return send(ws, { t: 'refused', why: 'swap' });
      room.roles.set(ws.id, { char: a.char, role: b.role });
      room.roles.set(m.with, { char: b.char, role: a.role });
      return toAll(room, { t: 'roles', roles: rolesOf(room) });
    }
    case 'to': {
      if (!room || typeof m.id !== 'string' || !m.m || typeof m.m !== 'object') return;
      const target = room.players.get(m.id);
      if (target) send(target, { t: 'from', id: ws.id, m: m.m });
      return;
    }
    case 'leave':
      return leave(ws);
  }
}

let nextId = 1;
wss.on('connection', ws => {
  ws.id = (nextId++).toString(36); ws.room = null; ws.slot = -1; ws.alive = true; ws.n = 0; ws.t0 = Date.now();
  ws.on('pong', () => { ws.alive = true; });
  ws.on('message', (data, isBinary) => {
    if (isBinary) return;
    const now = Date.now();
    if (now - ws.t0 > 1000) { ws.t0 = now; ws.n = 0; }
    if (++ws.n > 80) return; // at most 80 messages a second per player
    let m; try { m = JSON.parse(data.toString()); } catch { return; }
    if (m && typeof m.t === 'string') handle(ws, m);
  });
  ws.on('close', () => leave(ws));
  ws.on('error', () => {});
});

// drop players whose connection died without closing
setInterval(() => { for (const ws of wss.clients) { if (!ws.alive) { ws.terminate(); continue; } ws.alive = false; ws.ping(); } }, 30_000).unref();

http.listen(PORT, HOST, () => console.log(`Rockclimber room server on ${HOST}:${PORT}${ORIGINS.length ? ' · origins: ' + ORIGINS.join(', ') : ' · any origin'}`));
