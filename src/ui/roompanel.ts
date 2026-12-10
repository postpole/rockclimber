/**
 * The Create Room button (top right) and its panel: create a named room, join with a code, share the code/link, see
 * who's in. In a room, the climbers list under it: pick a climber (click/tap, or keys 1–4) to watch their climb;
 * "You" (or your own number, or moving a limb) brings the camera back.
 */
import { ROOM } from '../config';
import { room, onRoomChange, createRoom, joinRoom, leaveRoom, roomLink, normalizeCode, playerName, slotColor, roomsAvailable, watch, standings } from '../net/room';
import { view } from '../game/state';
import { body } from '../climber/body';
import { isCoarse } from '../core/math';
import { $, toast } from './hud';

const esc = (s: string) => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
const show = (id: string, on: boolean) => { $(id).style.display = on ? '' : 'none'; };

async function copy(text: string, what: string) {
  try { await navigator.clipboard.writeText(text); toast(`${what} copied`, 'good'); }
  catch { // older browsers / no permission: select the text so the player can copy it
    const el = $('roomLink') as HTMLInputElement; el.value = text; el.select(); toast('Press Ctrl+C / ⌘C to copy');
  }
}

/** The climbers list (right side): everyone in the room by lane, with their height; the one you're watching is lit. */
function renderList() {
  const list = $('roomList'), inRoom = room.status === 'in';
  list.style.display = inRoom ? '' : 'none';
  if (!inRoom) return;
  const rows = [{ id: '', slot: room.mySlot, h: Math.max(0, body.P.y - 0.88), mode: '' }, ...[...room.remotes.values()].map(r => ({ id: r.info.id, slot: r.info.slot, h: r.info.height, mode: r.info.mode }))]
    .sort((a, b) => a.slot - b.slot);
  $('roomListRows').innerHTML = rows.map(p => {
    const me = !p.id, on = (view.watch ?? '') === p.id;
    const where = p.mode === 'topout' ? '🏁' : p.mode === 'title' ? '…' : `${p.h.toFixed(1)} m`;
    return `<button data-id="${p.id}" class="${on ? 'on' : ''}" title="${me ? 'Back to your climb' : 'Watch ' + esc(playerName(p.slot))}"><i style="background:${slotColor(p.slot)}"></i><span class="n">${me ? 'You' : esc(playerName(p.slot))}</span><span class="h">${where}</span><kbd>${p.slot + 1}</kbd></button>`;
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
  const box = $('winRoom'), inRoom = room.status === 'in' && room.remotes.size > 0;
  box.style.display = inRoom ? '' : 'none';
  if (!inRoom) { $('winTitle').textContent = 'Congratulations!'; $('winSub').textContent = 'You reached the top of the climb'; return; }
  const rows = standings(), me = rows.find(r => r.you)!, n = rows.length;
  $('winTitle').textContent = me.place === 1 ? 'First to the top! 🏆' : 'You reached the top!';
  $('winSub').textContent = `${me.place ? ordinal(me.place) : '—'} of ${n} in ${room.name ? '“' + room.name + '”' : 'room ' + room.code}`;
  box.innerHTML = rows.map(r => {
    const status = r.topped ? `🏁 Reached the top` : `${r.pct}% up · ${r.ledges === 0 ? 'below ledge 1' : r.ledges === 1 ? 'past ledge 1' : 'past both ledges'}`;
    const badge = r.topped ? (MEDAL[r.place - 1] ?? ordinal(r.place)) : '…';
    return `<div class="wr${r.you ? ' me' : ''}"><span class="wb">${badge}</span><i style="background:${slotColor(r.slot)}"></i>`
      + `<span class="wn">${r.you ? 'You' : esc(playerName(r.slot))}</span><span class="ws">${status}</span>`
      + `<span class="wbar"><b style="width:${r.topped ? 100 : r.pct}%;background:${slotColor(r.slot)}"></b></span></div>`;
  }).join('');
}

let shownWatch: string | null = null;
/** Call every frame: keeps the list highlight and the "Watching …" banner in step with the camera. */
export function updateRoomUI() {
  // the summit card is open: keep the room standings on it fresh (4 times a second)
  const winOpen = !$('win').classList.contains('hidden');
  if (winOpen && (!winWasOpen || (winT = (winT + 1) % 15) === 0)) renderRoomWin(); // straight away when it opens
  winWasOpen = winOpen;
  if (view.watch === shownWatch) return;
  shownWatch = view.watch;
  renderList();
  const b = $('watchBanner'), r = view.watch ? room.remotes.get(view.watch) : null;
  b.style.display = r ? '' : 'none';
  $('hint').style.visibility = r ? 'hidden' : ''; // the hint is about your own climb
  if (r) b.innerHTML = `👁 Watching <b style="color:${slotColor(r.info.slot)}">${esc(playerName(r.info.slot))}</b><button id="btnBackToMe">Back to me${isCoarse ? '' : ` (${room.mySlot + 1})`}</button>`;
}
/** Watch the climber in lane `slot` (your own lane = back to you). */
export function watchSlot(slot: number) {
  if (room.status !== 'in') return;
  if (slot === room.mySlot) { watch(null); return; }
  const r = [...room.remotes.values()].find(x => x.info.slot === slot);
  if (r) watch(r.info.id);
}

function render() {
  renderList();
  const s = room.status, inRoom = s === 'in';
  show('roomOff', s === 'off'); show('roomBusy', s === 'connecting'); show('roomOn', inRoom);
  $('roomBusy').textContent = room.code ? `Joining room ${room.code}…` : 'Setting up the room wall…';
  $('roomErr').textContent = s === 'off' ? room.error : '';
  $('roomTitle').textContent = inRoom ? `👥 ${room.name || 'Room ' + room.code}` : '👥 Climb together';
  $('roomLead').style.display = inRoom ? 'none' : '';
  const n = room.remotes.size + 1;
  const badge = $('roomCount');
  badge.textContent = inRoom ? String(n) : '';
  badge.style.display = inRoom ? '' : 'none';
  $('roomBtnTxt').textContent = inRoom ? `Room ${room.code}` : s === 'connecting' ? 'Connecting…' : 'Create Room';
  $('btnRoom').classList.toggle('on', inRoom);
  if (!inRoom) return;
  $('roomCode').textContent = room.code;
  ($('roomLink') as HTMLInputElement).value = roomLink();
  $('roomCountTxt').textContent = `${n} / ${ROOM.maxPlayers} climbers`;
  const rows = [{ slot: room.mySlot, height: -1, mode: '', you: true }, ...[...room.remotes.values()].map(r => ({ ...r.info, you: false }))]
    .sort((a, b) => a.slot - b.slot);
  $('roomPlayers').innerHTML = rows.map(p => {
    const where = p.you ? '' : p.mode === 'topout' ? '🏁 top' : p.mode === 'falling' ? 'falling' : p.mode === 'title' ? 'getting ready' : `${p.height.toFixed(1)} m`;
    return `<div class="prow"><i style="background:${slotColor(p.slot)}"></i><span class="pn">${esc(playerName(p.slot))}</span>${p.you ? '<em>you</em>' : ''}<span class="ph">${where}</span></div>`;
  }).join('');
}

export function setupRoomPanel() {
  if (!roomsAvailable()) { $('btnRoom').style.display = 'none'; return; } // no room server configured for this build
  const panel = $('roomPanel'), nameIn = $('roomNameIn') as HTMLInputElement, codeIn = $('roomCodeIn') as HTMLInputElement;
  const open = () => { panel.classList.remove('hidden'); render(); };
  const close = () => panel.classList.add('hidden');
  $('btnRoom').addEventListener('click', open);
  $('roomClose').addEventListener('click', close);
  panel.addEventListener('pointerdown', e => { if (e.target === panel) close(); }); // tap outside the card
  const create = () => createRoom(nameIn.value);
  $('btnCreateRoom').addEventListener('click', create);
  nameIn.addEventListener('keydown', e => { if (e.key === 'Enter') create(); });
  const join = () => joinRoom(codeIn.value);
  $('btnJoinRoom').addEventListener('click', join);
  codeIn.addEventListener('input', () => { codeIn.value = normalizeCode(codeIn.value); });
  codeIn.addEventListener('keydown', e => { if (e.key === 'Enter') join(); });
  $('btnCopyCode').addEventListener('click', () => copy(room.code, 'Room code'));
  $('btnCopyLink').addEventListener('click', () => copy(roomLink(), 'Link'));
  const share = $('btnShareRoom');
  if (!navigator.share) share.style.display = 'none';
  share.addEventListener('click', () => { navigator.share?.({ title: 'Rockclimber', text: `Climb with me! Room ${room.code}`, url: roomLink() }).catch(() => {}); });
  $('btnLeaveRoom').addEventListener('click', () => leaveRoom());
  addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.classList.contains('hidden')) { close(); e.stopImmediatePropagation(); } }, true);
  onRoomChange(render);
  $('roomListRows').addEventListener('click', e => {
    const btn = (e.target as HTMLElement).closest('button');
    if (btn) { watch(btn.dataset.id || null); btn.blur(); }
  });
  $('watchBanner').addEventListener('click', e => { if ((e.target as HTMLElement).id === 'btnBackToMe') watch(null); });
  render();
  // just created a room from the solo wall (the page reloaded onto the room wall): show its code straight away
  if (new URLSearchParams(location.search).has('create')) open();
}
