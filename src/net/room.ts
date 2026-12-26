/**
 * Rooms: climb with friends on a wide rock with one lane per climber.
 *
 * Rooms live on our room server (server/room-server.mjs, on Lightsail; ROOM.server): each player keeps one WebSocket
 * to it, and the server relays everything to the others in the room. A room stays open while anyone is in it.
 *
 * The rock: a room plays on the wide wall (?lanes=ROOM.lanes) with the room's seed + level. Creating a room from the
 * solo wall reloads onto the wide one (?create=1); a player whose wall differs from the room's reloads with the room's.
 *
 * Two modes, chosen when the room is created:
 *   competitive    up to 4 players, one climber each in their own lane, each on their own rope. First to the top wins.
 *   collaborative  up to 8 people sharing up to 4 climbers (one per lane). Each climber has a Hands person and a Feet
 *                  person (`room.roles`). The Hands person runs the climber (physics, clips, falls) and sends its stance
 *                  in their snapshots; the Feet person's climber mirrors that stance (`ctrl.mirror`), and their foot
 *                  moves go to the Hands person (`to`/`from` messages), who makes them. A climber waits until both are
 *                  there. Each climber has its own rope; partners share their climber's clips.
 *
 * Each runner sends a small snapshot (pose joints in mm, gripping hands, height, mode, falls, time, and in
 * collaborative rooms the stance) ROOM.sendHz times a second; other climbers are drawn with their own ClimberModel
 * (their colour on helmet and shirt) and a name tag.
 */
import * as THREE from 'three';
import { ROOM, ROUTE, ROUTE_LEVEL, LANES, LEDGES, SUMMIT, CL } from '../config';
import { pose, POSE_KEYS, limbs, LIMB_IDS, contactPos, ik, type Pose } from '../climber/body';
import { clearOfRock } from '../world/terrain';
import { createClimberModel, harnessPt, climber, type ClimberModel } from '../climber/model';
import { game, team, view, ctrl, moveListeners, kbAim, remoteAim, preview, clipPreview, partnerSel, partnerMarker, myVerdict, clipShared, moveOrigin, teamMsg, sharedView, restartGate, walkCmd, remoteWalk } from '../game/state';
import { standOn, standingOn, resetGame, evaluatePlacement, tryMove, select, mayMove, walk, stopWalk } from '../game/rules';
import { bolts, addClip, clearClips } from '../world/bolts';
import { holds } from '../world/holds';
import { routeStart, laneStarts } from '../world/route';
import { scene } from '../render/stage';
import { wallHit, startClimb } from '../input/pointer';
import { surfNormal } from '../world/terrain';
import { toast } from '../ui/hud';
import { topOut } from '../game/topout';
import type { LimbId } from '../types';
import { throwSt } from '../game/throw';
import { jumpRelay, performJump } from '../game/jump';

export type RoomMode = 'competitive' | 'collab';
export type Role = 'hands' | 'feet';
export interface Spot { char: number; role: Role }
export interface PlayerInfo { id: string; slot: number; color: string; height: number; mode: string; falls: number; time: number }
interface Snap { p: number[]; g: number; h: number; m: string; f: number; tm: number; hs?: number[]; bp?: number[]; gr?: number[]; mv?: number }
/** Direct messages between collaborative partners (through the server's `to`/`from`). */
type Direct =
  | { t: 'place'; limb: 'lf' | 'rf'; p: number[] }      // Feet → Hands: put this foot here (wall x/y in mm)
  | { t: 'refused'; why: string }                        // Hands → Feet: that foot move didn't work
  | { t: 'msg'; text: string; kind: '' | 'good' | 'bad' } // Hands → Feet: a climber event / a message for you
  // Hands → Feet, ~30x a second: what's drawn over the climber, so both screens show the same thing: the limb the
  // Hands person has selected, their placement marker [x, y, z mm, ok], the verdict for the foot the Feet person is
  // steering, and the clip marker while placing a clip
  | { t: 'ov'; sel: LimbId | null; m: number[] | null; v: { limb: LimbId; ok: boolean; why: string } | null; cp: number[] | null }
  | { t: 'clips'; list: { x: number; y: number }[]; wait: number } // Hands → Feet: your climber's clips
  | { t: 'aim'; sel: 'lf' | 'rf' | null; limb: 'lf' | 'rf' | null; p?: number[]; w?: number } // Feet → Hands: my selected foot, the one I'm steering (its point, mm), and walking (-1/1)
  | { t: 'swapAsk' }                                     // either partner: shall we trade Hands and Feet?
  | { t: 'swapNo' }                                      // the answer was no
  | { t: 'restartAsk' }                                  // either partner: restart our climber from the ground?
  | { t: 'restartYes' }                                  // agreed: both restart now
  | { t: 'restartNo' }
  | { t: 'jump'; p: number[]; pw: number };              // Feet → Hands: push off towards wall x/y (mm) with this power                                  // the answer was no
type ToServer =
  | { t: 'create'; name: string; seed: number; level: string; mode: RoomMode }
  | { t: 'join'; code: string }
  | { t: 'state'; s: Snap }
  | { t: 'pick'; char: number; role: Role }
  | { t: 'swap'; with: string }
  | { t: 'to'; id: string; m: Direct }
  | { t: 'leave' };
type FromServer =
  | { t: 'welcome'; you: string; slot: number; code: string; roomName: string; seed: number; level: string; lanes: number; mode?: RoomMode; roles?: Record<string, Spot | null>; players: { id: string; slot: number }[] }
  | { t: 'join'; p: { id: string; slot: number } }
  | { t: 'leave'; id: string }
  | { t: 'state'; id: string; s: Snap }
  | { t: 'roles'; roles: Record<string, Spot | null> }
  | { t: 'from'; id: string; m: Direct }
  | { t: 'refused'; why: string }
  | { t: 'error'; why: 'no-room' | 'full' | 'busy' };

