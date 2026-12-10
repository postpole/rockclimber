/** Confetti for the summit screen: a 2D canvas over the game, a burst then a few seconds of gentle fall. */
const COLORS = ['#ff7a3d', '#ffd35a', '#5be39a', '#5ec8ff', '#ff5a8a', '#ffffff', '#c58bff'];
const N = 220;

interface Bit { x: number; y: number; vx: number; vy: number; r: number; vr: number; w: number; h: number; c: string; on: boolean }
const bits: Bit[] = [];
let canvas: HTMLCanvasElement | null = null, ctx: CanvasRenderingContext2D | null = null;
let running = false, t = 0, last = 0, raf = 0;

function spawn(b: Bit, burst: boolean) {
  const W = innerWidth;
  b.x = burst ? W / 2 + (Math.random() - 0.5) * W * 0.3 : Math.random() * W;
  b.y = burst ? innerHeight * 0.35 : -20;
  const a = -Math.PI / 2 + (Math.random() - 0.5) * 1.9, s = burst ? 380 + Math.random() * 520 : 40 + Math.random() * 60;
  b.vx = Math.cos(a) * s; b.vy = burst ? Math.sin(a) * s : s;
  b.r = Math.random() * 6.28; b.vr = (Math.random() - 0.5) * 12;
  b.w = 6 + Math.random() * 6; b.h = 3 + Math.random() * 4;
  b.c = COLORS[(Math.random() * COLORS.length) | 0]; b.on = true;
}

function frame(now: number) {
  if (!running || !canvas || !ctx) return;
  const dt = Math.min(0.05, (now - last) / 1000); last = now; t += dt;
  const W = innerWidth, H = innerHeight, dpr = Math.min(2, devicePixelRatio || 1);
  if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) { canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, W, H);
  let alive = 0;
  for (const b of bits) {
    if (!b.on) { if (t < 6 && Math.random() < dt * 0.9) spawn(b, false); else continue; } // keep it raining for a while
    b.vy += 420 * dt; b.vx *= 1 - dt * 1.6; b.vy = Math.min(b.vy, 170 + (b.w - 6) * 10);
    b.x += (b.vx + Math.sin(t * 3 + b.r) * 30) * dt; b.y += b.vy * dt; b.r += b.vr * dt;
    if (b.y > H + 20) { b.on = false; continue; }
    alive++;
    ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.r); ctx.scale(1, Math.abs(Math.cos(b.r * 1.3)) + 0.15);
    ctx.fillStyle = b.c; ctx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h); ctx.restore();
  }
  if (alive === 0 && t > 6) { running = false; ctx.clearRect(0, 0, W, H); return; }
  raf = requestAnimationFrame(frame);
}

export function startConfetti(host: HTMLElement) {
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.id = 'confetti';
    ctx = canvas.getContext('2d');
    for (let i = 0; i < N; i++) bits.push({ x: 0, y: 0, vx: 0, vy: 0, r: 0, vr: 0, w: 0, h: 0, c: '', on: false });
  }
  if (canvas.parentElement !== host) host.prepend(canvas);
  for (const b of bits) spawn(b, true);
  t = 0; last = performance.now();
  if (!running) { running = true; raf = requestAnimationFrame(frame); }
}

export function stopConfetti() {
  running = false; cancelAnimationFrame(raf);
  if (ctx && canvas) ctx.clearRect(0, 0, canvas.width, canvas.height);
}
