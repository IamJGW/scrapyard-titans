// Scrapyard Titans: visual effects, all drawn in code (no images, no libraries, nothing to download).
// - particles: one full-screen canvas that runs only while something is flying, then stops drawing
//     salvage (a mission job): welding sparks and scrap bits fly off the job bar
//     reveal (a new card): a burst in the card's rarity colour; Chrome, Gold and Prism hit harder
//     crate, land (a Titan joins a fight), impact (the battle result), weld (bolt-on), coins (daily scrap run), level up
// - glow: soft light added on the canvas ("lighter" blending), plus CSS glows in style.css (lead Titan, card rays)
// - shake: a short shake of the screen and the open sheet at big moments (battle result, rare card, level up)
// - background: junk heaps drifting at two speeds and rising embers behind everything (parallax on scroll too)
// Phones get fewer particles and a lighter canvas. "Reduce motion" turns off the shake and the drifting.
// Every call is wrapped so an effect can never stop the game (and does nothing under the jsc test page).

const W = () => (typeof window !== 'undefined' ? window : globalThis);
const mm = q => { try { return !!W().matchMedia(q).matches; } catch (e) { return false; } };
const reduced = () => mm('(prefers-reduced-motion: reduce)');
const small = () => mm('(pointer: coarse)') || Math.min(W().innerWidth || 0, W().innerHeight || 0) < 600;
const raf = cb => W().requestAnimationFrame(cb);
const any = a => a[Math.floor(Math.random() * a.length)];

export const RARITY_COLORS = {
  Rust: ['#c9784a', '#ffb07a', '#7d4426'], Iron: ['#b8bec4', '#ffffff', '#7a8088'],
  Steel: ['#dde3e8', '#9fc4ff', '#ffffff'], Chrome: ['#ffffff', '#cfe8ff', '#9fd8ff'],
  Gold: ['#ffe66b', '#ffc04d', '#fff3b0'], Prism: ['#ff8ad8', '#8affef', '#ffe66b'],
};
const HOT = ['#ffffff', '#fff2a8', '#ffc04d', '#ff8a3d'];   // welding sparks
const SCRAP = ['#8d9298', '#62676e', '#b0714a', '#7d4426']; // bits of junk

// ---------------------------------------------------------------------------------------------- particle canvas
let cv = null, ctx = null, scale = 1, running = false, last = 0;
const parts = [];
function setup() {
  if (ctx) return true;
  if (cv === false) return false;
  const c = document.createElement('canvas');
  const x = c && c.getContext && c.getContext('2d');
  if (!x) { cv = false; return false; }
  cv = c; ctx = x;
  cv.id = 'fx'; cv.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cv);
  size();
  W().addEventListener('resize', size);
  return true;
}
function size() {
  scale = Math.min(W().devicePixelRatio || 1, small() ? 1.5 : 2);
  cv.width = Math.round(W().innerWidth * scale);
  cv.height = Math.round(W().innerHeight * scale);
}
function add(p) {
  if (!setup()) return;
  const max = small() ? 160 : 320;
  if (parts.length >= max) parts.shift();
  p.t = 0; p.a = p.a ?? 1; p.drag = p.drag ?? 0.97; p.g = p.g ?? 0; p.vx = p.vx || 0; p.vy = p.vy || 0;
  p.rot = Math.random() * 6.28; p.spin = (Math.random() - 0.5) * 14;
  parts.push(p);
  if (!running) { running = true; last = performance.now(); raf(frame); }
}
function frame(now) {
  const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
  last = now;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, cv.width, cv.height);
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  for (let i = parts.length - 1; i >= 0; i--) {
    const p = parts[i];
    p.t += dt;
    if (p.t >= p.life) { parts.splice(i, 1); continue; }
    p.vy += p.g * dt; p.vx *= p.drag; p.vy *= p.drag;
    p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.spin * dt;
    const k = p.t / p.life;
    ctx.globalAlpha = p.a * (1 - k * k);
    ctx.globalCompositeOperation = p.kind === 'bit' || p.kind === 'smoke' ? 'source-over' : 'lighter';
    if (p.kind === 'spark') {          // a hot streak along its path
      ctx.strokeStyle = p.c; ctx.lineWidth = p.r * (1 - k * 0.6); ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * 0.035, p.y - p.vy * 0.035); ctx.stroke();
    } else if (p.kind === 'bit') {     // a tumbling scrap of metal
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      ctx.fillStyle = p.c; ctx.fillRect(-p.r, -p.r * 0.6, p.r * 2, p.r * 1.2);
      ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(-p.r, -p.r * 0.6, p.r * 2, p.r * 0.35);
      ctx.restore();
    } else if (p.kind === 'glow' || p.kind === 'smoke') { // a soft round light (or puff of smoke)
      const r = p.r * (0.6 + 0.7 * k);
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
      g.addColorStop(0, p.c); g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.fillRect(p.x - r, p.y - r, r * 2, r * 2);
    } else if (p.kind === 'ring') {    // a shock ring spreading out
      ctx.strokeStyle = p.c; ctx.lineWidth = Math.max(1, p.w * (1 - k));
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r * (0.15 + k), 0, Math.PI * 2); ctx.stroke();
    } else {                           // a round fleck
      ctx.fillStyle = p.c;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r * (1 - k * 0.6), 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  if (parts.length) raf(frame);
  else { running = false; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height); }
}