interface Remote { info: PlayerInfo; model: ClimberModel; target: number[] | null; cur: Pose; grip: number; label: THREE.Sprite; snap: Snap | null }

export type RoomStatus = 'off' | 'connecting' | 'in';
export const room = {
  status: 'off' as RoomStatus,
  code: '',
  name: '',
  mode: 'competitive' as RoomMode,
  /** Collaborative: who is the Hands / Feet of which climber (char = lane). */
  roles: {} as Record<string, Spot | null>,
  myId: '',
  mySlot: 0,
  /** You created this room (you see its code to share; people joining are asked for their spot). */
  createdHere: false,
  /** Collaborative: you've confirmed your climber and role; it can't be changed any more. */
  spotLocked: false,
  error: '',
  remotes: new Map<string, Remote>(),
};
/** Rooms need a room server (see ROOM.server); without one the Create Room button is hidden. */
export const roomsAvailable = () => !!ROOM.server;

let ws: WebSocket | null = null;
let pending: ToServer | null = null;   // sent once the connection opens
let retries = 0, retryTimer = 0, joinTimer = 0;
const listeners: (() => void)[] = [];
/** Call fn whenever the room changes (status, players, roles). */
export function onRoomChange(fn: () => void) { listeners.push(fn); }
function changed() { for (const f of listeners) f(); }

/* ---- names, colours, roles ---- */
export const climberName = (char: number) => `Climber ${char + 1}`;
export const charColor = (char: number) => ROOM.colors[char % ROOM.colors.length];
/** My spot in a collaborative room (null in competitive rooms). */
export const mySpot = (): Spot | null => (room.mode === 'collab' ? room.roles[room.myId] ?? null : null);
/** Which climber (lane) a player is: their lane in competitive rooms, their climber in collaborative ones. */
export function charOf(id: string): number {
  if (room.mode === 'collab') return (id === room.myId || id === '' ? mySpot()?.char : room.roles[id]?.char) ?? 0;
  return id === room.myId || id === '' ? room.mySlot : room.remotes.get(id)?.info.slot ?? 0;
}
/** The person running climber `char` (its Hands person) in a collaborative room: '' = you, null = nobody yet. */
function runnerOf(char: number): string | null {
  for (const [id, s] of Object.entries(room.roles)) if (s && s.char === char && s.role === 'hands') return id === room.myId ? '' : id;
  return null;
}
/** Your collaborative partner (the other half of your climber), or null. */
function partnerId(): string | null {
  const me = mySpot();
  if (!me) return null;
  for (const [id, s] of Object.entries(room.roles)) if (id !== room.myId && s && s.char === me.char && s.role !== me.role) return id;
  return null;
}
/** Players are named by climber: "Climber 2" (and in collaborative rooms "· Hands" / "· Feet"). */
export function playerLabel(id: string) {
  const c = charOf(id);
  if (room.mode !== 'collab') return climberName(c);
  const s = id === room.myId || id === '' ? mySpot() : room.roles[id];
  return `${climberName(c)} · ${s?.role === 'feet' ? 'Feet' : 'Hands'}`;
}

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
const MODE_KEY = 'rockclimber.roomMode';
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
/** Create a room called `name` in `mode`. From the solo wall this reloads onto the wide room wall first. */
export function createRoom(name: string, mode: RoomMode) {
  if (room.status !== 'off' || !roomsAvailable()) return;
  name = cleanName(name) || 'Climbing team';
  if (LANES !== ROOM.lanes) {
    try { sessionStorage.setItem(NAME_KEY, name); sessionStorage.setItem(MODE_KEY, mode); } catch { /* defaults after the reload */ }
    const q = wallParams(ROUTE.seed, ROUTE_LEVEL); q.set('create', '1');
    room.status = 'connecting'; changed();
    location.assign(`${location.pathname}?${q}`);
    return;
  }
  Object.assign(room, { status: 'connecting', code: '', error: '', createdHere: true }); changed();
  connect({ t: 'create', name, seed: ROUTE.seed, level: ROUTE_LEVEL, mode });
  armTimeout();
}

export function joinRoom(raw: string) {
  const code = normalizeCode(raw);
  if (!roomsAvailable()) return;
  if (code.length !== ROOM.codeLength) { room.error = `Room codes have ${ROOM.codeLength} letters`; changed(); return; }
  if (room.status === 'in') leaveRoom(false, '', false);
  Object.assign(room, { status: 'connecting', code, error: '', createdHere: room.createdHere && room.code === code });
  changed();
  connect({ t: 'join', code });
  armTimeout();
}
function armTimeout() {
  clearTimeout(joinTimer);
  joinTimer = window.setTimeout(() => { if (room.status === 'connecting') fail(room.code ? `Couldn't connect to room ${room.code}. Try again?` : "Can't reach the room server. Try again?"); }, 15000);
}

/** Collaborative: take a free spot (climber `char`'s Hands or Feet). */
export function pickSpot(char: number, role: Role) {
  if (room.status !== 'in' || room.mode !== 'collab' || room.spotLocked) return;
  const me = mySpot();
  if (me && me.char === char && me.role === role) return;
  send({ t: 'pick', char, role });
}
const LOCK_KEY = 'rockclimber.spot.';
/** Confirm your spot: from now on it's fixed (remembered for this room if you reload, so you get it back). */
export function lockSpot() {
  const me = mySpot();
  if (!me) return;
  room.spotLocked = true;
  try { sessionStorage.setItem(LOCK_KEY + room.code, JSON.stringify(me)); } catch { /* not remembered */ }
  changed();
}
/**
 * Switch between Hands and Feet on your own climber (your climber stays fixed). If the other limbs are free you switch
 * straight away; if your partner has them, they're asked to swap with you.
 */
