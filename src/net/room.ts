/**
 * Rooms: climb together, roped up, on a wide rock with one lane per player.
 *
 * Rooms live on our room server (server/room-server.mjs, on Lightsail; ROOM.server): each player keeps one WebSocket
 * to it, and the server relays everything to the others in the room. The game itself stays static (GitHub Pages).
 * A room stays open while anyone is in it, so nobody's leaving closes it for the rest.
 *
 * The rock: a room plays on the wide wall (?lanes=ROOM.lanes) with the room's seed + level. Creating a room from the
 * solo wall reloads onto the wide one (?create=1); a player whose wall differs from the room's reloads with the room's.
 * Each player climbs their own lane (slot), starting side by side on the ground.
 *
 * The team is on one rope: a clip anyone places is on everyone's rope (and starts the clip wait for everyone), and when
 * anyone falls everyone still on the wall is pulled off too. Each player is put back where they were when the last
 * clip went in.
 *
 * Each player sends a small snapshot (pose joints in mm, gripping hands, height, mode, falls, time) ROOM.sendHz times
 * a second; other players are drawn with their own ClimberModel (their colour on helmet and shirt) and a name tag.
 */
import * as THREE from 'three';
import { ROOM, ROUTE, ROUTE_LEVEL, LANES, LEDGES, SUMMIT } from '../config';
import { pose, POSE_KEYS, limbs, type Pose } from '../climber/body';
import { createClimberModel, harnessPt, type ClimberModel } from '../climber/model';
import { game, team, view } from '../game/state';
import { standOn, standingOn, addTeamClip, clipListeners } from '../game/rules';
import { startFall, fall } from '../game/fall';
import { bolts } from '../world/bolts';
import { routeStart, laneStarts } from '../world/route';
import { scene } from '../render/stage';
import { toast } from '../ui/hud';

export interface PlayerInfo { id: string; slot: number; color: string; height: number; mode: string; falls: number; time: number }
interface Snap { p: number[]; g: number; h: number; m: string; f: number; tm: number }
type ToServer =
  | { t: 'create'; name: string; seed: number; level: string }
  | { t: 'join'; code: string }
  | { t: 'state'; s: Snap }
  | { t: 'clip'; x: number; y: number }
  | { t: 'fall' }
  | { t: 'leave' };
type FromServer =
  | { t: 'welcome'; you: string; slot: number; code: string; roomName: string; seed: number; level: string; lanes: number; players: { id: string; slot: number }[]; clips: { x: number; y: number; by: number }[]; wait: number }
  | { t: 'join'; p: { id: string; slot: number } }
  | { t: 'leave'; id: string }
  | { t: 'state'; id: string; s: Snap }
  | { t: 'clip'; x: number; y: number; by: number }
  | { t: 'fall'; id: string }
  | { t: 'error'; why: 'no-room' | 'full' | 'busy' };

interface Remote { info: PlayerInfo; model: ClimberModel; target: number[] | null; cur: Pose; grip: number; label: THREE.Sprite }

export type RoomStatus = 'off' | 'connecting' | 'in';
export const room = {
  status: 'off' as RoomStatus,
  code: '',
  name: '',
  myId: '',
  mySlot: 0,
  error: '',
  remotes: new Map<string, Remote>(),
};
/** Rooms need a room server (see ROOM.server); without one the Create Room button is hidden. */
export const roomsAvailable = () => !!ROOM.server;

let ws: WebSocket | null = null;
let pending: ToServer | null = null;   // sent once the connection opens
let retries = 0, retryTimer = 0, joinTimer = 0;
const listeners: (() => void)[] = [];
/** Call fn whenever the room changes (status, players). */
export function onRoomChange(fn: () => void) { listeners.push(fn); }
function changed() { for (const f of listeners) f(); }

/** Players are named by lane: Climber 1, Climber 2, … in their colour. */
export const playerName = (slot: number) => `Climber ${slot + 1}`;
export const slotColor = (slot: number) => ROOM.colors[slot % ROOM.colors.length];

