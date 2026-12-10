#!/usr/bin/env node
/**
 * Rockclimber room server: rooms for climbing together (one WebSocket per player).
 *
 * The game itself is static files (GitHub Pages). Only rooms talk to this server. Each room has a 5-letter code, a name,
 * the route (seed + level), up to MAX_PLAYERS players (one lane each, lowest free slot), the clips on the team rope and
 * the shared clip wait. The server relays each player's messages to the others in the room:
 *   client -> server: create {name, seed, level} | join {code} | state {s} | clip {x, y} | fall | leave
 *   server -> client: welcome {...room, you, slot} | join {p} | leave {id} | state {id, s} | clip {x, y, by} | fall {id} | error {why}
 * A room stays open while anyone is in it (and EMPTY_GRACE_MS after the last one leaves, so a reload can rejoin).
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
const MAX_PLAYERS = 4, LANES = 4, CODE_LEN = 5, CLIP_WAIT_S = 120, EMPTY_GRACE_MS = 60_000;
const LEVELS = new Set(['easy', 'normal', 'hard']);
const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // no 0/O, 1/I/L

/** code -> { code, name, seed, level, players: Map<id, ws>, clips: {x, y, by}[], waitUntil, emptyTimer } */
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
  maxPayload: 8 * 1024,
  verifyClient: ({ origin }, cb) => {
    const ok = !ORIGINS.length || ORIGINS.includes(String(origin || '').replace(/\/$/, ''));
    if (!ok) console.warn('refused origin', origin);
    cb(ok, 403, 'Origin not allowed');
  },
});

const send = (ws, m) => { if (ws.readyState === 1) ws.send(JSON.stringify(m)); };
const toOthers = (room, except, m) => { const s = JSON.stringify(m); for (const p of room.players.values()) if (p !== except && p.readyState === 1) p.send(s); };
const num = (v, lo, hi) => (typeof v === 'number' && Number.isFinite(v) && v >= lo && v <= hi ? v : null);
const cleanName = s => String(s ?? '').replace(/[<>]/g, '').trim().slice(0, 24) || 'Climbing team';
function newCode() {
  for (let i = 0; i < 50; i++) {
    const c = Array.from({ length: CODE_LEN }, () => ALPHABET[Math.floor(Math.random() * ALPHABET.length)]).join('');
    if (!rooms.has(c)) return c;
  }
  return null;
}

function enter(ws, room) {
  const used = new Set([...room.players.values()].map(p => p.slot));
  const slot = [...Array(MAX_PLAYERS).keys()].find(i => !used.has(i));
  if (slot == null) { send(ws, { t: 'error', why: 'full' }); return; }
  clearTimeout(room.emptyTimer); room.emptyTimer = null;
  ws.room = room; ws.slot = slot;
  send(ws, {
    t: 'welcome', you: ws.id, slot, code: room.code, roomName: room.name, seed: room.seed, level: room.level, lanes: LANES,
    players: [...room.players.values()].map(p => ({ id: p.id, slot: p.slot })),
    clips: room.clips, wait: Math.max(0, (room.waitUntil - Date.now()) / 1000),
  });
  room.players.set(ws.id, ws);
  toOthers(room, ws, { t: 'join', p: { id: ws.id, slot } });
}

function leave(ws) {
  const room = ws.room;
  if (!room) return;
  ws.room = null;
  room.players.delete(ws.id);
  toOthers(room, ws, { t: 'leave', id: ws.id });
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
      const r = { code, name: cleanName(m.name), seed: Math.trunc(num(m.seed, -1e9, 1e9) ?? 777), level: LEVELS.has(m.level) ? m.level : 'normal', players: new Map(), clips: [], waitUntil: 0, emptyTimer: null };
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
      return toOthers(room, ws, { t: 'state', id: ws.id, s: { p: s.p, g: (s.g | 0) & 3, h: num(s.h, 0, 100) ?? 0, m: String(s.m ?? '').slice(0, 12), f: Math.min(1e6, s.f | 0), tm: Math.min(1e7, s.tm | 0) } });
    }
    case 'clip': {
      const x = num(m.x, -50, 50), y = num(m.y, 0, 100);
      if (!room || x == null || y == null || room.clips.length >= 200) return;
      room.clips.push({ x, y, by: ws.slot });
      room.waitUntil = Date.now() + CLIP_WAIT_S * 1000;
      return toOthers(room, ws, { t: 'clip', x, y, by: ws.slot });
    }
    case 'fall':
      if (room) toOthers(room, ws, { t: 'fall', id: ws.id });
      return;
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
    if (++ws.n > 60) return; // at most 60 messages a second per player
    let m; try { m = JSON.parse(data.toString()); } catch { return; }
    if (m && typeof m.t === 'string') handle(ws, m);
  });
  ws.on('close', () => leave(ws));
  ws.on('error', () => {});
});

// drop players whose connection died without closing
setInterval(() => { for (const ws of wss.clients) { if (!ws.alive) { ws.terminate(); continue; } ws.alive = false; ws.ping(); } }, 30_000).unref();

http.listen(PORT, HOST, () => console.log(`Rockclimber room server on ${HOST}:${PORT}${ORIGINS.length ? ' · origins: ' + ORIGINS.join(', ') : ' · any origin'}`));