const box = el => {
  if (!el || !el.getBoundingClientRect) return null;
  const r = el.getBoundingClientRect();
  return r.width || r.height ? r : null;
};
const many = n => Math.max(1, Math.round(n * (small() ? 0.6 : 1) * (reduced() ? 0.4 : 1)));

function spray(x, y, o) {
  const n = many(o.n || 16);
  for (let i = 0; i < n; i++) {
    const a = o.dir != null ? o.dir + (Math.random() - 0.5) * (o.spread ?? 1.6) : Math.random() * Math.PI * 2;
    const v = (o.speed || 280) * (0.35 + Math.random() * 0.8);
    add({ kind: o.kind || 'dot', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - (o.up || 0), g: o.g ?? 600, drag: o.drag,
      r: (o.r || 3) * (0.6 + Math.random() * 0.8), c: any(o.colors || HOT), life: (o.life || 0.6) * (0.7 + Math.random() * 0.6) });
  }
}
const glow = (x, y, r = 80, c = 'rgba(255,192,77,.7)', life = 0.45) => add({ kind: 'glow', x, y, r, c, life });
const ring = (x, y, r = 70, c = '#ffc04d', life = 0.45, w = 5) => add({ kind: 'ring', x, y, r, c, life, w, a: 0.9 });

// --------------------------------------------------------------------------------------------- the moments
// A mission job: the Titan rips junk loose. Sparks and scrap bits fly off the end of the job bar.
function salvage(jobEl) {
  const bar = jobEl && jobEl.querySelector && jobEl.querySelector('.jbar i');
  const b = box(bar) || box(jobEl);
  if (!b) return;
  const x = bar && box(bar) ? b.right : b.left + b.width / 2, y = b.top + b.height / 2;
  glow(x, y, 46, 'rgba(255,170,70,.75)', 0.35);
  spray(x, y, { kind: 'spark', n: 18, dir: -Math.PI / 2, spread: 2.4, speed: 380, r: 2.2, life: 0.55 });
  spray(x, y, { kind: 'bit', n: 9, dir: -Math.PI / 2, spread: 1.8, speed: 260, r: 3.5, colors: SCRAP, g: 900, life: 0.9 });
}
// A card shows up: a burst in its rarity colour. Rare ones also ring, glow bigger and shake a little.
function reveal(cardEl, rarity) {
  const b = box(cardEl);
  if (!b) return;
  const x = b.left + b.width / 2, y = b.top + b.height * 0.42;
  const big = ['Chrome', 'Gold', 'Prism'].includes(rarity);
  const colors = RARITY_COLORS[rarity] || RARITY_COLORS.Iron;
  glow(x, y, big ? 190 : 120, big ? 'rgba(255,230,140,.55)' : 'rgba(255,255,255,.28)', 0.6);
  if (big) { ring(x, y, b.width * 0.9, colors[0], 0.6, 6); setTimeout(() => ring(x, y, b.width * 1.2, colors[1], 0.7, 4), 140); shake(0.5); }
  spray(x, y, { kind: 'dot', n: big ? 46 : 24, speed: big ? 420 : 300, r: 3, g: 240, colors, life: big ? 1.1 : 0.8 });
  spray(x, y, { kind: 'spark', n: big ? 20 : 8, speed: 380, r: 2, g: 300, colors, life: 0.6 });
}
// The crate rattles: bits of junk jump off it, then it bursts.
function crate(crateEl) {
  const b = box(crateEl);
  if (!b) return;
  const x = b.left + b.width / 2, y = b.top + b.height / 2;
  [0, 180, 360].forEach(ms => setTimeout(() => spray(x, y - b.height * 0.2, { kind: 'bit', n: 4, dir: -Math.PI / 2, spread: 2, speed: 240, r: 4, colors: SCRAP, g: 900, life: 0.7 }), ms));
  setTimeout(() => { glow(x, y, 140, 'rgba(255,220,150,.6)', 0.4); ring(x, y, 110, '#ffffff', 0.4); spray(x, y, { kind: 'bit', n: 18, speed: 420, r: 4, colors: SCRAP, g: 900, life: 0.9 }); shake(0.6); }, 620);
}
// The battle totals finish counting: a clash flash between the two sides, a shake, then sparks for a win or smoke for a loss.
function impact(win, big) {
  const t = box(document.querySelector('.clash .totals'));
  if (!t) return;
  const x = t.left + t.width / 2, y = t.top + t.height / 2;
  glow(x, y, 150, 'rgba(255,200,120,.75)', 0.35);
  ring(x, y, 140, '#ffffff', 0.4, 6);
  spray(x, y, { kind: 'spark', n: 26, speed: 520, r: 2.4, g: 300, life: 0.55 });
  shake(big ? 1 : 0.65);
  const s = box(document.querySelector('.clash .stamp'));
  if (!s) return;
  const sx = s.left + s.width / 2, sy = s.top + s.height / 2;
  setTimeout(() => {
    if (win) {
      glow(sx, sy, 110, 'rgba(111,211,111,.5)', 0.6);
      spray(sx, sy, { kind: 'dot', n: big ? 50 : 30, dir: -Math.PI / 2, spread: 2.6, speed: 460, r: 3, g: 520, colors: ['#6fd36f', '#ffe66b', '#ffffff', '#ffc04d'], life: 1.1 });
    } else {
      for (let i = 0; i < many(8); i++) add({ kind: 'smoke', x: sx + (Math.random() - 0.5) * s.width * 0.6, y: sy, vx: (Math.random() - 0.5) * 30, vy: -30 - Math.random() * 40, r: 40 + Math.random() * 30, c: 'rgba(40,34,28,.85)', drag: 0.99, life: 1.2 });
    }
  }, 180);
}
// A Titan steps into the fight: dust kicks up at its feet. A boss lands hard enough to shake the screen.
function land(el, heavy) {
  const b = box(el);
  if (!b) return;
  const x = b.left + b.width / 2, y = b.top + b.height * 0.82;
  spray(x, y, { kind: 'dot', n: heavy ? 22 : 7, dir: -Math.PI / 2, spread: 2.8, speed: heavy ? 300 : 150, r: heavy ? 3 : 2, g: 500, colors: ['#b3a690', '#7d6a58', '#ffc04d'], life: 0.45 });
  if (heavy) { ring(x, y, b.width * 0.9, '#ffb07a', 0.45, 5); shake(0.6); }
}
// Bolt-on: a shower of welding sparks over the Titan being levelled.
function weld(el) {
  const b = box(el);
  if (!b) return;
  for (let i = 0; i < 3; i++) setTimeout(() => {
    const x = b.left + b.width * (0.3 + Math.random() * 0.4), y = b.top + b.height * (0.3 + Math.random() * 0.3);
    glow(x, y, 50, 'rgba(180,220,255,.7)', 0.25);
    spray(x, y, { kind: 'spark', n: 12, dir: Math.PI / 2, spread: 2.6, speed: 320, r: 2, g: 900, colors: ['#ffffff', '#cfe8ff', '#ffc04d'], life: 0.55 });
  }, i * 120);
}
// Coins: a little fountain of coin flecks.
function coins(el) {
  const b = box(el);
  if (!b) return;
  const x = b.left + b.width / 2, y = b.top + b.height / 2;
  spray(x, y, { kind: 'dot', n: 20, dir: -Math.PI / 2, spread: 1.4, speed: 420, r: 3.5, g: 1000, colors: ['#e3e3e3', '#ffffff', '#ffc04d'], life: 0.9 });
}
function levelUp(el) {
  const b = box(el);
  if (!b) return;
  const x = b.left + b.width / 2, y = b.top + b.height / 2;
  glow(x, y, 140, 'rgba(255,192,77,.6)', 0.6); ring(x, y, 120, '#ffc04d', 0.6, 6);
  spray(x, y, { kind: 'dot', n: 36, speed: 380, r: 3, g: 300, colors: ['#ffc04d', '#ff8a3d', '#ffffff'], life: 1 });
  shake(0.4);
}