/* ---- codes and links ---- */
export const normalizeCode = (s: string) => s.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, ROOM.codeLength);
const cleanName = (s: string) => String(s || '').replace(/[<>]/g, '').trim().slice(0, 24);
function wallParams(seed: number, level: string) {
  const q = new URLSearchParams({ seed: String(seed), lanes: String(ROOM.lanes) });
  if (level !== 'normal') q.set('level', level);
  return q;
}
export function roomLink(code = room.code, seed = ROUTE.seed, level = ROUTE_LEVEL) {
  const q = wallParams(seed, level); q.set('room', code);
  return `${location.origin}${location.pathname}?${q}`;
}
function setUrl(params: Record<string, string | null>) {
  const q = new URLSearchParams(location.search);
  for (const [k, v] of Object.entries(params)) { if (v == null) q.delete(k); else q.set(k, v); }
  const s = q.toString();
  history.replaceState(null, '', location.pathname + (s ? '?' + s : '') + location.hash);
}
const NAME_KEY = 'rockclimber.roomName';
const MSG_KEY = 'rockclimber.afterReload';

/* ---- connection ---- */
function send(m: ToServer) { if (ws && ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify(m)); }
/** Open the connection to the room server and send `first` (create / join) once it's open. */
function connect(first: ToServer) {
  pending = first;
  if (ws && ws.readyState <= WebSocket.OPEN) { if (ws.readyState === WebSocket.OPEN) { send(first); pending = null; } return; }
  const sock = new WebSocket(ROOM.server);
  ws = sock;
  sock.onopen = () => { retries = 0; if (pending) { send(pending); pending = null; } };
  sock.onmessage = e => { try { onMessage(JSON.parse(String(e.data)) as FromServer); } catch { /* ignore a bad message */ } };
  sock.onclose = () => {
    if (ws !== sock) return; // replaced or closed on purpose
    ws = null;
    if (room.status === 'in' && retries < 4) {
      // connection dropped (phone switched network, …): rejoin the same room
      room.status = 'connecting'; changed();
      const code = room.code;
      retryTimer = window.setTimeout(() => connect({ t: 'join', code }), 800 * 2 ** retries++);
      if (retries === 1) toast('Connection lost, reconnecting…', 'bad');
    } else if (room.status !== 'off') fail(room.status === 'in' || room.code ? "Lost the connection to the room" : "Can't reach the room server. Check your connection.");
  };
}

/* ---- create / join / leave ---- */
/** Create a room called `name`. From the solo wall this reloads onto the wide room wall first. */
export function createRoom(name: string) {
  if (room.status !== 'off' || !roomsAvailable()) return;
  name = cleanName(name) || 'Climbing team';
  if (LANES !== ROOM.lanes) {
    try { sessionStorage.setItem(NAME_KEY, name); } catch { /* the room is just unnamed */ }
    const q = wallParams(ROUTE.seed, ROUTE_LEVEL); q.set('create', '1');
    room.status = 'connecting'; changed();
    location.assign(`${location.pathname}?${q}`);
    return;
  }
  Object.assign(room, { status: 'connecting', code: '', error: '' }); changed();
  connect({ t: 'create', name, seed: ROUTE.seed, level: ROUTE_LEVEL });
  armTimeout();
}

export function joinRoom(raw: string) {
  const code = normalizeCode(raw);
  if (!roomsAvailable()) return;
  if (code.length !== ROOM.codeLength) { room.error = `Room codes have ${ROOM.codeLength} letters`; changed(); return; }
  if (room.status === 'in') leaveRoom(false, '', false);
  Object.assign(room, { status: 'connecting', code, error: '' });
  changed();
  connect({ t: 'join', code });
  armTimeout();
}
function armTimeout() {
  clearTimeout(joinTimer);
  joinTimer = window.setTimeout(() => { if (room.status === 'connecting') fail(room.code ? `Couldn't connect to room ${room.code}. Try again?` : "Can't reach the room server. Try again?"); }, 15000);
}

/** Back to the normal-size solo rock (the wide one is only for rooms): reload without the room in the URL. */
function backToSoloWall(msg: string) {
  try { sessionStorage.setItem(MSG_KEY, msg); } catch { /* no message after the reload */ }
  const q = new URLSearchParams(location.search);
  for (const k of ['room', 'create', 'lanes']) q.delete(k);
  const s = q.toString();
  location.replace(location.pathname + (s ? '?' + s : ''));
}

/**
 * Leave the room (the others carry on). On the wide room rock this goes back to the normal-size rock (a reload),
 * unless the page is closing anyway.
 */
