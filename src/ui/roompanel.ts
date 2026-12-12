/**
 * The Create Room button (top right) and its panel: create a named room (choosing Competitive or Collaborative, each
 * with an ⓘ explanation), join with a code, share the code/link, see who's in. Collaborative rooms ask you to pick
 * your spot (a climber and Hands or Feet) when you join; "Change climber / role" reopens it.
 * In a room, the climbers list under the button: pick someone (click/tap, or keys 1–4 for climbers 1–4) to watch their
 * climb; "You", "Back to me", or moving a limb brings the camera back.
 */
import { ROOM } from '../config';
import {
  room, onRoomChange, createRoom, joinRoom, leaveRoom, roomLink, normalizeCode, roomsAvailable, watch, standings, roster,
  climberName, charColor, charOf, mySpot, pickSpot, lockSpot, climbersNeeded, joinedListeners, refusedListeners,
  switchLimbs, answerSwap, swapAskListeners, answerRestart, restartAskListeners, type RoomMode, type Role,
} from '../net/room';
import { view, ctrl } from '../game/state';
import { isCoarse } from '../core/math';
import { $, toast } from './hud';

const esc = (s: string) => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
const show = (id: string, on: boolean) => { $(id).style.display = on ? '' : 'none'; };
const maxPeople = () => (room.mode === 'collab' ? ROOM.lanes * 2 : ROOM.maxPlayers);

const copyTimers = new Map<HTMLElement, number>();
/** Copy, and show it on the button: "Copied ✓" for 3 seconds, then back to its label. */
async function copy(text: string, what: string, btn?: HTMLElement) {
  try {
    await navigator.clipboard.writeText(text); toast(`${what} copied`, 'good');
    if (btn) {
      const label = btn.dataset.label || btn.textContent || ''; btn.dataset.label = label;
      btn.textContent = 'Copied ✓'; btn.classList.add('copied');
      clearTimeout(copyTimers.get(btn));
      copyTimers.set(btn, window.setTimeout(() => { btn.textContent = label; btn.classList.remove('copied'); }, 3000));
    }
  }
  catch { // older browsers / no permission: select the text so the player can copy it
    const el = $('roomLink') as HTMLInputElement; el.value = text; el.select(); toast('Press Ctrl+C / ⌘C to copy');
  }
}