export function switchLimbs() {
  const me = mySpot();
  if (!me || room.status !== 'in' || room.mode !== 'collab') return;
  const other: Role = me.role === 'hands' ? 'feet' : 'hands', p = partnerId();
  if (!p) { send({ t: 'pick', char: me.char, role: other }); return; }
  send({ t: 'to', id: p, m: { t: 'swapAsk' } });
  toast('Asked your partner to swap limbs…');
}
/** Answer your partner's swap request. */
export function answerSwap(from: string, yes: boolean) {
  if (yes) send({ t: 'swap', with: from }); else send({ t: 'to', id: from, m: { t: 'swapNo' } });
}
/** Called with the id of a partner who asks to swap limbs (the panel asks you). */
export const swapAskListeners: ((from: string) => void)[] = [];

/**
 * Collaborative: restarting the climb (↺, or Climb again on the summit card) restarts the shared climber, so your
 * partner has to agree. Asking sends them a prompt; nothing happens until they say yes (or press ↺ themselves). The
 * request lapses after RESTART_WAIT ms. With no partner yet it restarts straight away. Returns true if it asked.
 */
const RESTART_WAIT = 20000;
let restartAskedAt = 0;            // when I asked my partner
let restartFrom = '', restartFromAt = 0; // a partner's request waiting for my answer
function requestRestart(): boolean {
  if (room.status !== 'in' || room.mode !== 'collab') return false;
  const p = partnerId();
  if (!p) return false;
  const now = performance.now();
  if (restartFrom === p && now - restartFromAt < RESTART_WAIT) { answerRestart(true); return true; } // they asked too: agreed
  if (restartAskedAt && now - restartAskedAt < RESTART_WAIT) { toast('Waiting for your partner to agree…'); return true; }
  restartAskedAt = now;
  setTimeout(() => { if (restartAskedAt === now) { restartAskedAt = 0; toast('No answer from your partner: the climb carries on'); } }, RESTART_WAIT);
  send({ t: 'to', id: p, m: { t: 'restartAsk' } });
  toast('Asked your partner to restart the climb…');
  return true;
}
restartGate.ask = requestRestart;
function doRestart() {
  restartAskedAt = 0; restartFrom = '';
  for (const f of restartAskListeners) f(null); // close the prompt if it's open
  startClimb(); toast('New attempt: back to the ground', 'good');
}
/** Answer your partner's restart request. */
export function answerRestart(yes: boolean) {
  const from = restartFrom;
  if (!from || performance.now() - restartFromAt > RESTART_WAIT) { restartFrom = ''; return; }
  send({ t: 'to', id: from, m: { t: yes ? 'restartYes' : 'restartNo' } });
  if (yes) doRestart(); else restartFrom = '';
}
/** Called when your partner asks to restart (with their id; the panel asks you), or with null to close the prompt. */
export const restartAskListeners: ((from: string | null) => void)[] = [];

/** How many climbers the people in the room need: two people each, at least one (plus any climber someone is on). */
export function climbersNeeded() {
  const people = room.remotes.size + 1;
  let n = Math.max(1, Math.ceil(people / 2));
  for (const s of Object.values(room.roles)) if (s) n = Math.max(n, s.char + 1);
  return Math.min(ROOM.lanes, n);
}
/** Called when the server refuses a spot (someone else just took it). */
export const refusedListeners: (() => void)[] = [];

/**
 * Back to the normal-size solo rock (the wide one is only for rooms): reload at the plain address, without anything
 * the room put in it (room code, lanes, and the room's route seed/level).
 */
