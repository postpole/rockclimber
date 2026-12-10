/** The Create Room button (top right) and its panel: create a named room, join with a code, share the code/link, see who's in. */
import { ROOM } from '../config';
import { room, onRoomChange, createRoom, joinRoom, leaveRoom, roomLink, normalizeCode, playerName, slotColor, roomsAvailable } from '../net/room';
import { $, toast } from './hud';

const esc = (s: string) => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
const show = (id: string, on: boolean) => { $(id).style.display = on ? '' : 'none'; };

async function copy(text: string, what: string) {
  try { await navigator.clipboard.writeText(text); toast(`${what} copied`, 'good'); }
  catch { // older browsers / no permission: select the text so the player can copy it
    const el = $('roomLink') as HTMLInputElement; el.value = text; el.select(); toast('Press Ctrl+C / ⌘C to copy');
  }
}

function render() {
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
  render();
  // just created a room from the solo wall (the page reloaded onto the room wall): show its code straight away
  if (new URLSearchParams(location.search).has('create')) open();
}