/** The climbers list (right side): everyone in the room by climber, with height; the one you're watching is lit. */
function renderList() {
  const list = $('roomList'), inRoom = room.status === 'in';
  list.style.display = inRoom ? '' : 'none';
  if (!inRoom) return;
  const watched = view.watch;
  $('roomListRows').innerHTML = roster().map(p => {
    const on = p.you ? !watched : watched === p.id || (room.mode === 'collab' && !!watched && charOf(watched) === p.char && !p.you);
    const where = p.mode === 'topout' ? '🏁' : p.mode === 'title' ? '…' : `${p.h.toFixed(1)} m`;
    return `<button data-id="${p.id}" class="${on ? 'on' : ''}" title="${p.you ? 'Back to your climb' : 'Watch ' + esc(p.label)}"><i style="background:${charColor(p.char)}"></i><span class="n">${esc(p.label)}</span><span class="h">${where}</span><kbd>${p.char + 1}</kbd></button>`;
  }).join('');
}
/** 1st, 2nd, 3rd, 4th */
const ordinal = (n: number) => n + (n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th');
const MEDAL = ['🥇', '🥈', '🥉'];
let winT = 0, winWasOpen = false;
/**
 * The summit card in a room: instead of the solo "Congratulations!", your place among the room's climbers and where
 * everyone else is (finished with their place, or % of the climb and ledges passed). Refreshed while it's open.
 */
function renderRoomWin() {
  const rows = room.status === 'in' ? standings() : [], box = $('winRoom');
  const inRoom = rows.length > 1 || (room.status === 'in' && room.mode === 'collab' && rows.length === 1);
  box.style.display = inRoom ? '' : 'none';
  if (!inRoom) { $('winTitle').textContent = 'Congratulations!'; $('winSub').textContent = 'You reached the top of the climb'; return; }
  const me = rows.find(r => r.you)!, n = rows.length, where = room.name ? '“' + room.name + '”' : 'room ' + room.code;
  if (n === 1) { $('winTitle').textContent = 'Top out together! 🤝'; $('winSub').textContent = `${climberName(me.char)} in ${where}`; }
  else {
    $('winTitle').textContent = me.place === 1 ? (room.mode === 'collab' ? 'Your team is first! 🏆' : 'First to the top! 🏆') : 'You reached the top!';
    $('winSub').textContent = `${me.place ? ordinal(me.place) : '—'} of ${n} in ${where}`;
  }
  box.innerHTML = rows.map(r => {
    const status = r.topped ? `🏁 Reached the top` : `${r.pct}% up · ${r.ledges === 0 ? 'below ledge 1' : r.ledges === 1 ? 'past ledge 1' : 'past both ledges'}`;
    const badge = r.topped ? (MEDAL[r.place - 1] ?? ordinal(r.place)) : '…';
    const name = r.you ? (room.mode === 'collab' ? `You (${climberName(r.char)})` : 'You') : climberName(r.char);
    return `<div class="wr${r.you ? ' me' : ''}"><span class="wb">${badge}</span><i style="background:${charColor(r.char)}"></i>`
      + `<span class="wn">${esc(name)}</span><span class="ws">${status}</span>`
      + `<span class="wbar"><b style="width:${r.topped ? 100 : r.pct}%;background:${charColor(r.char)}"></b></span></div>`;
  }).join('');
}

let shownWatch: string | null = null, shownList = '';
/** Call every frame: keeps the list highlight and the "Watching …" banner in step with the camera. */
export function updateRoomUI() {
  // the banner sits just above the hint (whose height changes with its text and the screen), never over it
  const banner = $('watchBanner');
  if (banner.style.display !== 'none') {
    const hint = $('hint'), top = hint.style.visibility === 'hidden' ? null : hint.getBoundingClientRect().top;
    banner.style.bottom = top == null || !hint.textContent ? '' : `${Math.round(innerHeight - top + 10)}px`;
  }
  // the summit card is open: keep the room standings on it fresh (4 times a second)
  const winOpen = !$('win').classList.contains('hidden');
  if (winOpen && (!winWasOpen || (winT = (winT + 1) % 15) === 0)) renderRoomWin(); // straight away when it opens
  winWasOpen = winOpen;
  // the hint is about your own climb: hide it while watching someone; collaborative: say what you're waiting for
  const key = `${view.watch}|${ctrl.ready}|${ctrl.waitMsg}`;
  if (key === shownList) return;
  shownList = key;
  shownWatch = view.watch;
  renderList();
  const b = $('watchBanner'), r = shownWatch ? room.remotes.get(shownWatch) : null;
  const waiting = room.status === 'in' && !ctrl.ready;
  b.style.display = r || waiting ? '' : 'none';
  $('hint').style.visibility = r ? 'hidden' : ''; // watching someone: the hint is about your own climb; waiting: keep it
  if (r) b.innerHTML = `👁 Watching <b style="color:${charColor(charOf(r.info.id))}">${esc(climberName(charOf(r.info.id)))}</b><button id="btnBackToMe">Back to me${isCoarse ? '' : ` (${charOf('') + 1})`}</button>`;
  else if (waiting) b.innerHTML = `⏳ ${esc(ctrl.waitMsg)}<button id="btnOpenSpots">Selections</button>`;
}
/** Watch climber number `n` (1–4 keys); your own climber = back to you. */
export function watchSlot(slot: number) {
  if (room.status !== 'in') return;
  if (slot === charOf('')) { watch(null); return; }
  const r = [...room.remotes.values()].find(x => charOf(x.info.id) === slot && x.target);
  if (r) watch(r.info.id);
}

/* ---- collaborative: choose your climber, then hands or feet, then confirm (final) ---- */
let pickChar = -1, pickRole: Role | null = null, waitingFor: { char: number; role: Role } | null = null;
const spotStep = (n: 1 | 2 | 3) => { show('spotStep1', n === 1); show('spotStep2', n === 2); show('spotView', n === 3); };
/** Who's on climber c: { hands: id | undefined, feet: id | undefined } */
function occupants(c: number) {
  const o: Partial<Record<Role, string>> = {};
  for (const [id, s] of Object.entries(room.roles)) if (s && s.char === c) o[s.role] = id;
  return o;
}
const isMe = (id?: string) => !!id && id === room.myId;
/** Step 1: the climbers the people in the room need (two per climber), with who's on each. */
function renderClimbers() {
  const n = climbersNeeded();
  $('spotClimbers').innerHTML = Array.from({ length: n }, (_, c) => {
    const o = occupants(c);
    const free = (['hands', 'feet'] as Role[]).filter(r => !o[r] || isMe(o[r]));
    const tag = (r: Role) => (isMe(o[r]) ? 'you (not confirmed)' : o[r] ? 'taken' : 'free');
    return `<button class="sclimb" data-char="${c}" ${free.length ? '' : 'disabled'}><i style="background:${charColor(c)}"></i><span class="st"><b>${climberName(c)}</b><span>✋ Hands: ${tag('hands')} · 🦶 Feet: ${tag('feet')}</span></span><span class="go">${free.length ? '›' : 'Full'}</span></button>`;
  }).join('');
}
/** Step 2: hands or feet on the chosen climber. */
function renderRoles() {
  const o = occupants(pickChar);
  $('spotRoleTitle').innerHTML = `<i class="dot" style="background:${charColor(pickChar)}"></i>${climberName(pickChar)}: hands or feet?`;
  const card = (r: Role, icon: string, title: string, what: string) => {
    const taken = !!o[r] && !isMe(o[r]);
    return `<button class="srole${pickRole === r ? ' on' : ''}" data-role="${r}" ${taken ? 'disabled' : ''}><span class="ri2">${icon}</span><span class="st"><b>${title}</b><span>${taken ? 'Taken' : what}</span></span></button>`;
  };
  $('spotRoles').innerHTML = card('hands', '✋', 'Hands', 'Q / E to move the hands · clips · chalk') + card('feet', '🦶', 'Feet', 'A / D to move the feet');
  ($('spotConfirm') as HTMLButtonElement).disabled = !pickRole || !!waitingFor;
  $('spotConfirm').textContent = waitingFor ? 'Confirming…' : 'Confirm';
}
/** After confirming: everyone's selections (read only). */
function renderSelections() {
  const n = climbersNeeded(), me = mySpot();
  $('spotViewLead').textContent = me ? `You're the ${me.role === 'hands' ? 'Hands' : 'Feet'} of ${climberName(me.char)}. Your climber is fixed; you can swap hands and feet with your partner.` : '';
  // switch limbs on your own climber: straight away if the other half is free, else your partner is asked
  const sw = $('spotSwitch');
  sw.style.display = me ? '' : 'none';
  if (me) {
    const other = me.role === 'hands' ? 'feet' : 'hands', taken = !!occupants(me.char)[other as Role];
    sw.innerHTML = `🔄 Switch to ${other === 'hands' ? '✋ Hands' : '🦶 Feet'}<small>${taken ? 'asks your partner to swap' : 'free: switch now'}</small>`;
  }
  $('spotTable').innerHTML = Array.from({ length: n }, (_, c) => {
    const o = occupants(c);
    const cell = (r: Role) => `<span class="${isMe(o[r]) ? 'me' : o[r] ? 'taken' : 'free'}">${r === 'hands' ? '✋ Hands' : '🦶 Feet'}<small>${isMe(o[r]) ? 'You' : o[r] ? 'Taken' : 'Waiting for someone'}</small></span>`;
    return `<div class="srow"><span class="sname"><i style="background:${charColor(c)}"></i>${climberName(c)}</span>${cell('hands')}${cell('feet')}</div>`;
  }).join('');
}
function renderSpots() {
  if (room.spotLocked) { spotStep(3); renderSelections(); return; }
  if (pickChar >= 0) { spotStep(2); renderRoles(); } else { spotStep(1); renderClimbers(); }
}
const openSpots = () => {
  if (room.mode !== 'collab' || room.status !== 'in') return;
  if (!room.spotLocked) { pickChar = -1; pickRole = null; waitingFor = null; }
  renderSpots(); $('spotPanel').classList.remove('hidden');
};
const closeSpots = () => {
  $('spotPanel').classList.add('hidden');
  if (room.createdHere && room.spotLocked && !shownCodeAfterPick) { shownCodeAfterPick = true; $('roomPanel').classList.remove('hidden'); render(); } // creator: now the code to share
};
let shownCodeAfterPick = false;
/** Your choice went through: lock it (final) and show everyone's selections. */
function onRolesForPick() {
  const me = mySpot();
  if (waitingFor && me && me.char === waitingFor.char && me.role === waitingFor.role) { waitingFor = null; lockSpot(); toast(`You're the ${me.role === 'hands' ? 'Hands' : 'Feet'} of ${climberName(me.char)} ✓`, 'good'); }
}
/** The badge on the main screen: your climber and limbs (tap for everyone's selections). */
function renderBadge() {
  const b = $('mySpotBadge'), me = room.status === 'in' && room.mode === 'collab' ? mySpot() : null;
  b.style.display = me ? '' : 'none';
  if (me) b.innerHTML = `<i style="background:${charColor(me.char)}"></i><span>${climberName(me.char)} · ${me.role === 'hands' ? '✋ Hands' : '🦶 Feet'}</span>${room.spotLocked ? '' : '<em>choose</em>'}`;
}

function render() {
  renderList();
  renderBadge();
  if (waitingFor) onRolesForPick();
  if (!$('spotPanel').classList.contains('hidden')) renderSpots();
  const s = room.status, inRoom = s === 'in';
  const choosing = s === 'off' && $('roomModes').dataset.on === '1';
  show('roomOff', s === 'off' && !choosing); show('roomModes', choosing); show('roomBusy', s === 'connecting'); show('roomOn', inRoom);
  $('roomBusy').textContent = room.code ? `Joining room ${room.code}…` : 'Setting up the room wall…';
  $('roomErr').textContent = s === 'off' ? room.error : '';
  $('roomTitle').textContent = inRoom ? `👥 ${room.name || 'Room ' + room.code}` : '👥 Climb together';
  $('roomLead').style.display = inRoom || choosing ? 'none' : '';
  const n = room.remotes.size + 1;
  const badge = $('roomCount');
  badge.textContent = inRoom ? String(n) : '';
  badge.style.display = inRoom ? '' : 'none';
  $('roomBtnTxt').textContent = inRoom ? `Room ${room.code}` : s === 'connecting' ? 'Connecting…' : 'Create Room';
  $('btnRoom').classList.toggle('on', inRoom);
  if (!inRoom) return;
  $('roomCode').textContent = room.code;
  ($('roomLink') as HTMLInputElement).value = roomLink();
  $('roomCountTxt').textContent = `${n} / ${maxPeople()} ${room.mode === 'collab' ? 'people' : 'climbers'}`;
  $('roomModeTxt').textContent = room.mode === 'collab' ? `🤝 Collaborative · you're ${mySpot()?.role === 'feet' ? 'the Feet' : 'the Hands'} of ${climberName(charOf(''))}` : '🏁 Competitive';
  show('btnChangeSpot', room.mode === 'collab');
  $('btnChangeSpot').textContent = room.spotLocked ? 'Selections' : 'Choose climber';
  $('roomPlayers').innerHTML = roster().map(p => {
    const where = p.you ? '' : p.mode === 'topout' ? '🏁 top' : p.mode === 'falling' ? 'falling' : p.mode === 'title' ? 'getting ready' : `${p.h.toFixed(1)} m`;
    return `<div class="prow"><i style="background:${charColor(p.char)}"></i><span class="pn">${esc(p.label)}</span>${p.you ? '<em>you</em>' : ''}<span class="ph">${where}</span></div>`;
  }).join('');
}

export function setupRoomPanel() {
  if (!roomsAvailable()) { $('btnRoom').style.display = 'none'; return; } // no room server configured for this build
  const panel = $('roomPanel'), nameIn = $('roomNameIn') as HTMLInputElement, codeIn = $('roomCodeIn') as HTMLInputElement;
  const modes = $('roomModes');
  const open = () => { panel.classList.remove('hidden'); render(); };
  const close = () => { panel.classList.add('hidden'); modes.dataset.on = ''; render(); };
  $('btnRoom').addEventListener('click', open);
  $('roomClose').addEventListener('click', close);
  panel.addEventListener('pointerdown', e => { if (e.target === panel) close(); }); // tap outside the card
  // Create a room → choose the mode (each with an ⓘ explanation) → create
  const chooseMode = () => { modes.dataset.on = '1'; render(); };
  $('btnCreateRoom').addEventListener('click', chooseMode);
  nameIn.addEventListener('keydown', e => { if (e.key === 'Enter') chooseMode(); });
  $('btnModeBack').addEventListener('click', () => { modes.dataset.on = ''; render(); });
  modes.addEventListener('click', e => {
    const t = e.target as HTMLElement, help = t.closest('.mhelp'), pick = t.closest('.mpick') as HTMLElement | null;
    if (help) { const card = help.closest('.modecard')!; const on = card.classList.toggle('open'); help.setAttribute('aria-expanded', String(on)); return; }
    if (pick) { modes.dataset.on = ''; createRoom(nameIn.value, pick.dataset.mode as RoomMode); }
  });
  const join = () => joinRoom(codeIn.value);
  $('btnJoinRoom').addEventListener('click', join);
  codeIn.addEventListener('input', () => { codeIn.value = normalizeCode(codeIn.value); });
  codeIn.addEventListener('keydown', e => { if (e.key === 'Enter') join(); });
  $('btnCopyCode').addEventListener('click', () => copy(room.code, 'Room code', $('btnCopyCode')));
  $('btnCopyLink').addEventListener('click', () => copy(roomLink(), 'Link', $('btnCopyLink')));
  const share = $('btnShareRoom');
  if (!navigator.share) share.style.display = 'none';
  share.addEventListener('click', () => { navigator.share?.({ title: 'Rockclimber', text: `Climb with me! Room ${room.code}`, url: roomLink() }).catch(() => {}); });
  $('btnLeaveRoom').addEventListener('click', () => leaveRoom());
  // collaborative: choose a climber → hands or feet → confirm (final); afterwards the same pop-up shows the selections
  $('btnChangeSpot').addEventListener('click', () => { close(); openSpots(); });
  $('mySpotBadge').addEventListener('click', openSpots);
  $('spotClimbers').addEventListener('click', e => {
    const b = (e.target as HTMLElement).closest('button') as HTMLButtonElement | null;
    if (!b || b.disabled) return;
    pickChar = Number(b.dataset.char); const me = mySpot();
    pickRole = me && me.char === pickChar ? me.role : null;
    renderSpots();
  });
  $('spotRoles').addEventListener('click', e => {
    const b = (e.target as HTMLElement).closest('button') as HTMLButtonElement | null;
    if (!b || b.disabled) return;
    pickRole = b.dataset.role as Role; renderRoles();
  });
  $('spotBack').addEventListener('click', () => { pickChar = -1; pickRole = null; waitingFor = null; renderSpots(); });
  $('spotConfirm').addEventListener('click', () => {
    if (pickChar < 0 || !pickRole) return;
    const me = mySpot();
    waitingFor = { char: pickChar, role: pickRole };
    if (me && me.char === pickChar && me.role === pickRole) onRolesForPick(); else pickSpot(pickChar, pickRole);
    renderSpots();
  });
  refusedListeners.push(() => { waitingFor = null; pickChar = -1; pickRole = null; renderSpots(); });
  $('spotViewDone').addEventListener('click', closeSpots);
  $('spotSwitch').addEventListener('click', () => { switchLimbs(); });
  // your partner asks to swap Hands and Feet
  let swapFrom = '';
  swapAskListeners.push(from => {
    const me = mySpot();
    if (!me) return;
    swapFrom = from;
    $('swapAskText').textContent = `Your partner on ${climberName(me.char)} wants to swap: you'd take the ${me.role === 'hands' ? 'feet (A / D)' : 'hands (Q / E, clips, chalk)'}.`;
    $('swapAsk').classList.remove('hidden');
  });
  $('swapYes').addEventListener('click', () => { $('swapAsk').classList.add('hidden'); answerSwap(swapFrom, true); });
  $('swapNo').addEventListener('click', () => { $('swapAsk').classList.add('hidden'); answerSwap(swapFrom, false); });
  // your partner asks to restart the climb from the ground (the prompt closes itself after 20 s: the request lapses)
  let restartTimer = 0;
  const closeRestart = () => { $('restartAsk').classList.add('hidden'); clearTimeout(restartTimer); };
  restartAskListeners.push(from => {
    if (!from) { closeRestart(); return; }
    $('restartAsk').classList.remove('hidden');
    clearTimeout(restartTimer);
    restartTimer = window.setTimeout(() => { if (!$('restartAsk').classList.contains('hidden')) { closeRestart(); } }, 20000); // no answer: the request lapses
  });
  $('restartYes').addEventListener('click', () => { closeRestart(); answerRestart(true); });
  $('restartNo').addEventListener('click', () => { closeRestart(); answerRestart(false); });
  $('spotClose').addEventListener('click', closeSpots);
  // entering a collaborative room: everyone chooses their climber and limbs first
  joinedListeners.push(() => { if (room.mode === 'collab' && !room.spotLocked) { panel.classList.add('hidden'); openSpots(); } });
  addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (!$('spotPanel').classList.contains('hidden')) { closeSpots(); e.stopImmediatePropagation(); }
    else if (!panel.classList.contains('hidden')) { close(); e.stopImmediatePropagation(); }
  }, true);
  onRoomChange(render);
  $('roomListRows').addEventListener('click', e => {
    const btn = (e.target as HTMLElement).closest('button');
    if (btn) { watch(btn.dataset.id || null); btn.blur(); }
  });
  $('watchBanner').addEventListener('click', e => {
    const id = (e.target as HTMLElement).id;
    if (id === 'btnBackToMe') watch(null);
    if (id === 'btnOpenSpots') openSpots();
  });
  render();
  // just created a room from the solo wall (the page reloaded onto the room wall): show its code straight away
  if (new URLSearchParams(location.search).has('create')) open();
}