function backToSoloWall(msg: string) {
  try { sessionStorage.setItem(MSG_KEY, msg); } catch { /* no message after the reload */ }
  const q = new URLSearchParams(location.search);
  for (const k of ['room', 'create', 'lanes', 'seed', 'level']) q.delete(k);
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
  Object.assign(room, { status: 'off', code: '', name: '', myId: '', mySlot: 0, mode: 'competitive', roles: {}, spotLocked: false });
  team.on = false;
  Object.assign(ctrl, { limbs: 'all', mirror: false, ready: true, waitMsg: '' });
  climber.visible = true;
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

/** Go to your climber's lane: on the ground there if you haven't started (or always, after switching climber/role). */
function goToLane(lane: number, fresh: boolean) {
  team.on = true; team.mySlot = lane;
  routeStart.x = laneStarts[lane] ?? routeStart.x;
  if (fresh) { resetGame(); return; }
  const s = standingOn();
  if (game.moves === 0 && (!s || s.type === 'ground') && (game.state === 'title' || game.state === 'climb')) standOn('ground', undefined, routeStart.x);
}

/**
 * Work out what you control from the room's mode and roles: your lane, Hands/Feet, whether your partner is here, and
 * whether your climber is a mirror of your partner's. Called on joining and whenever the roles change.
 */
let lastSpotKey = '';
let pendingRelock: Spot | null = null;
function applyRoles(first: boolean) {
  const prevLane = team.mySlot;
  if (room.mode === 'competitive') {
    Object.assign(ctrl, { limbs: 'all', mirror: false, ready: true, waitMsg: '' });
    goToLane(room.mySlot, false);
  } else {
    const me = mySpot(), partner = partnerId();
    const role: Role = me?.role ?? 'hands', char = me?.char ?? 0;
    const name = climberName(char);
    Object.assign(ctrl, {
      limbs: role, mirror: role === 'feet', ready: !!partner,
      waitMsg: partner ? '' : `Waiting for someone to take the ${role === 'hands' ? 'feet' : 'hands'} of ${name}`,
    });
    const key = `${char}${role}`;
    const switched = !first && key !== lastSpotKey;
    lastSpotKey = key;
    // a new climber starts afresh on the ground; swapping Hands and Feet on the same climber carries on the climb
    goToLane(char, !first && prevLane !== char);
    if (switched && room.spotLocked) { try { sessionStorage.setItem(LOCK_KEY + room.code, JSON.stringify({ char, role })); } catch { /* not remembered */ } }
    climber.visible = !ctrl.mirror; // the Feet person sees their partner's climber (the one the Hands person runs)
    partnerSel.limb = null; partnerMarker.live = false; myVerdict.limb = null; clipShared.live = false; remoteAim.limb = null;
    if (ctrl.mirror) { clearClips(); game.clipCooldown = 0; mirrorSeen = false; }
    if (role === 'hands') sentClips = -1; // (re)send your climber's clips to a new partner
    if (game.selected && (!ctrl.ready || !mayMove(game.selected, true))) select(null);
    if (switched) toast(`You're the ${role === 'hands' ? 'Hands' : 'Feet'} of ${name}`, 'good');
  }
  for (const r of room.remotes.values()) restyleRemote(r);
  changed();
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
    Object.assign(room, { status: 'in', code: m.code, myId: m.you, mySlot: m.slot, name: cleanName(m.roomName), mode: m.mode === 'collab' ? 'collab' : 'competitive', roles: m.roles ?? {} });
    for (const p of m.players) addRemote(remoteInfo(p));
    lastSpotKey = '';
    room.spotLocked = false;
    applyRoles(true);
    // rejoining after a reload: take back the spot you'd confirmed in this room
    if (room.mode === 'collab') {
      let saved: Spot | null = null;
      try { saved = JSON.parse(sessionStorage.getItem(LOCK_KEY + m.code) || 'null'); } catch { /* none */ }
      if (saved) { const me = mySpot(); if (me && me.char === saved.char && me.role === saved.role) room.spotLocked = true; else { pendingRelock = saved; send({ t: 'pick', char: saved.char, role: saved.role }); } }
    }
    setUrl({ room: m.code, create: null });
    changed();
    const who = room.mode === 'collab' ? `the ${mySpot()?.role === 'feet' ? 'Feet' : 'Hands'} of ${climberName(charOf(''))}` : climberName(room.mySlot);
    toast(rejoin ? 'Reconnected ✓' : `You're in ${room.name ? '“' + room.name + '”' : 'room ' + m.code} as ${who}`, 'good');
    if (!rejoin) for (const f of joinedListeners) f();
  } else if (m.t === 'join') { addRemote(remoteInfo(m.p)); toast(`Someone joined the room`, 'good'); }
  else if (m.t === 'leave') { const r = room.remotes.get(m.id); if (r) toast(`${playerLabel(m.id)} left the room`); removeRemote(m.id); delete room.roles[m.id]; applyRoles(false); }
  else if (m.t === 'state') updateRemote(m.id, m.s);
  else if (m.t === 'roles') {
    room.roles = m.roles;
    const me = mySpot();
    if (pendingRelock && me && me.char === pendingRelock.char && me.role === pendingRelock.role) { room.spotLocked = true; pendingRelock = null; }
    applyRoles(false);
  }
  else if (m.t === 'refused') { toast('That spot was just taken', 'bad'); for (const f of refusedListeners) f(); }
  else if (m.t === 'from') onDirect(m.id, m.m);
  else if (m.t === 'error') fail(m.why === 'no-room' ? `No open room called ${room.code}` : m.why === 'full' ? `Room ${room.code} is full` : 'The room server is busy. Try again soon.');
}
const remoteInfo = (p: { id: string; slot: number }): PlayerInfo => ({ id: p.id, slot: p.slot, color: '', height: 0, mode: 'title', falls: 0, time: 0 });
/** Called once you've joined a room (the panel uses it to ask a collaborative player for their spot). */
export const joinedListeners: (() => void)[] = [];

