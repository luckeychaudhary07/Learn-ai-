// =====================================================================================================
// LEARN AI · CLEAN TECH 2.5D  (data-driven story block)
// Built on the Horror Toon 2.5D engine: same layers + perspective camera, so the 2D art moves with real
// parallax. Clean bright palette, a robot mascot ("Byte"), phones, laptops, cards and icons instead of
// night sets. Every video comes from SPEC (script + voice timings) injected by pipeline/build.py.
// Every frame is a pure function of t. All randomness is seeded.
// =====================================================================================================
const SPEC = /*SPEC_JSON*/null;
const VO_URL = /*VO_URL*/null;

const CT = { bg0: '#e8efff', bg1: '#f8f3ff', dot: '#c3d0f3', ink: INK, blue: '#3d6bff', violet: '#8a5cff', mint: '#12bf97', yellow: '#ffc23c', coral: '#ff5f63', sky: '#25b4ff', card: '#ffffff', soft: '#eef2fb', grey: '#7d86ad', cyan: '#5ef0ff' };
const ACC = [CT.blue, CT.violet, CT.mint, CT.coral, '#0f95d6'];  // readable on white (no yellow text)
const BODY_F = (px) => CAP_F(px);
function hexA(hex, a) { const n = parseInt(hex.slice(1), 16); return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`; }
function wrapLines(c, s, font, maxW) { const ws = String(s).split(/\s+/).filter(Boolean), out = []; let cur = ''; for (const w of ws) { const tt = cur ? cur + ' ' + w : w; if (cur && textW(c, tt, font) > maxW) { out.push(cur); cur = w; } else cur = tt; } if (cur) out.push(cur); return out; }
// largest px (<= px0) at which s wraps into <= maxLines lines of maxW
function fitText(c, s, mk, px0, maxW, maxLines, minPx = 18) { let px = px0; while (px > minPx) { const L = wrapLines(c, s, mk(px), maxW); if (L.length <= maxLines && L.every((l) => textW(c, l, mk(px)) <= maxW)) return { px, lines: L }; px -= 2; } return { px: minPx, lines: wrapLines(c, s, mk(minPx), maxW) }; }
const strip = (s) => String(s || '').replace(/\*/g, '');

// ---------------------------------------------------------------- timing
const TIM = SPEC.timing;
const D = TIM.D;
const NL = SPEC.lines.length;
// scene i runs from BND[i] to BND[i+1]; a scene starts a little before its line is spoken
const BND = SPEC.lines.map((_, i) => (i === 0 ? 0 : Math.max(0, TIM.lines[i].s - 0.18))).concat([D]);
const speaking = (t) => { for (const l of TIM.lines) if (t >= l.s && t <= l.e) return 0.55 + 0.45 * Math.abs(Math.sin(t * 17.3) * Math.sin(t * 6.1 + 1)); return 0; };
const at = (i, u) => BND[i] + u * (BND[i + 1] - BND[i]);

// ---------------------------------------------------------------- background layers (parallax)
const BGV = (v) => ({ d: 8, cache: ['bgv' + v, -420, -560, 1140, 1840, (c) => {
  c.fillStyle = lg(c, 0, -560, 0, 1840, [[0, CT.bg0], [1, CT.bg1]]); c.fillRect(-420, -560, 1560, 2400);
  const R = rng('bg' + v); for (let i = 0; i < 6; i++) { const x = -200 + R() * 1100, y = -300 + R() * 1900, r = 240 + R() * 260, col = ACC[(v + i * 2) % ACC.length]; c.fillStyle = rg(c, x, y, 0, r, [[0, hexA(col, 0.17)], [1, hexA(col, 0)]]); c.fillRect(x - r, y - r, 2 * r, 2 * r); }
  c.fillStyle = CT.dot; c.globalAlpha = 0.6; for (let y = -560; y < 1840; y += 46) for (let x = -420; x < 1140; x += 46) { c.beginPath(); c.arc(x, y, 2.2, 0, TAU); c.fill(); } c.globalAlpha = 1;
}] });
function floaters(c, t, seed, acc) {
  const R = rng('fl' + seed);
  for (let i = 0; i < 14; i++) {
    const x = -150 + R() * 1020, y = -100 + R() * 1400, k = R(), col = i % 3 === 0 ? acc : ACC[(i + seed) % ACC.length], sz = 10 + R() * 22, dr = R() * TAU;
    const xx = x + Math.sin(t * 0.5 + dr) * 18, yy = y + Math.cos(t * 0.4 + dr) * 22, rot = t * (0.3 + k * 0.4) + dr;
    c.save(); c.translate(xx, yy); c.rotate(rot); c.globalAlpha = 0.55; c.strokeStyle = col; c.fillStyle = hexA(col, 0.18); c.lineWidth = 5;
    if (k < 0.3) { c.beginPath(); c.arc(0, 0, sz, 0, TAU); c.stroke(); }
    else if (k < 0.55) { c.beginPath(); c.moveTo(-sz, 0); c.lineTo(sz, 0); c.moveTo(0, -sz); c.lineTo(0, sz); c.lineCap = 'round'; c.stroke(); }
    else if (k < 0.8) { rr(c, -sz, -sz, sz * 2, sz * 2, sz * 0.45); c.fill(); c.stroke(); }
    else { c.beginPath(); c.moveTo(0, -sz); c.lineTo(sz * 0.9, sz * 0.7); c.lineTo(-sz * 0.9, sz * 0.7); c.closePath(); c.stroke(); }
    c.restore();
  }
}
const FLOAT = (seed, acc) => ({ d: 3, live: (c, t) => floaters(c, t, seed, acc) });
const FG = (seed) => ({ d: -0.35, live: (c, t) => { const R = rng('fg' + seed); for (let i = 0; i < 4; i++) { const x = R() * 720, y = R() * 1280, r = 40 + R() * 60; c.fillStyle = rg(c, x + Math.sin(t * 0.6 + i) * 30, y, 0, r, [[0, 'rgba(255,255,255,0.55)'], [1, 'rgba(255,255,255,0)']]); c.fillRect(x - r - 40, y - r, 2 * r + 80, 2 * r); } } });

// ---------------------------------------------------------------- UI pieces
function shadowed(c, fn, blur = 34, oy = 14, col = 'rgba(40,60,150,0.20)') { c.save(); c.shadowColor = col; c.shadowBlur = blur; c.shadowOffsetY = oy; fn(); c.restore(); }
function card(c, x, y, w, h, o = {}) {
  shadowed(c, () => { rr(c, x, y, w, h, o.r || 30); c.fillStyle = o.bg || CT.card; c.fill(); });
  if (o.stroke !== false) { rr(c, x, y, w, h, o.r || 30); c.strokeStyle = o.line || hexA(CT.ink, 0.9); c.lineWidth = o.lw || 4; c.stroke(); }
}
// pop/scale an item around its centre; returns false while hidden
function popIn(c, t, t0, cx, cy, d = 0.42, s0 = 1.8) { if (t < t0) return false; const p = pop(t, t0, d, s0); c.translate(cx, cy); c.scale(p, p); c.translate(-cx, -cy); c.globalAlpha *= Math.min(1, (t - t0) / 0.12); return true; }

function icon(c, name, x, y, sz, col) {
  c.save(); c.translate(x, y); const s = sz / 100; c.scale(s, s);
  shadowed(c, () => { rr(c, -50, -50, 100, 100, 28); c.fillStyle = col; c.fill(); }, 20, 8, hexA(col, 0.45));
  rr(c, -50, -50, 100, 100, 28); c.strokeStyle = INK; c.lineWidth = 4; c.stroke();
  c.fillStyle = '#fff'; c.strokeStyle = '#fff'; c.lineWidth = 8; c.lineCap = c.lineJoin = 'round';
  const star = (cx, cy, r) => { c.beginPath(); for (let i = 0; i < 8; i++) { const a = i * PI / 4 - PI / 2, rr2 = i % 2 ? r * 0.32 : r; c.lineTo(cx + Math.cos(a) * rr2, cy + Math.sin(a) * rr2); } c.closePath(); c.fill(); };
  switch (name) {
    case 'chat': c.beginPath(); c.roundRect(-30, -26, 60, 42, 14); c.fill(); c.beginPath(); c.moveTo(-14, 14); c.lineTo(-22, 30); c.lineTo(2, 14); c.fill(); c.fillStyle = col; [-14, 0, 14].forEach((dx) => { c.beginPath(); c.arc(dx, -5, 4.5, 0, TAU); c.fill(); }); break;
    case 'image': c.strokeRect(-30, -24, 60, 48); c.beginPath(); c.moveTo(-26, 20); c.lineTo(-6, -2); c.lineTo(8, 12); c.lineTo(16, 4); c.lineTo(26, 20); c.closePath(); c.fill(); c.beginPath(); c.arc(14, -10, 6, 0, TAU); c.fill(); break;
    case 'video': c.beginPath(); c.roundRect(-32, -24, 64, 48, 12); c.fill(); c.fillStyle = col; c.beginPath(); c.moveTo(-8, -12); c.lineTo(14, 0); c.lineTo(-8, 12); c.closePath(); c.fill(); break;
    case 'code': c.beginPath(); c.moveTo(-14, -18); c.lineTo(-30, 0); c.lineTo(-14, 18); c.moveTo(14, -18); c.lineTo(30, 0); c.lineTo(14, 18); c.moveTo(6, -24); c.lineTo(-6, 24); c.stroke(); break;
    case 'money': c.beginPath(); c.arc(0, 0, 30, 0, TAU); c.fill(); txt(c, '$', 0, 15, { f: TITLE_F(40), c: col, a: 'center' }); break;
    case 'bulb': c.beginPath(); c.arc(0, -8, 22, PI * 0.8, PI * 2.2); c.lineTo(9, 16); c.lineTo(-9, 16); c.closePath(); c.fill(); c.fillRect(-9, 20, 18, 6); c.fillRect(-6, 29, 12, 5); break;
    case 'doc': c.beginPath(); c.moveTo(-22, -30); c.lineTo(10, -30); c.lineTo(22, -18); c.lineTo(22, 30); c.lineTo(-22, 30); c.closePath(); c.fill(); c.strokeStyle = col; c.lineWidth = 5; [-12, 0, 12].forEach((yy) => { c.beginPath(); c.moveTo(-12, yy); c.lineTo(12, yy); c.stroke(); }); break;
    case 'search': c.beginPath(); c.arc(-6, -6, 18, 0, TAU); c.stroke(); c.lineWidth = 10; c.beginPath(); c.moveTo(8, 8); c.lineTo(24, 24); c.stroke(); break;
    case 'clock': c.beginPath(); c.arc(0, 0, 28, 0, TAU); c.stroke(); c.beginPath(); c.moveTo(0, -16); c.lineTo(0, 0); c.lineTo(12, 8); c.stroke(); break;
    case 'check': c.lineWidth = 12; c.beginPath(); c.moveTo(-24, 2); c.lineTo(-6, 20); c.lineTo(26, -16); c.stroke(); break;
    case 'cross': c.lineWidth = 12; c.beginPath(); c.moveTo(-20, -20); c.lineTo(20, 20); c.moveTo(20, -20); c.lineTo(-20, 20); c.stroke(); break;
    case 'mic': c.beginPath(); c.roundRect(-12, -32, 24, 40, 12); c.fill(); c.beginPath(); c.arc(0, 0, 22, 0.15 * PI, 0.85 * PI); c.stroke(); c.beginPath(); c.moveTo(0, 22); c.lineTo(0, 32); c.stroke(); break;
    case 'rocket': c.beginPath(); c.moveTo(0, -34); c.quadraticCurveTo(22, -10, 14, 18); c.lineTo(-14, 18); c.quadraticCurveTo(-22, -10, 0, -34); c.fill(); c.beginPath(); c.moveTo(-14, 6); c.lineTo(-26, 26); c.lineTo(-10, 20); c.moveTo(14, 6); c.lineTo(26, 26); c.lineTo(10, 20); c.fill(); c.fillStyle = col; c.beginPath(); c.arc(0, -8, 7, 0, TAU); c.fill(); break;
    case 'music': c.beginPath(); c.moveTo(-8, 18); c.lineTo(-8, -26); c.lineTo(22, -32); c.lineTo(22, 12); c.stroke(); c.beginPath(); c.arc(-16, 18, 10, 0, TAU); c.arc(14, 12, 10, 0, TAU); c.fill(); break;
    case 'mail': c.strokeRect(-30, -20, 60, 40); c.beginPath(); c.moveTo(-30, -20); c.lineTo(0, 4); c.lineTo(30, -20); c.stroke(); break;
    case 'lock': c.beginPath(); c.roundRect(-24, -4, 48, 36, 8); c.fill(); c.beginPath(); c.arc(0, -10, 15, PI, 0); c.lineTo(15, -4); c.moveTo(-15, -4); c.lineTo(-15, -10); c.stroke(); break;
    case 'brain': c.beginPath(); c.arc(-11, -8, 17, 0, TAU); c.arc(11, -8, 17, 0, TAU); c.fill(); c.beginPath(); c.arc(-12, 10, 15, 0, TAU); c.arc(12, 10, 15, 0, TAU); c.fill(); c.strokeStyle = col; c.lineWidth = 4; c.beginPath(); c.moveTo(0, -24); c.lineTo(0, 24); c.stroke(); break;
    case 'bolt': c.beginPath(); c.moveTo(6, -34); c.lineTo(-20, 4); c.lineTo(-2, 4); c.lineTo(-8, 34); c.lineTo(20, -6); c.lineTo(2, -6); c.closePath(); c.fill(); break;
    default: star(0, 0, 34); star(24, -22, 11);
  }
  c.restore();
}

// ---------------------------------------------------------------- Byte, the robot mascot
// o: {x, y (head centre), s, t, pose: idle|wave|point|cheer|think|present, mood: normal|happy|wow|think, talk 0..1, look:[x,y], acc, shadow}
function robot(c, o) {
  const t = o.t || 0, s = o.s || 1, acc = o.acc || CT.blue, mood = o.mood || 'normal', pose = o.pose || 'idle', bob = Math.sin(t * 2.2 + (o.seed || 0)) * 8;
  c.save(); c.translate(o.x, o.y); c.scale(s, s); c.lineJoin = c.lineCap = 'round';
  if (o.shadow !== false) { c.save(); c.globalAlpha = 0.16; c.fillStyle = INK; c.beginPath(); c.ellipse(0, 262, 84 - bob, 13, 0, 0, TAU); c.fill(); c.restore(); }
  c.translate(0, bob);
  glow(c, 0, 214, 64, hexA(acc, 0.5));
  c.beginPath(); c.moveTo(-22, 196); c.quadraticCurveTo(0, 236 + Math.sin(t * 30) * 5, 22, 196); c.fillStyle = hexA(acc, 0.85); c.fill();
  // arm angles: a1 from hanging-down, + outward; a2 elbow
  const wv = Math.sin(t * 9);
  let A = [[0.35, -0.3], [0.35, -0.3]];
  if (pose === 'wave') A = [[0.35, -0.3], [2.55, -0.5 + wv * 0.45]];
  if (pose === 'point') A = [[0.3, -0.25], [1.75, 0.05]];
  if (pose === 'cheer') A = [[2.6 + wv * 0.08, -0.35], [2.6 - wv * 0.08, -0.35]];
  if (pose === 'think') A = [[0.3, -0.25], [0.55, -2.55]];
  if (pose === 'present') A = [[1.15, 0.35], [1.15, 0.35]];
  if (pose === 'shrug') A = [[1.3, -1.6], [1.3, -1.6]];
  const arm = (side, a1, a2) => { const sx = side * 60, sy = 112, l1 = 56, l2 = 50; const ex = sx + Math.sin(a1) * l1 * side, ey = sy + Math.cos(a1) * l1, hx = ex + Math.sin(a1 + a2) * l2 * side, hy = ey + Math.cos(a1 + a2) * l2;
    c.beginPath(); c.moveTo(sx, sy); c.lineTo(ex, ey); c.lineTo(hx, hy); stroke2(c, '#ffffff', 15); c.beginPath(); c.arc(hx, hy, 17, 0, TAU); inked(c, '#ffffff', 4.5); };
  // body
  c.beginPath(); c.roundRect(-20, 60, 40, 28, 8); inked(c, CT.soft, 4.5);
  c.beginPath(); c.roundRect(-66, 82, 132, 118, 44); inked(c, '#ffffff', 5);
  c.beginPath(); c.roundRect(-40, 108, 80, 54, 18); inked(c, acc, 4);
  glow(c, 0, 135, 30 + 6 * Math.sin(t * 4), 'rgba(255,255,255,0.7)');
  c.beginPath(); c.arc(0, 135, 9, 0, TAU); c.fillStyle = '#fff'; c.fill();
  arm(-1, A[0][0], A[0][1]); arm(1, A[1][0], A[1][1]);
  // head
  c.beginPath(); c.moveTo(0, -76); c.lineTo(0, -108); c.strokeStyle = INK; c.lineWidth = 5; c.stroke();
  glow(c, 0, -118, 34 + 8 * Math.sin(t * 5), hexA(acc, 0.6)); c.beginPath(); c.arc(0, -118, 13, 0, TAU); inked(c, acc, 4);
  [-1, 1].forEach((sd) => { c.beginPath(); c.roundRect(sd > 0 ? 82 : -102, -26, 20, 50, 9); inked(c, acc, 4); });
  c.beginPath(); c.roundRect(-88, -78, 176, 146, 50); inked(c, '#ffffff', 5);
  c.beginPath(); c.roundRect(-70, -60, 140, 108, 36); c.fillStyle = INK; c.fill();
  c.beginPath(); c.roundRect(-58, -52, 60, 14, 7); c.fillStyle = 'rgba(255,255,255,0.10)'; c.fill();
  const [lx, ly] = o.look || [0, 0], blink = ((t + (o.seed || 0)) % 3.3) < 0.11;
  c.fillStyle = CT.cyan; c.strokeStyle = CT.cyan; c.lineWidth = 7;
  [-30, 30].forEach((ex) => { const x = ex + lx * 6, y = -14 + ly * 6;
    if (mood === 'happy') { c.beginPath(); c.arc(x, y + 8, 13, PI * 1.15, PI * 1.85); c.stroke(); }
    else if (mood === 'wow') { c.beginPath(); c.arc(x, y, blink ? 3 : 17, 0, TAU); c.fill(); if (!blink) { c.fillStyle = INK; c.beginPath(); c.arc(x + 4, y - 4, 5, 0, TAU); c.fill(); c.fillStyle = CT.cyan; } }
    else if (mood === 'think') { c.beginPath(); c.roundRect(x - 12, y - 6, 24, blink ? 4 : 18, 8); c.fill(); }
    else { c.beginPath(); c.roundRect(x - 11, y - (blink ? 2 : 17), 22, blink ? 4 : 34, 11); c.fill(); }
  });
  const m = o.talk || 0;
  if (m > 0.05) { c.beginPath(); c.roundRect(-15, 20, 30, 6 + m * 14, 7); c.fill(); }
  else if (mood === 'wow') { c.beginPath(); c.ellipse(0, 28, 9, 11, 0, 0, TAU); c.fill(); }
  else { c.lineWidth = 5; c.beginPath(); c.arc(0, 18, 12, 0.15 * PI, 0.85 * PI); c.stroke(); }
  c.fillStyle = 'rgba(255,122,168,0.55)'; [-50, 50].forEach((cx) => { c.beginPath(); c.ellipse(cx, 18, 9, 5, 0, 0, TAU); c.fill(); });
  c.restore();
}

// speech bubble whose tail points to (tx, ty); text auto-fits
function bubble(c, cx, y, w, text, tx, ty, t, t0, o = {}) {
  if (t < t0) return; const f = (px) => BODY_F(px), fit = fitText(c, String(text), f, o.px || 40, w - 60, o.lines || 3), lh = fit.px * 1.22, h = fit.lines.length * lh + 44, x = cx - w / 2;
  c.save(); popIn(c, t, t0, tx, ty, 0.45, 1.6);
  shadowed(c, () => { c.beginPath(); c.roundRect(x, y, w, h, 32); c.fillStyle = '#fff'; c.fill(); });
  c.beginPath(); c.roundRect(x, y, w, h, 32); c.strokeStyle = INK; c.lineWidth = 4.5; c.stroke();
  const bx = clamp(tx, x + 60, x + w - 60); c.beginPath(); c.moveTo(bx - 22, y + h - 2); c.lineTo(tx, ty); c.lineTo(bx + 18, y + h - 2); c.fillStyle = '#fff'; c.fill(); c.beginPath(); c.moveTo(bx - 22, y + h); c.lineTo(tx, ty); c.lineTo(bx + 18, y + h); c.stroke();
  fit.lines.forEach((ln, i) => richLine(c, ln, cx, y + 22 + lh * (i + 0.78), f(fit.px), o.acc || CT.blue));
  c.restore(); return h;
}
// a line where *words* are coloured; centred at cx
function richLine(c, ln, cx, y, font, accCol, base = INK, align = 'center') {
  const parts = ln.split(' '), sp = textW(c, ' ', font), ws = parts.map((p) => textW(c, p.replace(/\*/g, ''), font)), tot = ws.reduce((a, b) => a + b, 0) + sp * (parts.length - 1);
  let x = align === 'center' ? cx - tot / 2 : cx;
  parts.forEach((p, i) => { txt(c, p.replace(/\*/g, ''), x, y, { f: font, c: /\*/.test(p) ? accCol : base }); x += ws[i] + sp; });
}
// keep *emphasis* marks while wrapping
function fitRich(c, s, mk, px0, maxW, maxLines, minPx = 18) { const r = fitText(c, s, (px) => mk(px), px0, maxW, maxLines, minPx); return r; }

function phone(c, cx, cy, w, h, acc) {
  const x = cx - w / 2, y = cy - h / 2;
  shadowed(c, () => { c.beginPath(); c.roundRect(x, y, w, h, 52); c.fillStyle = INK; c.fill(); }, 50, 24, 'rgba(30,40,110,0.35)');
  c.beginPath(); c.roundRect(x + 14, y + 14, w - 28, h - 28, 40); c.fillStyle = '#f6f8ff'; c.fill();
  c.beginPath(); c.roundRect(cx - 52, y + 26, 104, 26, 13); c.fillStyle = INK; c.fill();
  c.beginPath(); c.roundRect(x + 14, y + 66, w - 28, 64, 0); c.fillStyle = '#ffffff'; c.fill(); c.fillStyle = 'rgba(28,33,72,0.08)'; c.fillRect(x + 14, y + 129, w - 28, 2);
  c.beginPath(); c.arc(x + 58, y + 98, 18, 0, TAU); c.fillStyle = acc; c.fill(); icon(c, 'spark', x + 58, y + 98, 30, acc);
  txt(c, 'AI Assistant', x + 88, y + 106, { f: BODY_F(24), c: INK });
  return { x: x + 30, y: y + 150, w: w - 60, h: h - 190 };
}
function msg(c, scr, y, text, side, t, t0, acc) {
  if (t < t0) return 0; const f = BODY_F(25), maxW = scr.w * 0.8, lines = wrapLines(c, strip(text), f, maxW - 36), lh = 31, w = Math.min(maxW, Math.max(...lines.map((l) => textW(c, l, f))) + 36), h = lines.length * lh + 26;
  const x = side === 'user' ? scr.x + scr.w - w : scr.x;
  c.save(); popIn(c, t, t0, side === 'user' ? x + w : x, y + h, 0.4, 1.5);
  c.beginPath(); c.roundRect(x, y, w, h, 22); c.fillStyle = side === 'user' ? acc : '#ffffff'; c.fill(); if (side !== 'user') { c.strokeStyle = 'rgba(28,33,72,0.14)'; c.lineWidth = 2; c.stroke(); }
  lines.forEach((l, i) => txt(c, l, x + 18, y + 13 + lh * (i + 0.8), { f, c: side === 'user' ? '#fff' : INK }));
  c.restore(); return h;
}
function typingDots(c, x, y, t, t0, t1) { if (t < t0 || t > t1) return; c.save(); c.beginPath(); c.roundRect(x, y, 96, 46, 22); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = 'rgba(28,33,72,0.14)'; c.lineWidth = 2; c.stroke(); for (let i = 0; i < 3; i++) { const b = Math.max(0, Math.sin(t * 9 - i * 0.9)); c.beginPath(); c.arc(x + 26 + i * 22, y + 23 - b * 6, 6, 0, TAU); c.fillStyle = hexA(INK, 0.35 + b * 0.5); c.fill(); } c.restore(); }

function laptop(c, cx, cy, w, acc) {
  const h = w * 0.62, x = cx - w / 2, y = cy - h / 2;
  shadowed(c, () => { c.beginPath(); c.roundRect(x, y, w, h, 26); c.fillStyle = INK; c.fill(); }, 44, 22, 'rgba(30,40,110,0.3)');
  c.beginPath(); c.moveTo(x - 46, y + h + 4); c.lineTo(x + w + 46, y + h + 4); c.lineTo(x + w + 20, y + h + 34); c.lineTo(x - 20, y + h + 34); c.closePath(); inked(c, '#dfe5f7', 4);
  c.beginPath(); c.roundRect(cx - 60, y + h + 6, 120, 10, 5); c.fillStyle = '#b9c3e3'; c.fill();
  const sx = x + 18, sy = y + 18, sw = w - 36, sh = h - 36;
  c.beginPath(); c.roundRect(sx, sy, sw, sh, 12); c.fillStyle = '#ffffff'; c.fill();
  c.beginPath(); c.roundRect(sx, sy, sw, 40, [12, 12, 0, 0]); c.fillStyle = '#eef2fb'; c.fill();
  ['#ff5f57', '#febc2e', '#28c840'].forEach((col, i) => { c.beginPath(); c.arc(sx + 22 + i * 22, sy + 20, 7, 0, TAU); c.fillStyle = col; c.fill(); });
  return { x: sx + 22, y: sy + 62, w: sw - 44, h: sh - 84 };
}
function tagChip(c, label, x, y, col, t, t0, a = 'center') { if (t < t0) return; c.save(); popIn(c, t, t0, x, y + 22, 0.4, 1.6); chip(c, label, x, y, { f: MONO(22), bg: col, fg: '#fff', a, ls: 2, shadow: hexA(col, 0.45), sb: 18 }); c.restore(); }

// ---------------------------------------------------------------- scenes
// each scene: (c, t, lt, L, ln, i, acc) and a sound plan (k, i, ln, acc)
const cams = [[[0, 0, 0, 0], [1, 0, -20, 0.07]], [[0, 40, 0, 0.02], [1, -40, 0, 0.06]], [[0, 0, 30, 0.08], [1, 0, -10, 0.02]], [[0, -40, 10, 0], [1, 30, -10, 0.06]]];
function camFor(i, lt, L, extra) { const K = (extra || cams[i % cams.length]).map(([u, x, y, z]) => [u * L, x, y, z]); return camAt(K, lt); }
function layersFor(i, acc, live, mid) { return [BGV(i % 3), FLOAT(i, acc)].concat(mid ? [mid] : []).concat([{ d: 0.6, live }, FG(i)]); }

const SC = {
  hook: {
    draw(c, t, lt, L, ln, i, acc) {
      const T = (u) => at(i, u), big = strip(ln.big || 'AI HACK'), sub = ln.sub || '';
      view(c, camFor(i, lt, L, [[0, 0, -30, 0.05], [1, 0, 10, 0.0]]), layersFor(i, acc, (c, t) => {
        const ic = ln.icons || ['chat', 'image', 'video', 'code', 'bolt', 'brain'];
        ic.forEach((nm, k) => { const a = -PI * 0.95 + (k / (ic.length - 1)) * PI * 0.9 + 0.08, R = 270, x = 360 + Math.cos(a) * R * 1.05, y = 590 + Math.sin(a) * R * 0.62 + 50 + Math.sin(t * 1.6 + k) * 10; c.save(); if (popIn(c, t, i === 0 ? 0.15 + k * 0.08 : T(0.2 + k * 0.06), x, y, 0.45, 2)) icon(c, nm, x, y, 86, ACC[(k + i) % ACC.length]); c.restore(); });
        robot(c, { x: 360, y: 560, s: 0.95, t, pose: 'point', mood: 'wow', talk: speaking(t), acc, look: [0.6, -0.3] });
      }), t);
      const f = (px) => TITLE_F(px), fit = fitText(c, big, f, 104, 620, 2, 50);
      fit.lines.forEach((l, k) => slam(c, l, 360, 210 + k * fit.px * 1.08, f(fit.px), k === fit.lines.length - 1 ? acc : INK, i === 0 ? -0.4 + k * 0.1 : T(0.06) + k * 0.12, t, { a: 'center', st: '#fff', sw: 14, dur: 0.3 }));
      if (sub) { const fs = fitText(c, strip(sub), BODY_F, 40, 600, 2, 26), y0 = 210 + fit.lines.length * fit.px * 1.08 + 10; c.save(); if (popIn(c, t, T(0.42), 360, y0, 0.4, 1.3)) fs.lines.forEach((l, k) => richLine(c, l, 360, y0 + k * fs.px * 1.2, BODY_F(fs.px), acc)); c.restore(); }
    },
    sound(k, i, ln, acc) { k.play('slam', i === 0 ? 0.03 : at(i, 0.06), { gain: 0.8 }); (ln.icons || [1, 2, 3, 4, 5, 6]).forEach((_, j) => k.play('pop', i === 0 ? 0.15 + j * 0.08 : at(i, 0.2 + j * 0.06), { f: 600 + j * 90, gain: 0.5, soft: true })); k.play('whoosh', at(i, 0.4), { gain: 0.3, soft: true }); },
  },
  robot: {
    draw(c, t, lt, L, ln, i, acc) {
      const T = (u) => at(i, u);
      view(c, camFor(i, lt, L), layersFor(i, acc, (c, t) => {
        robot(c, { x: 360, y: 610, s: 1.0, t, pose: ln.pose || 'wave', mood: ln.mood || 'happy', talk: speaking(t), acc });
      }, { d: 1.6, live: (c, t) => { c.save(); glow(c, 360, 640, 330, hexA(acc, 0.22)); c.strokeStyle = hexA(acc, 0.25); c.lineWidth = 4; for (let k = 0; k < 3; k++) { const r = 200 + k * 70 + ((t * 30) % 70); c.globalAlpha = 1 - (r - 200) / 210; c.beginPath(); c.arc(360, 650, r, 0, TAU); c.stroke(); } c.restore(); c.save(); const ic = ln.icon || 'spark'; [[150, 420], [570, 460], [600, 800], [120, 760]].forEach(([x, y], k) => { c.save(); c.globalAlpha = 0.9; icon(c, k % 2 ? 'spark' : ic, x, y + Math.sin(t * 1.4 + k) * 12, 70, ACC[(k + i + 1) % ACC.length]); c.restore(); }); c.restore(); } }), t);
      if (ln.say) bubble(c, 360, 170, 600, ln.say, 360, 520, t, T(0.08), { acc });
    },
    sound(k, i, ln) { if (ln.say) k.play('pop', at(i, 0.08), { f: 700, gain: 0.6 }); },
  },
  chat: {
    draw(c, t, lt, L, ln, i, acc) {
      const T = (u) => at(i, u);
      view(c, camFor(i, lt, L, [[0, 0, 20, 0.0], [1, 0, -30, 0.08]]), layersFor(i, acc, (c, t) => {
        const scr = phone(c, 380, 550, 430, 680, acc); let y = scr.y;
        c.save(); c.beginPath(); c.rect(scr.x - 10, scr.y - 6, scr.w + 20, scr.h + 10); c.clip();
        y += msg(c, scr, y, ln.user || 'Hi', 'user', t, T(0.08), acc) + 18;
        typingDots(c, scr.x, y, t, T(0.28), T(0.46));
        if (ln.ai) msg(c, scr, y, ln.ai, 'ai', t, T(0.46), acc);
        c.restore();
        robot(c, { x: 108, y: 790, s: 0.5, t, pose: 'point', mood: 'happy', talk: speaking(t) * 0.8, acc, shadow: false });
      }), t);
      tagChip(c, ln.label || 'TRY THIS', 360, 150, acc, t, T(0.02));
    },
    sound(k, i, ln) { k.play('send', at(i, 0.08), { gain: 0.6 }); k.play('ping', at(i, 0.46), { gain: 0.5 }); },
  },
  prompt: {
    draw(c, t, lt, L, ln, i, acc) {
      const T = (u) => at(i, u), lines = (ln.lines || [ln.prompt || '']).map(strip);
      view(c, camFor(i, lt, L, [[0, 0, 0, 0.0], [1, 0, -20, 0.09]]), layersFor(i, acc, (c, t) => {
        const scr = laptop(c, 360, 520, 640, acc); const full = lines.join('\n'), shown = typed(full, t, T(0.08), T(0.68)), f = MONO(25, 500);
        let yy = scr.y; txt(c, '> PROMPT', scr.x, yy, { f: MONO(20), c: acc }); yy += 40;
        const outLines = []; shown.split('\n').forEach((pl) => wrapLines(c, pl, f, scr.w).forEach((wl) => outLines.push(wl)));
        outLines.slice(0, 7).forEach((l, k) => txt(c, l, scr.x, yy + k * 36, { f, c: INK }));
        if (t > T(0.08) && t < T(0.72) && Math.floor(t * 3) % 2 === 0) { const last = outLines[Math.min(outLines.length, 7) - 1] || ''; c.fillStyle = acc; c.fillRect(scr.x + textW(c, last, f) + 4, yy + (Math.min(outLines.length, 7) - 1) * 36 - 24, 13, 30); }
        const bp = t >= T(0.78) ? pop(t, T(0.78), 0.4, 2) : 0; c.save(); c.translate(scr.x + scr.w - 70, scr.y + scr.h - 10); c.scale(0.9 + 0.1 * bp, 0.9 + 0.1 * bp); chip(c, 'SEND  →', 0, -24, { f: BODY_F(24), bg: t >= T(0.78) ? acc : '#c9d2ee', fg: '#fff', a: 'center' }); c.restore();
        if (t >= T(0.8)) { c.save(); c.globalAlpha = 1 - span(t, T(0.8), T(0.8) + 0.6); glow(c, scr.x + scr.w - 70, scr.y + scr.h - 10, 120, hexA(acc, 0.6)); c.restore(); }
      }), t);
      tagChip(c, ln.label || 'COPY THIS PROMPT', 360, 150, acc, t, T(0.02));
    },
    sound(k, i) { k.play('keys', at(i, 0.08), { dur: at(i, 0.68) - at(i, 0.08), gain: 0.35 }); k.play('click', at(i, 0.78), { gain: 0.6 }); k.play('sparkle', at(i, 0.8), { gain: 0.6 }); },
  },
  steps: {
    draw(c, t, lt, L, ln, i, acc) {
      const T = (u) => at(i, u), items = ln.items || [], n = Math.max(1, items.length), ch = n > 3 ? 112 : 138, gap = 22, top = 250;
      view(c, camFor(i, lt, L, [[0, 0, -20, 0.0], [1, 0, 30, 0.05]]), layersFor(i, acc, (c, t) => {
        items.forEach((it, k) => { const t0 = T(0.08 + 0.78 * k / n), y = top + k * (ch + gap), active = t >= t0 && (k === n - 1 || t < T(0.08 + 0.78 * (k + 1) / n));
          if (t < t0) return; const u = ez.outExpo(span(t, t0, t0 + 0.5)); c.save(); c.translate(lerp(520, 0, u), 0); c.globalAlpha = u;
          card(c, 60, y, 600, ch, { r: 28, line: active ? acc : hexA(INK, 0.9), lw: active ? 6 : 4 });
          c.beginPath(); c.arc(120, y + ch / 2, 34, 0, TAU); inked(c, ACC[(k + i) % ACC.length], 4); txt(c, String(k + 1), 120, y + ch / 2 + 14, { f: TITLE_F(38), c: '#fff', a: 'center' });
          const fit = fitText(c, strip(it), BODY_F, 34, 470, 2, 22); fit.lines.forEach((l, j) => txt(c, l, 178, y + ch / 2 + (j - (fit.lines.length - 1) / 2) * fit.px * 1.18 + fit.px * 0.36, { f: BODY_F(fit.px), c: INK }));
          c.restore(); });
      }), t);
      tagChip(c, ln.title || 'STEP BY STEP', 360, 160, acc, t, T(0.01));
    },
    sound(k, i, ln) { const n = Math.max(1, (ln.items || []).length); for (let j = 0; j < n; j++) { k.play('whoosh', at(i, 0.08 + 0.78 * j / n) - 0.05, { dur: 0.25, gain: 0.25, soft: true }); SND.bloop(k, at(i, 0.08 + 0.78 * j / n) + 0.12, 0, 0.8, 480 + j * 120); } },
  },
  compare: {
    draw(c, t, lt, L, ln, i, acc) {
      const T = (u) => at(i, u);
      view(c, camFor(i, lt, L), layersFor(i, acc, (c, t) => {
        const box = (y, label, body, col, ic, t0, dim) => { if (t < t0) return; c.save(); popIn(c, t, t0, 360, y + 130, 0.45, 1.4); c.globalAlpha *= dim ? 0.45 : 1;
          card(c, 70, y, 580, 260, { line: col, lw: 6 }); icon(c, ic, 130, y + 60, 64, col); txt(c, label, 180, y + 72, { f: MONO(24), c: col, ls: 1 });
          const fit = fitText(c, strip(body), BODY_F, 34, 520, 4, 22); fit.lines.forEach((l, j) => txt(c, l, 100, y + 136 + j * fit.px * 1.2, { f: BODY_F(fit.px), c: INK }));
          c.restore(); };
        box(220, ln.badLabel || 'DON\'T', ln.bad || '', CT.coral, 'cross', T(0.06), t > T(0.5) + 0.3);
        box(530, ln.goodLabel || 'DO THIS', ln.good || '', CT.mint, 'check', T(0.5), false);
      }), t);
    },
    sound(k, i) { k.play('strike', at(i, 0.06), { gain: 0.45 }); k.play('ping', at(i, 0.5), { gain: 0.55 }); k.play('shimmer', at(i, 0.52), { gain: 0.35 }); },
  },
  stat: {
    draw(c, t, lt, L, ln, i, acc) {
      const T = (u) => at(i, u), num = +ln.num || 10, v = count(0, num, t, T(0.08), T(0.6)), shown = (num % 1 ? v.toFixed(1) : Math.round(v)) + (ln.suffix || ''), pre = ln.prefix || '';
      view(c, camFor(i, lt, L, [[0, 0, 0, 0], [1, 0, 0, 0.1]]), layersFor(i, acc, (c, t) => {
        const u = ez.out3(span(t, T(0.08), T(0.6)));
        c.beginPath(); c.arc(360, 500, 220, 0, TAU); c.strokeStyle = hexA(acc, 0.16); c.lineWidth = 34; c.stroke();
        c.beginPath(); c.arc(360, 500, 220, -PI / 2, -PI / 2 + TAU * u); c.strokeStyle = acc; c.lineCap = 'round'; c.stroke();
        shadowed(c, () => { c.beginPath(); c.arc(360, 500, 180, 0, TAU); c.fillStyle = '#fff'; c.fill(); });
        const f = (px) => TITLE_F(px), fit = fitText(c, pre + shown, f, 120, 300, 1, 40); txt(c, pre + shown, 360, 500 + fit.px * 0.36, { f: f(fit.px), c: INK, a: 'center' });
        if (t >= T(0.6)) { c.save(); c.globalAlpha = 1 - span(t, T(0.6), T(0.6) + 0.7); glow(c, 360, 500, 300, hexA(acc, 0.55)); c.restore(); }
        const lf = fitText(c, strip(ln.label || ''), BODY_F, 44, 600, 2, 24); c.save(); if (popIn(c, t, T(0.3), 360, 800, 0.4, 1.4)) lf.lines.forEach((l, j) => txt(c, l, 360, 790 + j * lf.px * 1.2, { f: BODY_F(lf.px), c: INK, a: 'center' })); c.restore();
      }), t);
    },
    sound(k, i) { for (let x = at(i, 0.08); x < at(i, 0.6); x += 0.07) k.play('tick', x, { f: 3400, gain: 0.25, soft: true }); k.play('ping', at(i, 0.6), { gain: 0.6 }); },
  },
  tools: {
    draw(c, t, lt, L, ln, i, acc) {
      const T = (u) => at(i, u), items = (ln.items || []).slice(0, 6), n = Math.max(1, items.length), cols = 2, tw = 280, th = 170;
      view(c, camFor(i, lt, L), layersFor(i, acc, (c, t) => {
        items.forEach((it, k) => { const r = Math.floor(k / cols), col = k % cols, x = 60 + col * (tw + 40), y = 230 + r * (th + 34), t0 = T(0.08 + 0.7 * k / n), cl = ACC[(k + i) % ACC.length];
          c.save(); if (!popIn(c, t, t0, x + tw / 2, y + th / 2, 0.45, 1.8)) { c.restore(); return; }
          c.translate(0, Math.sin(t * 1.5 + k) * 5); card(c, x, y, tw, th, { r: 30 }); icon(c, it.icon || 'spark', x + tw / 2, y + 58, 74, it.color || cl);
          const fit = fitText(c, strip(it.name || it), BODY_F, 30, tw - 30, 1, 18); txt(c, fit.lines[0], x + tw / 2, y + th - 26, { f: BODY_F(fit.px), c: INK, a: 'center' }); c.restore(); });
      }), t);
      tagChip(c, ln.title || 'TOP AI TOOLS', 360, 155, acc, t, T(0.01));
    },
    sound(k, i, ln) { const n = Math.max(1, (ln.items || []).length); for (let j = 0; j < n; j++) k.play('pop', at(i, 0.08 + 0.7 * j / n), { f: 520 + j * 80, gain: 0.55 }); },
  },
  person: {
    draw(c, t, lt, L, ln, i, acc) {
      const T = (u) => at(i, u), mood = ln.mood || 'confused';
      view(c, camFor(i, lt, L), layersFor(i, acc, (c, t) => {
        const eyes = mood === 'wow' ? 'wide' : mood === 'happy' ? 'normal' : 'tired', mouth = mood === 'wow' ? 'o' : mood === 'happy' ? 'smile' : 'line';
        c.beginPath(); c.roundRect(150, 880, 420, 26, 13); c.fillStyle = hexA(INK, 0.08); c.fill();
        toon(c, { x: 300, y: 890, s: 1.55, f: 1, pose: mood === 'happy' ? 'point' : 'idle', t, eyes, mouth, look: [0.5, -0.2], jacket: acc, pants: INK, hair: '#2a1a14', hairStyle: 'spiky', sleeves: 'long', blink: true });
        robot(c, { x: 560, y: 560, s: 0.6, t, pose: 'wave', mood: 'happy', talk: speaking(t), acc, shadow: false });
      }), t);
      if (ln.say) bubble(c, 340, 160, 560, ln.say, 300, 400, t, T(0.1), { acc, px: 38 });
    },
    sound(k, i, ln) { if (ln.say) k.play('pop', at(i, 0.1), { f: 640, gain: 0.55 }); },
  },
  cta: {
    draw(c, t, lt, L, ln, i, acc) {
      const T = (u) => at(i, u);
      view(c, camFor(i, lt, L, [[0, 0, 20, 0.05], [1, 0, 0, 0.0]]), layersFor(i, acc, (c, t) => {
        robot(c, { x: 360, y: 545, s: 0.95, t, pose: 'wave', mood: 'happy', talk: speaking(t), acc });
      }), t);
      const f = (px) => TITLE_F(px), l1 = strip(ln.l1 || 'FOLLOW'), l2 = strip(ln.l2 || 'LEARN AI'), p1 = fitText(c, l1, f, 64, 620, 1, 30).px, p2 = fitText(c, l2, f, 92, 620, 1, 40).px;
      slam(c, l1, 360, 210, f(p1), INK, T(0.04), t, { a: 'center', st: '#fff', sw: 12, dur: 0.28 });
      slam(c, l2, 360, 210 + p2 * 1.05, f(p2), acc, T(0.12), t, { a: 'center', st: '#fff', sw: 14, dur: 0.3 });
      if (t >= T(0.35)) { const p = pop(t, T(0.35), 0.45, 2), pressed = t >= T(0.62) && t < T(0.62) + 0.18; c.save(); c.translate(360, 835); c.scale(p * (pressed ? 0.92 : 1), p * (pressed ? 0.92 : 1));
        const sub = t >= T(0.62); shadowed(c, () => { c.beginPath(); c.roundRect(-180, -40, 360, 80, 40); c.fillStyle = sub ? '#c9d2ee' : '#ff2d2d'; c.fill(); });
        txt(c, sub ? 'SUBSCRIBED ✓' : 'SUBSCRIBE', 0, 13, { f: BODY_F(36), c: sub ? INK : '#fff', a: 'center' }); c.restore();
        if (t >= T(0.62)) { const u = span(t, T(0.62), T(0.62) + 0.5); c.save(); c.globalAlpha = 1 - u; c.strokeStyle = acc; c.lineWidth = 6; for (let k = 0; k < 10; k++) { const a = k * TAU / 10, r0 = 200 + u * 40, r1 = 200 + u * 120; c.beginPath(); c.moveTo(360 + Math.cos(a) * r0, 835 + Math.sin(a) * r0 * 0.4); c.lineTo(360 + Math.cos(a) * r1, 835 + Math.sin(a) * r1 * 0.4); c.stroke(); } c.restore(); }
      }
    },
    sound(k, i) { k.play('slam', at(i, 0.04), { gain: 0.6 }); k.play('slam', at(i, 0.12), { gain: 0.7 }); k.play('pop', at(i, 0.35), { f: 900, gain: 0.6 }); k.play('click', at(i, 0.62), { gain: 0.7 }); k.play('shimmer', at(i, 0.64), { gain: 0.45 }); },
  },
};

// ---------------------------------------------------------------- captions (word by word, small, safe zone)
const CAP = { y: 945, px: 44, maxW: 560 };
function captionsCT(c, t) {
  const chs = TIM.chunks; let cur = null; for (const ch of chs) if (t >= ch.s - 0.04 && t <= ch.e + 0.12) cur = ch; if (!cur) return;
  const words = cur.text.split(' ').map((w) => ({ s: w.replace(/\*/g, ''), em: /\*/.test(w) })), f = CAP_F(CAP.px), sp = textW(c, ' ', f), ws = words.map((w) => textW(c, w.s, f));
  let lines = [words.map((_, i) => i)]; const full = ws.reduce((a, b) => a + b, 0) + sp * (words.length - 1);
  if (full > CAP.maxW) { let acc = 0, k = 0; while (k < words.length - 1 && acc + ws[k] < full / 2) { acc += ws[k] + sp; k++; } k = Math.max(1, k); lines = [words.slice(0, k).map((_, i) => i), words.slice(k).map((_, i) => i + k)]; }
  const wt = words.map((w) => w.s.length + 2), tot = wt.reduce((a, b) => a + b, 0); let accw = 0; const wstart = wt.map((v) => { const r = cur.s + (accw / tot) * (cur.e - cur.s); accw += v; return r; });
  const al = Math.min(1, span(t, cur.s - 0.04, cur.s + 0.08)), up = (1 - ez.out3(span(t, cur.s - 0.04, cur.s + 0.2))) * 14;
  lines.forEach((ln, li) => { const lw = ln.reduce((s, i) => s + ws[i], 0) + sp * (ln.length - 1); let x = 360 - lw / 2; const y = CAP.y + (li - (lines.length - 1)) * CAP.px * 1.22 + up;
    ln.forEach((i) => { const w = words[i], on = t >= wstart[i], active = on && (i === words.length - 1 || t < wstart[i + 1]);
      c.save(); c.globalAlpha = al;
      if (active) { const pp = 1 + 0.08 * pulse(t, wstart[i], 0.2); c.translate(x + ws[i] / 2, y - CAP.px * 0.34); c.scale(pp, pp); c.translate(-(x + ws[i] / 2), -(y - CAP.px * 0.34)); c.beginPath(); c.roundRect(x - 7, y - CAP.px * 0.95, ws[i] + 14, CAP.px * 1.24, 12); c.fillStyle = CT.yellow; c.fill(); c.strokeStyle = INK; c.lineWidth = 3.5; c.stroke(); }
      txt(c, w.s, x, y, { f, c: w.em ? (active ? INK : CT.coral) : INK, st: active ? null : '#ffffff', sw: 10 });
      c.restore(); x += ws[i] + sp; }); });
}
function brand(c, t) {
  const a = 0.95; c.save(); c.globalAlpha = a; const w = textW(c, 'LEARN AI', MONO(20)) + 64; c.beginPath(); c.roundRect(360 - w / 2, 52, w, 42, 21); c.fillStyle = 'rgba(255,255,255,0.85)'; c.fill(); c.strokeStyle = hexA(INK, 0.15); c.lineWidth = 2; c.stroke();
  c.beginPath(); c.arc(360 - w / 2 + 24, 73, 9, 0, TAU); c.fillStyle = CT.blue; c.fill(); glow(c, 360 - w / 2 + 24, 73, 18 + 4 * Math.sin(t * 4), 'rgba(61,107,255,0.5)');
  txt(c, 'LEARN AI', 360 - w / 2 + 42, 81, { f: MONO(20), c: INK, ls: 2 }); c.restore();
}

// ---------------------------------------------------------------- assemble
const CUT_TYPES = ['whip', 'zoom', 'push', 'flash', 'whip', 'up'];
const SCENES = SPEC.lines.map((ln, i) => { const sc = SC[ln.scene] || SC.robot, acc = ACC[(i + (SPEC.seed || 0)) % ACC.length]; return (c, t) => sc.draw(c, t, t - BND[i], BND[i + 1] - BND[i], ln, i, acc); });
const CUTS = SPEC.lines.slice(1).map((ln, j) => { const ty = ln.cut || CUT_TYPES[j % CUT_TYPES.length]; return { t: BND[j + 1], d: ty === 'flash' ? 0.2 : 0.32, type: ty, dir: j % 2 ? -1 : 1, x: 360, y: 600, color: '#ffffff' }; });

function explainer(ctx, t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.globalCompositeOperation = 'source-over';
  composite(ctx, t, SCENES, CUTS, (c) => { c.fillStyle = CT.bg0; c.fillRect(0, 0, W, H); });
  ctx.setTransform(1, 0, 0, 1, 0, 0); vignette(ctx, 0.12, 0.45, 0.95); grain(ctx, t, 0.025, 'soft-light');
  brand(ctx, t); captionsCT(ctx, t);
  const fb = span(t, D - 0.3, D); if (fb > 0) { ctx.fillStyle = '#fff'; ctx.globalAlpha = fb * 0.6; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
}

// ---------------------------------------------------------------- sound: clean, light, under the voice
function scoreSound(k) {
  k = gainKit(k, 1.4);
  padBed(k, 0, D, { bpm: 96, gain: 0.55, chords: [['C4', 'E4', 'G4'], ['A3', 'C4', 'E4'], ['F3', 'A3', 'C4'], ['G3', 'B3', 'D4']], hats: [0.5, D - 1], kick: [0.5, D - 1.2] });
  CUTS.forEach((cu) => { if (cu.type === 'flash') k.play('sparkle', cu.t, { gain: 0.5 }); else k.play('whoosh', cu.t - 0.12, { dur: 0.32, gain: 0.32, dir: cu.dir, soft: true }); });
  SPEC.lines.forEach((ln, i) => { const sc = SC[ln.scene] || SC.robot; if (sc.sound) sc.sound(k, i, ln, ACC[(i + (SPEC.seed || 0)) % ACC.length]); });
  SND.chord(k, D - 1.6, ['C4', 'E4', 'G4', 'B4'], 0.5, 1.6);
}

// =================================== PLAYER ===================================
const cvs = document.getElementById('stage'), ctx = cvs.getContext('2d');
const DURATION = D;
window.seek = (t) => explainer(ctx, clamp(t, 0, DURATION));
window.DURATION = DURATION;
window.scoreSound = scoreSound;
window.SFX = SFX;
const ui = { play: document.getElementById('play'), scrub: document.getElementById('scrub'), time: document.getElementById('time'), sound: document.getElementById('sound'), loop: document.getElementById('loop'), vo: document.getElementById('vofile'), note: document.getElementById('vonote') };
ui.scrub.max = DURATION.toFixed(2);
document.getElementById('meta').textContent = (SPEC.title || 'Learn AI') + ' · ' + DURATION.toFixed(1) + ' s · Clean Tech 2.5D';
let T = 0, playing = false, last = 0, soundOn = true, loopOn = true, stopSound = null, voAudio = VO_URL ? new Audio(VO_URL) : null;
if (voAudio) ui.note.textContent = 'Voiceover included.';
const fmt = (t) => t.toFixed(2) + ' / ' + DURATION.toFixed(2);
function draw() { window.seek(T); ui.scrub.value = T; ui.time.textContent = fmt(T); }
function startAudio() { stopAudio(); if (!playing) return; if (soundOn) stopSound = SFX.live(scoreSound, T, { voiceover: !!voAudio }); if (voAudio) { try { voAudio.currentTime = T; voAudio.play().catch(() => {}); } catch (e) {} } }
function stopAudio() { if (stopSound) { stopSound(); stopSound = null; } if (voAudio) voAudio.pause(); }
function setPlaying(p) { playing = p; ui.play.textContent = p ? 'Pause' : 'Play'; last = performance.now(); if (p) startAudio(); else stopAudio(); }
function tick(now) { if (playing) { T += (now - last) / 1000; last = now; if (T >= DURATION) { if (loopOn) { T = 0; startAudio(); } else { T = DURATION; setPlaying(false); } } draw(); } requestAnimationFrame(tick); }
ui.play.addEventListener('click', () => { if (!playing && T >= DURATION) T = 0; setPlaying(!playing); });
ui.scrub.addEventListener('input', () => { T = parseFloat(ui.scrub.value); draw(); if (playing) startAudio(); });
ui.sound.addEventListener('click', () => { soundOn = !soundOn; ui.sound.setAttribute('aria-pressed', soundOn); ui.sound.textContent = soundOn ? 'Sound on' : 'Sound off'; if (playing) startAudio(); });
ui.loop.addEventListener('click', () => { loopOn = !loopOn; ui.loop.setAttribute('aria-pressed', loopOn); });
ui.vo.addEventListener('change', () => { const f = ui.vo.files && ui.vo.files[0]; if (!f) return; if (voAudio) voAudio.pause(); voAudio = new Audio(URL.createObjectURL(f)); ui.note.textContent = 'Voiceover loaded: ' + f.name; if (playing) startAudio(); });
(async () => {
  try { await Promise.all(['400 60px "Archivo Black"', '900 34px "Nunito"', '700 22px "JetBrains Mono"', '500 22px "JetBrains Mono"'].map((f) => document.fonts.load(f, 'AaZz09'))); await document.fonts.ready; } catch (e) {}
  T = Math.min(1.2, DURATION); draw(); window.__ready = true;
  requestAnimationFrame((n) => { last = n; tick(n); });
})();
