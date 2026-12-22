// ===== EDU-HI helpers: Hindi exam-prep shorts (Agniveer Vayu, UP Police, SI, Lekhpal...) =====
// Fonts: any Devanagari text in T_F/N_F automatically renders in Baloo 2 ExtraBold (setup-hi.sh).
// SAFE ZONES (9:16): headline y -200..-110 | content y -80..1040 | captions live at y ~1180, keep it clear.
const HF = (px) => T_F(px);
function wrapT(c, s, f, maxW) { const ws = s.split(' '), out = []; let cur = ''; for (const w of ws) { const n = cur ? cur + ' ' + w : w; if (textW(c, n, f) > maxW && cur) { out.push(cur); cur = w; } else cur = n; } if (cur) out.push(cur); return out; }
// paper/notebook card
function card(c, x, y, w, h, col = '#fffaf0', r = 28, lw = 7) { ink(c, RR(x - w / 2, y, w, h, r), col, lw); }
// wrapped text block; returns height used
function para(c, s, x, y, px, maxW, col = INK, t, t0, o = {}) { const f = HF(px), L = wrapT(c, s, f, maxW), lh = px * (o.lh || 1.35), u = t0 === undefined ? 1 : ao(t, t0, 0.35); if (u <= 0) return L.length * lh; c.save(); c.globalAlpha *= u; L.forEach((l, i) => txt(c, l, x, y + i * lh + (1 - u) * 20, { f, a: o.a || 'center', b: 'middle', c: col, st: o.st, sw: o.sw })); c.restore(); return L.length * lh; }
// question card with an exam label strip on top
function qCard(c, q, x, y, w, t, t0, o = {}) { const u = pop(t, t0, 0.4); if (u <= 0) return; tf(c, x, y, u, 0, (c) => { const f = HF(o.px || 50), L = wrapT(c, q, f, w - 80), h = L.length * (o.px || 50) * 1.35 + 70; card(c, 0, 0, w, h, o.col || '#fffaf0'); L.forEach((l, i) => txt(c, l, 0, 50 + i * (o.px || 50) * 1.35, { f, a: 'center', b: 'middle', c: INK })); }); }
// 2x2 options (A)-(D); reveal at tAns: correct turns green, others fade
function optGrid(c, opts, x, y, t, t0, ok, tAns, o = {}) { const w = o.w || 400, h = o.h || 120, gx = o.gx || 440, gy = o.gy || 150; opts.forEach((s, i) => { const u = pop(t, t0 + i * 0.12, 0.35); if (u <= 0) return; const cx = x + (i % 2 ? gx / 2 : -gx / 2), cy = y + Math.floor(i / 2) * gy, rev = tAns !== undefined && t > tAns, good = i === ok; tf(c, cx, cy, u * (rev && good ? 1 + 0.06 * Math.sin(t * 8) : 1), 0, (c) => { c.save(); if (rev && !good) c.globalAlpha *= 0.35; ink(c, RR(-w / 2, -h / 2, w, h, 24), rev && good ? '#57e08a' : '#ffffff', 7); txt(c, '(' + 'ABCD'[i] + ') ' + s, 0, 4, { f: HF(o.px || 50), a: 'center', b: 'middle', c: INK }); c.restore(); if (rev && good) txt(c, '✓', w / 2 - 34, -h / 2 + 10, { f: HF(70), a: 'center', b: 'middle', c: '#1a8a3a', st: '#fff', sw: 8 }); }); }); }
// red PYQ stamp with exam name under it
function pyq(c, exam, x, y, t, t0, r = -0.08) { const u = clamp((t - t0) / 0.25); if (u <= 0) return; const k = 1 + (1 - ez.out3(u)) * 1.4; tf(c, x, y, k, r, (c) => { c.save(); c.globalAlpha *= Math.min(1, u * 2); const f = HF(46), w = Math.max(textW(c, exam, f) + 70, 300); c.strokeStyle = '#d0202a'; c.lineWidth = 9; c.strokeRect(-w / 2, -95, w, 165); txt(c, 'PYQ', 0, -45, { f: HF(64), a: 'center', b: 'middle', c: '#d0202a' }); txt(c, exam, 0, 30, { f, a: 'center', b: 'middle', c: '#d0202a' }); c.restore(); }); }
// countdown ring (secs) starting at t0
function countdown(c, x, y, r, t, t0, secs = 5, col = '#ffd93b') { if (t < t0) return; const q = clamp((t - t0) / secs), n = Math.max(0, Math.ceil(secs - (t - t0))); ink(c, EL(x, y, r), '#1e1a33', 7); c.save(); c.strokeStyle = col; c.lineWidth = r * 0.18; c.lineCap = 'round'; c.beginPath(); c.arc(x, y, r * 0.78, -PI / 2, -PI / 2 + TAU * (1 - q)); c.stroke(); c.restore(); txt(c, String(n), x, y + 4, { f: HF(r * 0.9), a: 'center', b: 'middle', c: '#fff' }); }
// family-tree node: sex 'm' (+) or 'f' (-), label under
function node(c, x, y, lab, sex, t, t0, hl = 0, r = 62) { const u = pop(t, t0, 0.4); if (u <= 0) return; if (hl > 0) glow(c, x, y, r * 2.4, 'rgba(255,215,80,0.9)', hl); tf(c, x, y, u, 0, (c) => { ink(c, EL(0, 0, r), sex === 'm' ? '#5aa8ff' : '#ff7aa8', 7); txt(c, sex === 'm' ? '+' : '−', 0, 2, { f: HF(r * 1.25), a: 'center', b: 'middle', c: '#fff', st: INK, sw: 8 }); if (lab) { const f = HF(40), w = textW(c, lab, f) + 30; ink(c, RR(-w / 2, r + 14, w, 58, 22), '#ffffff', 5); txt(c, lab, 0, r + 45, { f, a: 'center', b: 'middle', c: INK }); } }); }
// tree links: 'gen' vertical (parent-child), 'sib' horizontal single, 'wed' double line
function link(c, x1, y1, x2, y2, u, type = 'gen', col = INK) { if (u <= 0) return; const x = lerp(x1, x2, u), y = lerp(y1, y2, u); c.save(); c.strokeStyle = col; c.lineCap = 'round'; c.lineWidth = 8; if (type === 'sib') c.setLineDash([22, 14]); if (type === 'wed') { const dx = (y2 - y1) ? 8 : 0, dy = (x2 - x1) ? 8 : 0; for (const k of [-1, 1]) { c.beginPath(); c.moveTo(x1 + dx * k, y1 + dy * k); c.lineTo(x + dx * k, y + dy * k); c.stroke(); } } else { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x, y); c.stroke(); } c.restore(); }
// step list: rows appear at given times
function steps(c, rows, x, y, t, o = {}) { const px = o.px || 46, gap = o.gap || px * 1.7; rows.forEach(([s, t0, col], i) => { const u = ao(t, t0, 0.35); if (u <= 0) return; c.save(); c.globalAlpha *= u; badge(c, i + 1, x - (o.w || 360) - 10 + (1 - u) * -30, y + i * gap, px * 0.62, t, t0, col || '#6a3df0'); txt(c, s, x - (o.w || 360) + 50, y + i * gap + 4, { f: HF(px), a: 'left', b: 'middle', c: o.fg || INK, st: o.st, sw: o.sw }); c.restore(); }); }
// series HUD pill (top-left), drawn on every scene by withHUD()
function hudPill(c, s, t) { const f = HF(30), w = textW(c, s, f) + 44; ink(c, RR(520, -282, w, 58, 29), 'rgba(20,18,30,0.82)', 0); txt(c, s, 520 + w / 2, -252, { f, a: 'center', b: 'middle', c: '#ffd93b' }); }
function withHUD(s) { for (const k of Object.keys(S)) { const f = S[k]; S[k] = (c, t, a, b) => { f(c, t, a, b); hudPill(c, s, t); }; } }
// end card: next part teaser (no follow/subscribe ask)
function nextCard(c, t, t0, n, teaser, col = '#ffd93b') { const u = pop(t, t0, 0.5); if (u <= 0) return; tf(c, 960, 420, u, -0.03, (c) => { ink(c, RR(-400, -260, 800, 560, 40), '#1e1a33', 8); txt(c, 'Agle bhaag mein', 0, -185, { f: HF(56), a: 'center', b: 'middle', c: '#fff' }); txt(c, 'BHAAG ' + n, 0, -95, { f: HF(110), a: 'center', b: 'middle', c: col, st: INK, sw: 10 }); para(c, teaser, 0, 40, 48, 680, '#ffffff'); }); }
// ===== THUMBNAIL / COVER FRAME (first 0.6 s of every video, so Instagram picks a bright cover, not a black fade) =====
// In story.js: const THUMB = { title: 'Rakt Sambandh', part: 1, hook: 'Nirmala ki kya lagti hai?', subject: 'REASONING', exams: 'UP Police • UP SI • Agniveer', col: '#5a3dc8' };
// Drawn after the look's colour grade, so it stays colourful in every look (oldphoto too). No captions on it.
function thumbCard(c, T, t) {
  const col = T.col || '#5a3dc8', X0 = 490, X1 = 1430, Y0 = -300, Y1 = 1370;
  c.fillStyle = lg(c, X0, Y0, X1, Y1, [[0, mix(col, '#000000', 0.15)], [0.55, col], [1, mix(col, '#000000', 0.55)]]); c.fillRect(X0 - 20, Y0 - 20, X1 - X0 + 40, Y1 - Y0 + 40);
  c.save(); c.globalAlpha = 0.12; c.fillStyle = '#fff'; for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(X0 + i * 240 - 600, Y1); c.lineTo(X0 + i * 240 - 480, Y1); c.lineTo(X0 + i * 240 + 600, Y0); c.lineTo(X0 + i * 240 + 480, Y0); c.fill(); } c.restore();
  const chip = (s, x, y, px, bgc, fg) => { const f = HF(px), w = textW(c, s, f) + px * 1.3; ink(c, RR(x - w / 2, y - px * 0.85, w, px * 1.7, px * 0.5), bgc, 7); txt(c, s, x, y + px * 0.05, { f, a: 'center', b: 'middle', c: fg }); };
  if (T.subject) chip(T.subject, 960, -40, 52, '#ffffff', '#14121c');
  const tl = wrapT(c, T.title, HF(150), 860); let px = tl.length > 2 ? 118 : 150; const L = wrapT(c, T.title, HF(px), 860);
  L.forEach((l, i) => { let p = px; const w = textW(c, l, HF(p)); if (w > 860) p = px * 860 / w; txt(c, l, 960, 160 + i * px * 1.08, { f: HF(p), a: 'center', b: 'middle', c: '#ffe14a', st: INK, sw: p * 0.16 }); });
  const by = 160 + L.length * px * 1.08 + 120;
  tf(c, 960, by, 1, -0.06, (c) => { ink(c, RR(-250, -90, 500, 180, 40), '#ff3a4a', 9); txt(c, (T.partWord || 'BHAAG') + ' ' + T.part, 0, 6, { f: HF(108), a: 'center', b: 'middle', c: '#ffffff', st: INK, sw: 14 }); });
  if (T.hook) { const f = HF(56), HL = wrapT(c, T.hook, f, 800), hy = by + 170, hh = HL.length * 72 + 50; ink(c, RR(960 - 440, hy, 880, hh, 30), '#ffffff', 8); HL.forEach((l, i) => txt(c, l, 960, hy + 60 + i * 72, { f, a: 'center', b: 'middle', c: INK })); }
  if (T.exams) chip(T.exams, 960, 1080, 40, '#14121c', '#ffe14a');
}