export function leaveRoom(announce = true, msg = '', reload = true) {
  clearTimeout(joinTimer); clearTimeout(retryTimer);
  send({ t: 'leave' });
  const sock = ws; ws = null; pending = null; retries = 0;
  sock?.close();
  for (const id of [...room.remotes.keys()]) removeRemote(id);
  finishedAt.clear();
  Object.assign(room, { status: 'off', code: '', name: '', myId: '', mySlot: 0 });
  team.on = false;
  const text = msg || (announce ? 'You left the room' : '');
  if (reload && LANES > 1) { backToSoloWall(text); return; }
  setUrl({ room: null, create: null });
  changed();
  if (text) toast(text, msg ? 'bad' : '');
}

function fail(why: string) {
  if (LANES > 1) { leaveRoom(false, why); return; } // e.g. a room link whose room has closed: back to the solo rock
  leaveRoom(false, '', false);
  room.error = why;
  changed();
  toast(why, 'bad');
}

/** You're in: climb in your own lane (move there if you haven't started), on the team rope. */
function joinTeam(slot: number) {
  team.on = true; team.mySlot = slot; room.mySlot = slot;
  routeStart.x = laneStarts[slot] ?? routeStart.x;
  const s = standingOn();
  if (game.moves === 0 && (!s || s.type === 'ground') && (game.state === 'title' || game.state === 'climb')) standOn('ground', undefined, routeStart.x);
}

/* ---- messages from the server ---- */
function onMessage(m: FromServer) {
  if (m.t === 'welcome') {
    clearTimeout(joinTimer);
    if (m.seed !== ROUTE.seed || m.level !== ROUTE_LEVEL || m.lanes !== LANES) { // load the room's wall
      send({ t: 'leave' }); ws?.close(); ws = null;
      location.replace(roomLink(m.code, m.seed, m.level));
      return;
    }
    const rejoin = room.status === 'connecting' && room.myId !== '';
    for (const id of [...room.remotes.keys()]) removeRemote(id);
    Object.assign(room, { status: 'in', code: m.code, myId: m.you, name: cleanName(m.roomName) });
    joinTeam(m.slot);
    for (const p of m.players) addRemote(remoteInfo(p));
    for (const c of m.clips) if (!bolts.some(b => Math.abs(b.x - c.x) < 1e-3 && Math.abs(b.y - c.y) < 1e-3)) addTeamClip(c.x, c.y, c.by, playerName(c.by), true);
    game.clipCooldown = m.wait;
    setUrl({ room: m.code, create: null });
    changed();
    toast(rejoin ? 'Reconnected ✓' : `You're in ${room.name ? '“' + room.name + '”' : 'room ' + m.code} as ${playerName(m.slot)}`, 'good');
  } else if (m.t === 'join') { addRemote(remoteInfo(m.p)); toast(`${playerName(m.p.slot)} joined the room`, 'good'); }
  else if (m.t === 'leave') { const r = room.remotes.get(m.id); if (r) toast(`${playerName(r.info.slot)} left the room`); removeRemote(m.id); }
  else if (m.t === 'state') updateRemote(m.id, m.s);
  else if (m.t === 'clip') addTeamClip(m.x, m.y, m.by, playerName(m.by));
  else if (m.t === 'fall') pulledOff(m.id);
  else if (m.t === 'error') fail(m.why === 'no-room' ? `No open room called ${room.code}` : m.why === 'full' ? `Room ${room.code} is full (${ROOM.maxPlayers} climbers)` : 'The room server is busy. Try again soon.');
}
const remoteInfo = (p: { id: string; slot: number }): PlayerInfo => ({ id: p.id, slot: p.slot, color: slotColor(p.slot), height: 0, mode: 'title', falls: 0, time: 0 });

/** A teammate fell: the rope pulls you off too, unless you're standing on the ground or a ledge (or done). */
function pulledOff(id: string) {
  const r = room.remotes.get(id), who = r ? playerName(r.info.slot) : 'A teammate';
  if (game.state !== 'climb' || standingOn()) { toast(`${who} fell! The rope caught them`, 'bad'); return; }
  startFall(`${who} fell and the rope pulled you off!`, true);
}

/* ---- other players ---- */
const myHeight = () => Math.max(0, pose.pelvis.y - 0.88);