/** Messages from your collaborative partner. */
function onDirect(from: string, m: Direct) {
  if (from !== partnerId()) return;
  if (m.t === 'place' && !ctrl.mirror) {
    // your Feet partner places a foot: judged here on the real climber, exactly like the marker they were shown
    if ((m.limb !== 'lf' && m.limb !== 'rf') || !Array.isArray(m.p)) return;
    remoteAim.limb = null; partnerSel.limb = null; partnerMarker.live = false;
    if (game.state !== 'climb' || limbs[m.limb].anim) return;
    const ev = evaluatePlacement(m.limb, wallHit(m.p[0] / 1000, m.p[1] / 1000));
    if (!ev.ok) { send({ t: 'to', id: from, m: { t: 'refused', why: ev.why || "Can't go there" } }); return; }
    moveOrigin.partner = true;
    try { tryMove(m.limb, ev.hold!); } finally { moveOrigin.partner = false; }
  } else if (m.t === 'aim' && !ctrl.mirror) {
    // your Feet partner's selection and the foot they're steering (it follows their pointer on your climber; expires)
    partnerSel.limb = m.sel;
    remoteWalk.d = m.w === 1 || m.w === -1 ? m.w : 0; remoteWalk.until = performance.now() + 300;
    if (m.limb && Array.isArray(m.p) && m.p.length === 3) {
      const fresh = remoteAim.limb !== m.limb || performance.now() > remoteAim.until; // a new steer starts where it is
      remoteAim.limb = m.limb; remoteAim.target.set(m.p[0] / 1000, m.p[1] / 1000, m.p[2] / 1000); remoteAim.until = performance.now() + 400;
      if (fresh) remoteAim.p.copy(remoteAim.target);
    } else remoteAim.limb = null;
  } else if (m.t === 'ov' && ctrl.mirror) {
    // what's drawn over the climber, from the Hands device: the same on both screens
    partnerSel.limb = m.sel;
    // the Hands person's marker glides to each new spot (like their climber) instead of jumping with every update
    if (m.m) { partnerMarker.target.set(m.m[0] / 1000, m.m[1] / 1000, m.m[2] / 1000); partnerMarker.ok = m.m[3] === 1; if (!partnerMarker.live) partnerMarker.point.copy(partnerMarker.target); partnerMarker.glide = true; }
    partnerMarker.live = !!m.m;
    if (m.v) { myVerdict.limb = m.v.limb; myVerdict.ok = m.v.ok; myVerdict.why = m.v.why; myVerdict.at = performance.now(); }
    clipShared.live = !!m.cp;
    if (m.cp) { clipShared.point.set(m.cp[0] / 1000, m.cp[1] / 1000, m.cp[2] / 1000); clipShared.ok = m.cp[3] === 1; clipShared.throwing = m.cp[4] === 1; }
  } else if (m.t === 'msg' && ctrl.mirror) toast(m.text, m.kind);
  else if (m.t === 'refused' && ctrl.mirror) toast(m.why, 'bad');
  else if (m.t === 'swapAsk') for (const f of swapAskListeners) f(from);
  else if (m.t === 'swapNo') toast('Your partner kept their limbs', 'bad');
  else if (m.t === 'jump' && !ctrl.mirror && Array.isArray(m.p) && m.p.length === 2) performJump(m.p[0] / 1000, m.p[1] / 1000, +m.pw || 0);
  else if (m.t === 'restartAsk' && from === partnerId()) {
    const now = performance.now();
    restartFrom = from; restartFromAt = now;
    if (restartAskedAt && now - restartAskedAt < RESTART_WAIT) answerRestart(true); // we both asked: agreed
    else for (const f of restartAskListeners) f(from);
  } else if (m.t === 'restartYes' && from === partnerId()) { if (restartAskedAt && performance.now() - restartAskedAt < RESTART_WAIT + 3000) doRestart(); }
  else if (m.t === 'restartNo') { restartAskedAt = 0; toast('Your partner wants to keep climbing', 'bad'); }
  else if (m.t === 'clips' && ctrl.mirror) {
    clearClips();
    for (const c of m.list) addClip(c.x, c.y, null, -1);
    game.clipCooldown = m.wait;
  }
}

/* ---- other players ---- */
const myHeight = () => Math.max(0, pose.pelvis.y - 0.88);
function colorFor(id: string) { return charColor(charOf(id)); }