// ----------------------------------------------------------------------------------------------------- shake
// The page, the top bar and any open sheet shake together. (Not #app: its tab bar is fixed and would jump.)
function shake(power = 1) {
  if (reduced()) return;
  const d = Math.round(7 * power) + 1;
  const frames = [0, -1, 0.85, -0.65, 0.45, -0.25, 0.1, 0].map((k, i) => ({
    transform: `translate3d(${(k * d).toFixed(1)}px, ${((i % 2 ? 0.5 : -0.5) * k * d).toFixed(1)}px, 0)` }));
  ['#screen', '#bar', '#modal .sheet'].forEach(sel => {
    const el = document.querySelector(sel);
    if (el && el.animate) el.animate(frames, { duration: 360, easing: 'ease-out', composite: 'add' });
  });
}

// ------------------------------------------------------------------------------------------------ background
// Two rows of junk-heap outlines (drawn here as SVG, from a fixed seed so they never change), drifting left at
// different speeds, plus embers rising. The rows also move a little with scrolling, the far one less.
function heapSvg(w, h, seed, fill, rim) {
  let s = seed;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  let top = `M0 ${(h * 0.5).toFixed(0)}`, x = 12;
  const bits = [];
  while (x < w) {
    const peak = h * (0.25 + rnd() * 0.55);
    top += ` L${x.toFixed(0)} ${peak.toFixed(0)}`;
    if (rnd() < 0.35) bits.push(`<circle cx="${(x + 8).toFixed(0)}" cy="${(peak + 10).toFixed(0)}" r="${(5 + rnd() * 7).toFixed(0)}" fill="none" stroke="${rim}" stroke-width="2"/>`);
    if (rnd() < 0.25) bits.push(`<path d="M${x.toFixed(0)} ${peak.toFixed(0)} l${(6 + rnd() * 14).toFixed(0)} -${(10 + rnd() * 18).toFixed(0)}" stroke="${rim}" stroke-width="2"/>`);
    x += 14 + rnd() * 30;
  }
  top += ` L${w} ${(h * 0.5).toFixed(0)}`;
  // the outline starts and ends at half height, so the tiles meet without a visible join
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><path d="${top} L${w} ${h} L0 ${h} Z" fill="${fill}"/><path d="${top}" fill="none" stroke="${rim}" stroke-width="1.5"/>${bits.join('')}</svg>`;
  return `url('data:image/svg+xml,${encodeURIComponent(svg)}')`; // single quotes: it goes inside a style="..."
}
// Embers: flecks scattered at random over one tall tile (so no grid shows), which slides up by one tile height.
function emberSvg(w, h, seed, n) {
  let s = seed;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const dots = Array.from({ length: n }, () => `<circle cx="${(rnd() * w).toFixed(0)}" cy="${(rnd() * h).toFixed(0)}" r="${(0.8 + rnd() * 1.4).toFixed(1)}" fill="${rnd() < 0.5 ? '#ffb070' : '#ff8a3d'}" fill-opacity="${(0.35 + rnd() * 0.6).toFixed(2)}"/>`);
  return `url('data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${dots.join('')}</svg>`)}')`;
}
let bgDone = false, scrollTick = false;
function background() {
  if (bgDone || !document.body || !document.body.insertAdjacentHTML) return;
  bgDone = true;
  document.body.classList.add('fx-on');
  document.body.insertAdjacentHTML('afterbegin', `<div id="fxbg" aria-hidden="true">
    <div class="fx-row far"><i style="background-image:${heapSvg(600, 150, 7, '#221c15', '#2c251c')}"></i></div>
    <div class="fx-row near"><i style="background-image:${heapSvg(420, 120, 31, '#17130e', '#3a2f22')}"></i></div>
    <div class="fx-row embers"><i style="background-image:${emberSvg(390, 460, 101, 18)}"></i></div></div>`);
  const bg = document.getElementById('fxbg');
  W().addEventListener('scroll', () => {
    if (scrollTick || reduced()) return;
    scrollTick = true;
    raf(() => { scrollTick = false; bg.style.setProperty('--sy', String(Math.min(W().scrollY || 0, 4000))); });
  }, { passive: true });
}

const safe = fn => (...a) => { try { return fn(...a); } catch (e) { /* an effect never stops the game */ } };
export const FX = {
  salvage: safe(salvage), reveal: safe(reveal), crate: safe(crate), impact: safe(impact), weld: safe(weld),
  coins: safe(coins), levelUp: safe(levelUp), land: safe(land), shake: safe(shake), background: safe(background),
  get live() { return parts.length; },
};