function addRemote(info: PlayerInfo) {
  if (room.remotes.has(info.id)) return;
  const model = createClimberModel(info.color);
  model.group.visible = false; // until the first pose arrives
  const cur = {} as Pose;
  for (const k of POSE_KEYS) cur[k] = new THREE.Vector3();
  const label = new THREE.Sprite(new THREE.SpriteMaterial({ depthTest: false, transparent: true }));
  label.renderOrder = 30; label.visible = false;
  scene.add(label);
  const r: Remote = { info: { ...info }, model, target: null, cur, grip: 0, label };
  room.remotes.set(info.id, r);
  drawLabel(r);
  changed();
}
function removeRemote(id: string) {
  const r = room.remotes.get(id);
  if (!r) return;
  if (view.watch === id) view.watch = null; // you were watching them: back to you
  r.model.dispose();
  scene.remove(r.label); r.label.material.map?.dispose(); r.label.material.dispose();
  room.remotes.delete(id);
  changed();
}
/** When each climber first reached the top, on this device's clock ('' = you): the order gives the places. */
const finishedAt = new Map<string, number>();

export interface Standing { id: string; slot: number; you: boolean; topped: boolean; place: number; pct: number; ledges: number }
/**
 * Everyone in the room for the summit card: climbers who reached the top first (in the order they got there), then the
 * rest by height, with how far up they are (% of the climb) and how many ledges they've passed.
 */
export function standings(): Standing[] {
  const rows: Standing[] = [];
  const add = (id: string, slot: number, h: number, you: boolean) => {
    const y = h + 0.88;
    rows.push({ id, slot, you, topped: finishedAt.has(id), place: 0, pct: Math.max(0, Math.min(99, Math.round((h / (SUMMIT - 0.9)) * 100))), ledges: LEDGES.filter(L => y > L + 0.3).length });
  };
  add('', room.mySlot, myHeight(), true);
  for (const r of room.remotes.values()) add(r.info.id, r.info.slot, r.info.height, false);
  rows.sort((a, b) => (a.topped !== b.topped ? (a.topped ? -1 : 1) : a.topped ? finishedAt.get(a.id)! - finishedAt.get(b.id)! : b.pct - a.pct));
  rows.forEach((r, i) => { if (r.topped) r.place = i + 1; });
  return rows;
}

let listDirty = false;
function updateRemote(id: string, s: Snap) {
  const r = room.remotes.get(id);
  if (!r || !Array.isArray(s.p) || s.p.length !== POSE_KEYS.length * 3) return;
  const first = !r.target;
  r.target = s.p; r.grip = s.g;
  if (first) { POSE_KEYS.forEach((k, i) => r.cur[k].set(s.p[i * 3] / 1000, s.p[i * 3 + 1] / 1000, s.p[i * 3 + 2] / 1000)); r.model.group.visible = r.label.visible = true; }
  if (s.m === 'topout' && r.info.mode !== 'topout') {
    if (!finishedAt.has(id)) finishedAt.set(id, performance.now());
    toast(`${playerName(r.info.slot)} reached the top! 🎉`, 'good');
  }
  Object.assign(r.info, { height: s.h, mode: s.m, falls: s.f, time: s.tm });
  listDirty = true;
}