function addRemote(info: PlayerInfo) {
  if (room.remotes.has(info.id)) return;
  info.color = colorFor(info.id);
  const model = createClimberModel(info.color);
  model.group.visible = false; // until the first pose arrives
  const cur = {} as Pose;
  for (const k of POSE_KEYS) cur[k] = new THREE.Vector3();
  const label = new THREE.Sprite(new THREE.SpriteMaterial({ depthTest: false, transparent: true }));
  label.renderOrder = 30; label.visible = false;
  scene.add(label);
  const r: Remote = { info: { ...info }, model, target: null, cur, grip: 0, label, snap: null };
  room.remotes.set(info.id, r);
  drawLabel(r);
  changed();
}
/** A player's climber/role changed: new colour and name tag. */
function restyleRemote(r: Remote) {
  const color = colorFor(r.info.id);
  if (color !== r.info.color) {
    const vis = r.model.group.visible;
    r.model.dispose();
    r.model = createClimberModel(color);
    r.model.group.visible = vis;
    r.info.color = color;
  }
  drawLabel(r);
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

export interface Standing { id: string; char: number; you: boolean; topped: boolean; place: number; pct: number; ledges: number }
/**
 * Every climber in the room for the summit card: those who reached the top first (in the order they got there), then
 * the rest by height, with how far up they are (% of the climb) and how many ledges they've passed. In collaborative
 * rooms one row per climber (its Hands and Feet together).
 */
export function standings(): Standing[] {
  const rows: Standing[] = [];
  const add = (id: string, char: number, h: number, you: boolean) => {
    const y = h + 0.88;
    rows.push({ id, char, you, topped: finishedAt.has(id), place: 0, pct: Math.max(0, Math.min(99, Math.round((h / (SUMMIT - 0.9)) * 100))), ledges: LEDGES.filter(L => y > L + 0.3).length });
  };
  if (room.mode === 'collab') {
    const mine = charOf('');
    for (let c = 0; c < ROOM.lanes; c++) {
      const run = runnerOf(c);
      if (run === null) { if (c === mine) add('', c, myHeight(), true); continue; }
      const r = run === '' ? null : room.remotes.get(run);
      // the id the finish is kept under: the runner's ('' when that's you; your partner's runner when you're the Feet)
      const fid = run === '' ? '' : c === mine ? '' : run;
      add(fid, c, r ? r.info.height : myHeight(), c === mine);
    }
  } else {
    add('', room.mySlot, myHeight(), true);
    for (const r of room.remotes.values()) add(r.info.id, r.info.slot, r.info.height, false);
  }
  rows.sort((a, b) => (a.topped !== b.topped ? (a.topped ? -1 : 1) : a.topped ? finishedAt.get(a.id)! - finishedAt.get(b.id)! : b.pct - a.pct));
  rows.forEach((r, i) => { if (r.topped) r.place = i + 1; });
  return rows;
}
/** The room's people for the climbers list: you first, then the others, each with their climber and height. */
export function roster() {
  const out: { id: string; char: number; label: string; you: boolean; h: number; mode: string }[] = [];
  const heightOf = (id: string) => {
    if (room.mode !== 'collab') return id === '' ? myHeight() : room.remotes.get(id)?.info.height ?? 0;
    const run = runnerOf(charOf(id));
    return run === '' || (run === null && id === '') ? myHeight() : run ? room.remotes.get(run)?.info.height ?? 0 : 0;
  };
  out.push({ id: '', char: charOf(''), label: room.mode === 'collab' ? `You · ${mySpot()?.role === 'feet' ? 'Feet' : 'Hands'}` : 'You', you: true, h: heightOf(''), mode: game.state });
  for (const r of room.remotes.values()) out.push({ id: r.info.id, char: charOf(r.info.id), label: playerLabel(r.info.id), you: false, h: heightOf(r.info.id), mode: r.info.mode });
  return out.sort((a, b) => a.char - b.char || (a.you ? -1 : 1));
}

let listDirty = false;
let mirrorSeen = false;
function updateRemote(id: string, s: Snap) {
  const r = room.remotes.get(id);
  if (!r || !Array.isArray(s.p) || s.p.length !== POSE_KEYS.length * 3) return;
  const first = !r.target;
  r.target = s.p; r.grip = s.g; r.snap = s;
  if (first) { POSE_KEYS.forEach((k, i) => r.cur[k].set(s.p[i * 3] / 1000, s.p[i * 3 + 1] / 1000, s.p[i * 3 + 2] / 1000)); r.model.group.visible = r.label.visible = true; }
  if (s.m === 'topout' && r.info.mode !== 'topout') {
    const mineRunner = ctrl.mirror && id === partnerId();
    if (mineRunner) { if (!finishedAt.has('')) finishedAt.set('', performance.now()); }
    else if (!finishedAt.has(id)) finishedAt.set(id, performance.now());
    if (mineRunner) partnerToppedOut(s); else toast(`${playerLabel(id).split(' · ')[0]} reached the top! 🎉`, 'good');
  }
  Object.assign(r.info, { height: s.h, mode: s.m, falls: s.f, time: s.tm });
  if (ctrl.mirror && id === partnerId()) mirrorStance(s);
  listDirty = true;
}

/** Feet person: copy the stance of the climber your partner runs (so your reach and markers match it). */
function mirrorStance(s: Snap) {
  if (!s.hs || !s.bp) return;
  for (let i = 0; i < 4; i++) {
    const id = LIMB_IDS[i] as LimbId, l = limbs[id], h = s.hs[i] >= 0 ? holds[s.hs[i]] ?? null : null;
    if (l.hold !== h) { l.hold = h; l.holdPos = h ? contactPos(h, id) : null; }
  }
  if (s.gr) { limbs.lh.grip = s.gr[0]; limbs.rh.grip = s.gr[1]; }
  if (typeof s.mv === 'number') game.moves = s.mv;
  game.time = s.tm; game.falls = s.f;
  if (game.state === 'title' && s.m !== 'title') game.state = 'climb';
  if (s.m === 'climb' && game.state === 'topout') { game.state = 'climb'; game.celebrateT = -1; } // they're climbing again
  mirrorSeen = true;
}
/** Feet person: your climber reached the top (your partner was on the hands). */
function partnerToppedOut(s: Snap) {
  game.time = s.tm; game.falls = s.f; if (typeof s.mv === 'number') game.moves = s.mv;
  topOut(); // the summit card (with the room standings) follows
}

/** A name tag: the player's colour as a pill with their name. */
function drawLabel(r: Remote) {
  const text = playerLabel(r.info.id).split(' · ')[0];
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

/** The climber you're watching (from the player list), else the one you're the Feet of: their hips, for the camera. */
export function watchedPelvis(): THREE.Vector3 | null {
  const id = view.watch ?? (ctrl.mirror ? partnerId() : null);
  if (!id) return null;
  const r = room.remotes.get(id);
  if (!r || !r.target) { if (view.watch) view.watch = null; return null; }
  return r.cur.pelvis;
}
/** Watch a room player (null = yourself). A collaborative Feet person is watched through their climber's runner. */
export function watch(id: string | null) {
  if (id && room.mode === 'collab' && room.roles[id]?.role === 'feet') { const run = runnerOf(charOf(id)); id = run === '' ? null : run; }
  if (id && room.mode === 'collab' && ctrl.mirror && id === partnerId()) id = null; // that's your own climber
  view.watch = id && room.remotes.has(id) ? id : null;
}

/** What your rope connects to: your climber's harness (as the Feet person, the one your partner runs). */
export function ropeTargets(): { leader: THREE.Vector3; team?: THREE.Vector3[] } {
  if (ctrl.mirror) { const p = partnerId(), r = p ? room.remotes.get(p) : null; if (r && r.target) return { leader: r.model.harnessPt }; }
  return { leader: harnessPt };
}

function relayJump(x: number, y: number, pw: number) {
  const p = partnerId();
  if (p) send({ t: 'to', id: p, m: { t: 'jump', p: [Math.round(x * 1000), Math.round(y * 1000)], pw } });
}

/* ---- per frame ---- */
let sendT = 0, listT = 0, lastState = '', sentClips = -1, aimT = 0, ovT = 0, lastAimKey = '', partnerWalking = false;
const _n = new THREE.Vector3();
/** Hands device: where your Feet partner's steered foot would go on the real climber, and whether it can (white/red). */
function judgePartnerAim() {
  const id = remoteAim.limb && performance.now() < remoteAim.until && !limbs[remoteAim.limb].anim ? remoteAim.limb : null;
  if (!id || game.state !== 'climb') { partnerMarker.live = false; return; }
  const hit = wallHit(remoteAim.p.x, remoteAim.p.y);
  if (!hit) { partnerMarker.live = false; return; }
  const ev = evaluatePlacement(id, hit);
  partnerMarker.live = true; partnerMarker.ok = ev.ok; partnerMarker.why = ev.why || ''; partnerMarker.glide = false; // already smooth here
  partnerMarker.point.copy(hit.point).addScaledVector(surfNormal(hit.point.x, hit.point.y, _n), 0.03);
  partnerMarker.target.copy(partnerMarker.point);
}
const _snap: Snap = { p: new Array(POSE_KEYS.length * 3).fill(0), g: 0, h: 0, m: '', f: 0, tm: 0 };
const _hs = [-1, -1, -1, -1], _bp = [0, 0, 0], _gr = [100, 100];
export function updateRoom(dt: number) {
  if (room.status === 'in') {
    // you reached the top: your place among the room's finishers
    if (game.state === 'topout' && lastState !== 'topout' && !finishedAt.has('')) finishedAt.set('', performance.now());
    const runner = !ctrl.mirror; // the Feet person sends nothing: their climber is their partner's
    // collaborative Hands person: keep your partner's copy of your clips up to date
    if (runner && room.mode === 'collab') {
      const p = partnerId();
      if (p && sentClips !== bolts.length) { sentClips = bolts.length; send({ t: 'to', id: p, m: { t: 'clips', list: bolts.map(b => ({ x: b.x, y: b.y })), wait: game.clipCooldown } }); }
    }
    // collaborative Feet person: tell your partner which foot you've selected and where the one you're steering is, so
    // it follows your pointer on the shared climber and they see your ring and marker (sent at once when it changes)
    if (ctrl.mirror) {
      const p = partnerId(), steering = kbAim.active && (kbAim.limb === 'lf' || kbAim.limb === 'rf') && !limbs[kbAim.limb].anim ? kbAim.limb : null;
      const sel = game.selected === 'lf' || game.selected === 'rf' ? game.selected : null;
      aimT += dt;
      const w = walkCmd.d, key = `${sel}|${steering}|${w}`, changedNow = key !== lastAimKey;
      if (p && (steering || w || changedNow) && (aimT >= 1 / ROOM.collabHz || changedNow)) {
        aimT = 0; lastAimKey = key;
        send({ t: 'to', id: p, m: { t: 'aim', sel, limb: steering, ...(steering ? { p: [Math.round(kbAim.p.x * 1000), Math.round(kbAim.p.y * 1000), Math.round(kbAim.p.z * 1000)] } : {}), ...(w ? { w } : {}) } });
      }
    }
    // collaborative Hands device: judge the foot your partner is steering (on the real climber) and send them what's
    // drawn over the climber, so both screens show the same rings, markers and white/red
    if (runner && room.mode === 'collab') {
      const p = partnerId();
      // the foot your partner steers: glide towards their latest point (evens out uneven arrival), then judge it there
      if (remoteAim.limb) remoteAim.p.lerp(remoteAim.target, 1 - Math.exp(-dt * ROOM.smooth));
      judgePartnerAim();
      // your Feet partner walks the climber along the ground / a ledge (← →)
      if (remoteWalk.d && performance.now() < remoteWalk.until && game.state === 'climb' && !game.selected && standingOn()) { walk(remoteWalk.d, dt); partnerWalking = true; }
      else if (partnerWalking) { stopWalk(); partnerWalking = false; }
      ovT += dt;
      if (p && ovT >= 1 / ROOM.collabHz) {
        ovT = 0;
        const mm = (v: THREE.Vector3) => [Math.round(v.x * 1000), Math.round(v.y * 1000), Math.round(v.z * 1000)];
        send({ t: 'to', id: p, m: {
          t: 'ov', sel: game.selected,
          m: preview.live ? [...mm(preview.point), preview.ok ? 1 : 0] : null,
          v: remoteAim.limb && partnerMarker.live ? { limb: remoteAim.limb, ok: partnerMarker.ok, why: partnerMarker.why } : null,
          cp: (game.clipMode || throwSt.on) && clipPreview.live ? [...mm(clipPreview.point), clipPreview.ok ? 1 : 0, throwSt.on ? 1 : 0] : null,
        } });
      }
    }
    sendT += dt;
    if (runner && sendT >= 1 / (room.mode === 'collab' ? ROOM.collabHz : ROOM.sendHz)) {
      sendT = 0;
      for (let i = 0; i < POSE_KEYS.length; i++) { const v = pose[POSE_KEYS[i]]; _snap.p[i * 3] = Math.round(v.x * 1000); _snap.p[i * 3 + 1] = Math.round(v.y * 1000); _snap.p[i * 3 + 2] = Math.round(v.z * 1000); }
      _snap.g = (limbs.lh.hold && !limbs.lh.anim ? 1 : 0) | (limbs.rh.hold && !limbs.rh.anim ? 2 : 0);
      _snap.h = Math.round(myHeight() * 10) / 10; _snap.m = game.state; _snap.f = game.falls; _snap.tm = Math.round(game.time);
      if (room.mode === 'collab') {
        for (let i = 0; i < 4; i++) { const l = limbs[LIMB_IDS[i]], h = l.anim ? l.anim.hold : l.hold; _hs[i] = h ? h.id : -1; }
        _bp[0] = Math.round(pose.pelvis.x * 1000); _bp[1] = Math.round(pose.pelvis.y * 1000); _bp[2] = Math.round(pose.pelvis.z * 1000);
        _gr[0] = Math.round(limbs.lh.grip); _gr[1] = Math.round(limbs.rh.grip);
        _snap.hs = _hs; _snap.bp = _bp; _snap.gr = _gr; _snap.mv = game.moves;
      } else { delete _snap.hs; delete _snap.bp; delete _snap.gr; delete _snap.mv; }
      send({ t: 'state', s: _snap });
    }
  }
  lastState = game.state;
  // the Feet person sees the climber their partner runs; until there is one (no Hands person yet), their own
  // climber stands in their lane so there's always someone on screen
  if (room.status === 'in' && room.mode === 'collab') {
    const p = ctrl.mirror ? partnerId() : null, r = p ? room.remotes.get(p) : null;
    climber.visible = !ctrl.mirror || !(r && r.target);
  }
  // other climbers glide smoothly towards their latest pose (no guessing ahead: updates arrive unevenly over the
  // internet, and predicting from them overshoots and jitters; this loose follow evens the arrival out)
  const k = 1 - Math.exp(-dt * ROOM.smooth);
  sharedPose = null;
  for (const r of room.remotes.values()) {
    if (!r.target) continue;
    const p = r.target;
    for (let i = 0; i < POSE_KEYS.length; i++) r.cur[POSE_KEYS[i]].lerp(_v.set(p[i * 3] / 1000, p[i * 3 + 1] / 1000, p[i * 3 + 2] / 1000), k);
    const shown = ownFootOn(r);
    if (ctrl.mirror && r.info.id === partnerId()) sharedPose = shown; // your climber (as its Feet): rings drawn on it
    r.model.render(shown, null, r.info.mode === 'falling', (r.grip & 1) > 0, (r.grip & 2) > 0);
    r.label.position.copy(r.cur.head).y += 0.36;
    // your own climber (you're its Feet) doesn't need a name tag
    r.label.visible = !(ctrl.mirror && r.info.id === partnerId());
  }
  sharedView.pose = sharedPose;
  // collaborative Feet person: your jumps are done on the Hands device, which runs the climber
  jumpRelay.send = ctrl.mirror && partnerId() ? relayJump : null;
  listT += dt;
  if (listDirty && listT > 0.5) { listT = 0; listDirty = false; changed(); } // refresh the player list (heights) twice a second
}
const _v = new THREE.Vector3();
/** Feet person: the pose of your shared climber as drawn on your screen (rings go on it), or null. */
let sharedPose: Pose | null = null;
export const sharedClimberPose = () => sharedPose;
/**
 * Feet person: draw the foot you're steering right at your own marker on your screen, straight away (the climber
 * itself is your partner's, so otherwise your foot would trail your pointer by the round trip). Everyone else sees
 * it through the shared climber as usual.
 */
const _disp = {} as Pose;
for (const k of POSE_KEYS) _disp[k] = new THREE.Vector3();
const _side = new THREE.Vector3(), _pole = new THREE.Vector3();
function ownFootOn(r: Remote): Pose {
  const id = kbAim.active && ctrl.mirror && (kbAim.limb === 'lf' || kbAim.limb === 'rf') && !limbs[kbAim.limb].anim ? kbAim.limb : null;
  if (!id || r.info.id !== partnerId()) return r.cur;
  for (const k of POSE_KEYS) _disp[k].copy(r.cur[k]);
  const left = id === 'lf', hip = left ? _disp.lHip : _disp.rHip;
  _side.subVectors(_disp.rHip, _disp.lHip).normalize();
  _pole.copy(_side).multiplyScalar(left ? -0.9 : 0.9).add(_v.set(0, 0.1, 0.8)); // the knee bends like your own climber's
  ik(hip, limbs[id].eff, CL.TH, CL.SH, _pole, left ? _disp.lKn : _disp.rKn, left ? _disp.lFt : _disp.rFt);
  clearOfRock(left ? _disp.lKn : _disp.rKn, 0.07);
  return _disp;
}

/** Opened with ?room=CODE: join it. Opened with ?create=1 (just created from the solo wall): create it. */
export function initRoom() {
  const q = new URLSearchParams(location.search);
  if (roomsAvailable() && LANES === ROOM.lanes) {
    if (q.has('create')) {
      let name = '', mode: RoomMode = 'competitive';
      try {
        name = sessionStorage.getItem(NAME_KEY) || ''; sessionStorage.removeItem(NAME_KEY);
        if (sessionStorage.getItem(MODE_KEY) === 'collab') mode = 'collab'; sessionStorage.removeItem(MODE_KEY);
      } catch { /* defaults */ }
      createRoom(name || 'Climbing team', mode);
    } else if (q.get('room')) joinRoom(q.get('room')!);
  } else if (q.get('room') && roomsAvailable()) joinRoom(q.get('room')!);
  // collaborative Feet person: foot moves go to the Hands person, who runs the climber
  moveListeners.push((limb, x, y) => { const p = partnerId(); if (p) send({ t: 'to', id: p, m: { t: 'place', limb, p: [Math.round(x * 1000), Math.round(y * 1000)] } }); else toast(ctrl.waitMsg, 'bad'); });
  // climber events both partners should see go to the Feet person too
  teamMsg.send = (text, kind) => { if (room.status === 'in' && room.mode === 'collab' && !ctrl.mirror) { const p = partnerId(); if (p) send({ t: 'to', id: p, m: { t: 'msg', text, kind } }); } };
  addEventListener('pagehide', () => { if (room.status !== 'off') leaveRoom(false, '', false); });
  // a message from just before the reload back to the solo rock
  let msg = '';
  try { msg = sessionStorage.getItem(MSG_KEY) || ''; sessionStorage.removeItem(MSG_KEY); } catch { /* none */ }
  if (msg) setTimeout(() => toast(msg), 400);
}