/** A name tag: the player's colour as a pill with their name. */
function drawLabel(r: Remote) {
  const text = playerName(r.info.slot);
  const cv = document.createElement('canvas'), ctx = cv.getContext('2d')!;
  const font = '700 30px "Trebuchet MS", system-ui, sans-serif';
  ctx.font = font;
  const w = Math.ceil(ctx.measureText(text).width) + 44, h = 48;
  cv.width = w; cv.height = h;
  ctx.font = font;
  ctx.fillStyle = 'rgba(20,16,20,.78)'; ctx.beginPath(); ctx.roundRect(0, 0, w, h, 24); ctx.fill();
  ctx.fillStyle = r.info.color; ctx.beginPath(); ctx.arc(22, 24, 8, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.textBaseline = 'middle'; ctx.fillText(text, 36, 26);
  r.label.material.map?.dispose();
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  r.label.material.map = tex; r.label.material.needsUpdate = true;
  r.label.scale.set(0.32 * (w / h), 0.32, 1);
}

/** The climber you're watching (from the player list): their hips, for the camera. null = watching yourself. */
export function watchedPelvis(): THREE.Vector3 | null {
  if (!view.watch) return null;
  const r = room.remotes.get(view.watch);
  if (!r || !r.target) { view.watch = null; return null; }
  return r.cur.pelvis;
}
/** Watch a room player (null = yourself). */
export function watch(id: string | null) { view.watch = id && room.remotes.has(id) ? id : null; }

/* ---- the team rope ---- */
const _team: THREE.Vector3[] = [];
const _bySlot: (THREE.Vector3 | null)[] = [];
/**
 * What the rope connects (for updateRope): the harness the rope runs to from the last clip (whoever clipped last), and
 * in a room every climber's harness in lane order (the team rope).
 */
export function ropeTargets(): { leader: THREE.Vector3; team?: THREE.Vector3[] } {
  if (!team.on || !room.remotes.size) return { leader: harnessPt };
  _bySlot.length = 0;
  _bySlot[room.mySlot] = harnessPt;
  for (const r of room.remotes.values()) if (r.model.group.visible) _bySlot[r.info.slot] = r.model.harnessPt;
  _team.length = 0;
  for (const h of _bySlot) if (h) _team.push(h);
  const last = bolts.length ? bolts[bolts.length - 1].by : room.mySlot;
  return { leader: _bySlot[last] ?? harnessPt, team: _team };
}

/* ---- per frame ---- */
let sendT = 0, listT = 0, lastState = '';
const _snap: Snap = { p: new Array(POSE_KEYS.length * 3).fill(0), g: 0, h: 0, m: '', f: 0, tm: 0 };
export function updateRoom(dt: number) {
  if (room.status === 'in') {
    // you reached the top: your place among the room's finishers
    if (game.state === 'topout' && lastState !== 'topout' && !finishedAt.has('')) finishedAt.set('', performance.now());
    // you fell (not pulled by someone else): the rope pulls your team off
    if (game.state === 'falling' && lastState !== 'falling' && !fall.pulled) send({ t: 'fall' });
    sendT += dt;
    if (sendT >= 1 / ROOM.sendHz) {
      sendT = 0;
      for (let i = 0; i < POSE_KEYS.length; i++) { const v = pose[POSE_KEYS[i]]; _snap.p[i * 3] = Math.round(v.x * 1000); _snap.p[i * 3 + 1] = Math.round(v.y * 1000); _snap.p[i * 3 + 2] = Math.round(v.z * 1000); }
      _snap.g = (limbs.lh.hold && !limbs.lh.anim ? 1 : 0) | (limbs.rh.hold && !limbs.rh.anim ? 2 : 0);
      _snap.h = Math.round(myHeight() * 10) / 10; _snap.m = game.state; _snap.f = game.falls; _snap.tm = Math.round(game.time);
      send({ t: 'state', s: _snap });
    }
  }
  lastState = game.state;
  // other climbers glide towards their latest pose
  const k = 1 - Math.exp(-dt * ROOM.smooth);
  for (const r of room.remotes.values()) {
    if (!r.target) continue;
    const p = r.target;
    for (let i = 0; i < POSE_KEYS.length; i++) r.cur[POSE_KEYS[i]].lerp(_v.set(p[i * 3] / 1000, p[i * 3 + 1] / 1000, p[i * 3 + 2] / 1000), k);
    r.model.render(r.cur, null, r.info.mode === 'falling', (r.grip & 1) > 0, (r.grip & 2) > 0);
    r.label.position.copy(r.cur.head).y += 0.36;
  }
  listT += dt;
  if (listDirty && listT > 0.5) { listT = 0; listDirty = false; changed(); } // refresh the player list (heights) twice a second
}
const _v = new THREE.Vector3();

/** Opened with ?room=CODE: join it. Opened with ?create=1 (just created from the solo wall): create it. */
export function initRoom() {
  const q = new URLSearchParams(location.search);
  if (roomsAvailable() && LANES === ROOM.lanes) {
    if (q.has('create')) {
      let name = '';
      try { name = sessionStorage.getItem(NAME_KEY) || ''; sessionStorage.removeItem(NAME_KEY); } catch { /* unnamed */ }
      createRoom(name || 'Climbing team');
    } else if (q.get('room')) joinRoom(q.get('room')!);
  } else if (q.get('room') && roomsAvailable()) joinRoom(q.get('room')!);
  clipListeners.push((x, y) => send({ t: 'clip', x, y }));
  addEventListener('pagehide', () => { if (room.status !== 'off') leaveRoom(false, '', false); });
  // a message from just before the reload back to the solo rock
  let msg = '';
  try { msg = sessionStorage.getItem(MSG_KEY) || ''; sessionStorage.removeItem(MSG_KEY); } catch { /* none */ }
  if (msg) setTimeout(() => toast(msg), 400);
}
