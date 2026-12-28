'use strict';
const $ = i => document.getElementById(i), SAVE = 'almas-do-trigal-1';
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const fmt = n => { n = Math.floor(n); return n < 1e5 ? n.toLocaleString('pt-BR') : n < 1e6 ? (n / 1e3).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + ' mil' : n < 1e9 ? (n / 1e6).toLocaleString('pt-BR', { maximumFractionDigits: 2 }) + ' mi' : (n / 1e9).toLocaleString('pt-BR', { maximumFractionDigits: 2 }) + ' bi'; };
const dec = (n, d = 1) => n.toLocaleString('pt-BR', { maximumFractionDigits: d }), pct = n => dec(n * 100) + '%';

// ---------- melhorias ----------
const IC = {
  foice: 'M9 21 18 6M18 6C14 3 8 4 4 9.500c4.500-2.500 8.500-2.500 12-.5', feixe: 'M12 21V9M8 21 9 11M16 21l-1-10M7 15h10M12 9c-2-2-2-4 0-6 2 2 2 4 0 6zM8 10C6 9 5 7 5.500 5 8 6 9 8 8 10zM16 10c2-1 3-3 2.500-5C16 6 15 8 16 10z',
  raio: 'M12 12m-2 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0M12 12m-6 0a6 6 0 1 0 12 0 6 6 0 1 0-12 0M12 1v3M12 20v3M1 12h3M20 12h3', ritmo: 'M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9', viva: 'M4 12c0-5 4-8 8-8s8 3 8 8-4 8-8 8M4 12l-2-3M4 12l3-2M12 8v4l3 2',
  passo: 'M8 3c2 0 3 3 2.500 6S9 13 7.500 13 5 11 5 8s1-5 3-5zM6 16h3v2a1.500 1.500 0 0 1-3 0zM16 7c2 0 3 2 3 5s-1 5-2.500 5S14 16 13.500 13 14 7 16 7zM15 20h3v1a1.500 1.500 0 0 1-3 0z', alma: 'M12 2c2 4 6 6 6 11a6 6 0 0 1-3 5c1 2 0 3-2 4 .5-2-1-2.500-2-3.500C7 18 6 16 6 13.500 6 9 10.500 7 12 2zM10 13v1M14 13v1', ouro: 'M12 22V11M12 11c-3-2-3-6 0-9 3 3 3 7 0 9zM4 6l2 1M20 6l-2 1M3 12h3M18 12h3',
  sol: 'M12 12m-4 0a4 4 0 1 0 8 0 4 4 0 1 0-8 0M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2', cogu: 'M3 11c0-5 4-8 9-8s9 3 9 8c-5 2-13 2-18 0zM10 12.500V20c0 1 4 1 4 0v-7.500M8 7h.01M13 6h.01M16 9h.01', dado: 'M3 11c0-5 4-8 9-8s9 3 9 8c-5 2-13 2-18 0zM12 15v6M9 18h6', larg: 'M12 9c-3 0-4 1-4 3s8 2 8 0-1-3-4-3zM11 13v4h2v-4M5 5C2 9 2 15 5 19M19 5c3 4 3 10 0 14', cadeia: 'M6 7m-3 0a3 3 0 1 0 6 0 3 3 0 1 0-6 0M18 9m-2 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0M12 18m-3 0a3 3 0 1 0 6 0 3 3 0 1 0-6 0M9 7l7 1.500M8 10l3 5M17 11l-3 5',
  corvo: 'M2 9c4-1 6 0 8 3 1-5 5-8 12-8-3 2-4 4-5 7-1 4-4 6-8 6l-4 3 1-4C4 15 4 11 2 9z', bando: 'M2 8c3-1 4 0 5 2 1-2 2-3 5-2M12 15c3-1 4 0 5 2 1-2 2-3 5-2M11 4c2-1 3 0 4 1.500C16 4 17 3 19 4', bico: 'M4 8c6-5 13-3 16 4-5-1-8 0-10 3-3 0-6-2-6-7zM9 9h.01', vento: 'M2 9h12c4 0 4-6 0-6-2 0-3 1-3 2.500M2 13h17c4 0 4 6 0 6-2 0-3-1-3-2.500M2 17h8', folego: 'M2 7h9c3 0 3-4 0-4M2 11h16M2 15h13c4 0 4 6 0 6M20 9l2 2-2 2'
};
const svg = k => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[k].replace(/\.500/g, '.5')}"/></svg>`;
const NOS = [
  { id: 'feixe', pai: '', x: 435, y: 445, ic: 'feixe', n: 'Braçada', d: 'Mais espigas a cada golpe da foice.', c: 12, g: 2.35, max: 10, f: l => [3, 5, 8, 12, 18, 27, 40, 58, 82, 115, 160][l], t: v => v + ' espigas' },
  { id: 'ritmo', pai: '', x: 560, y: 445, ic: 'ritmo', n: 'Mão leve', d: 'A foice volta mais depressa.', c: 18, g: 2.05, max: 10, f: l => .62 * .86 ** l, t: v => dec(v, 2) + ' s por golpe' },
  { id: 'raio', pai: 'feixe', x: 385, y: 320, ic: 'raio', n: 'Alcance', d: 'O círculo da foice cresce.', c: 30, g: 2.1, max: 10, f: l => .7 + .21 * l, t: v => dec(v, 2) + ' m de raio' },
  { id: 'alma', pai: 'feixe', x: 495, y: 320, ic: 'alma', n: 'Almas densas', d: 'Cada espiga guarda mais almas.', c: 120, g: 2.9, max: 8, f: l => 1 + l, t: v => v + (v > 1 ? ' almas' : ' alma') + ' por espiga' },
  { id: 'viva', pai: 'ritmo', x: 600, y: 320, ic: 'viva', n: 'Foice viva', d: 'Ela ceifa sozinha onde você olhar.', c: 450, g: 1, max: 1, f: l => l, t: v => v ? 'Sem segurar o botão' : 'Só enquanto segura' },
  { id: 'passo', pai: '', x: 655, y: 535, ic: 'passo', n: 'Passo manso', d: 'Caminhe mais rápido entre as fileiras.', c: 40, g: 2.4, max: 5, f: l => 3.2 + .85 * l, t: v => dec(v, 2) + ' m por segundo' },
  { id: 'ouro', pai: 'alma', x: 495, y: 200, ic: 'ouro', n: 'Espigas douradas', d: 'Algumas espigas brilham e valem 15 vezes mais.', c: 380, g: 2.6, max: 6, f: l => .003 * l, t: v => v ? pct(v) + ' das espigas' : 'Nenhuma' },
  { id: 'hora', pai: 'ouro', x: 495, y: 85, ic: 'sol', n: 'Hora dourada', d: 'Poder: por alguns segundos, tudo vale o triplo.', c: 2600, g: 2.3, max: 5, f: l => l ? 10 + 3 * l : 0, t: v => v ? v + ' s de duração' : 'Fechado' },
  { id: 'esporo', pai: '', x: 310, y: 520, ic: 'cogu', n: 'Esporos', d: 'Cada espiga ceifada pode soltar veneno e murchar as vizinhas.', c: 150, g: 1, max: 1, f: l => l, t: v => v ? 'Ativo' : 'Fechado' },
  { id: 'chance', pai: 'esporo', x: 185, y: 470, ic: 'dado', n: 'Virulência', d: 'Chance de uma espiga ceifada soltar esporos.', c: 110, g: 1.9, max: 10, f: l => .04 + .026 * l, t: v => pct(v) + ' de chance' },
  { id: 'nuvem', pai: 'esporo', x: 275, y: 390, ic: 'larg', n: 'Nuvem', d: 'O veneno alcança mais longe.', c: 140, g: 1.95, max: 10, f: l => .8 + .22 * l, t: v => dec(v, 2) + ' m de raio' },
  { id: 'cadeia', pai: 'nuvem', x: 175, y: 310, ic: 'cadeia', n: 'Contágio', d: 'Uma nuvem pode dar origem a outra, e a outra.', c: 700, g: 2.5, max: 6, f: l => .13 * l, t: v => pct(v) + ' de seguir adiante' },
  { id: 'corvo', pai: '', x: 760, y: 440, ic: 'corvo', n: 'Corvos', d: 'Um bando que colhe por conta própria.', c: 550, g: 1, max: 1, f: l => l, t: v => v ? 'Ativo' : 'Fechado' },
  { id: 'bando', pai: 'corvo', x: 855, y: 350, ic: 'bando', n: 'Bando', d: 'Mais corvos no céu.', c: 420, g: 1.85, max: 9, f: l => 3 + 3 * l, t: v => v + ' corvos' },
  { id: 'bico', pai: 'corvo', x: 885, y: 490, ic: 'bico', n: 'Bico largo', d: 'Cada mergulho leva mais trigo.', c: 480, g: 1.95, max: 8, f: l => .6 + .2 * l, t: v => dec(v, 2) + ' m por mergulho' },
  { id: 'vento', pai: 'viva', x: 640, y: 195, ic: 'vento', n: 'Vendaval', d: 'Poder: uma onda de vento varre o campo à sua frente.', c: 1400, g: 1, max: 1, f: l => l, t: v => v ? 'Ativo' : 'Fechado' },
  { id: 'folego', pai: 'vento', x: 720, y: 85, ic: 'folego', n: 'Fôlego', d: 'O vendaval vai mais longe e volta antes.', c: 1100, g: 2.2, max: 6, f: l => l, t: v => `${16 + v * 4} m, a cada ${45 - v * 5} s` }
];
const NO = Object.fromEntries(NOS.map(n => [n.id, n]));

// ---------- estado ----------
let G = { souls: 0, total: 0, season: 0, lv: {}, time: 0, cut: 0, seen: {}, opt: { m: .8, f: .8, giro: 1, qual: 'auto' } };
const L = id => G.lv[id] || 0, val = id => NO[id].f(L(id)), cost = n => Math.round(n.c * (n.pai || n.max === 1 ? 2 : 1.25) * (n.g * 1.32) ** L(n.id)), mult = () => 2 ** G.season;
const open = n => !n.pai || L(n.pai) > 0;
const kind = new Uint8Array(TOTAL); // 0 viva, 1 ceifada, 2 murcha, 3 sem espiga
const chunkT = new Float64Array(CN * CN).fill(-9);
let now = 0, alive = 0, planted = 1, shown = 0, growAt = -99, dim = 0, dimTo = 1, mode = 'capa', hourT = 0, coolV = 0, coolH = 0, ending = 0;
const pl = { x: 0, z: 27, yaw: -.12, pitch: -.12, vx: 0, vz: 0, bob: 0 };
const inp = { olhar: -.16, touch: matchMedia('(pointer:coarse)').matches, nx: 0, ny: 0, px: 0, py: 0, hold: false, over: false, drag: null, keys: {}, jx: 0, jz: 0 };
const aim = { x: 0, z: 22, on: 0 }; let swing = 0, swingAge = 9, swingSide = 1;
const spores = [], waves = [], parts = [], crows = [], deco = [];

function hole(x, z) { // clareiras: celeiro, moinho, espantalho, ponto de partida e a trilha até a porteira
  const near = (o, k = 1) => Math.hypot(x - o.x, z - o.z) < o.r * k; const c = Math.cos(.42), s = Math.sin(.42), dx = x - BARN.x, dz = z - BARN.z, bx = dx * c - dz * s, bz = dx * s + dz * c;
  return (Math.abs(bx) < 5.5 && bz > -7.4 && bz < 9.6) || near(MILL, .78) || Math.hypot(x + 9, z - 6) < .8 || Math.hypot(x, z - 27) < 1.7 || (z > 27 && Math.abs(x - Math.sin(z * .16 - 4.3) * 1.5) < .85) || Math.hypot(x - 22, z + 22) < 2.4;
}
function sow(saved) {
  alive = planted = 0; R.chunkAlive.fill(0); const r = rng(4242);
  for (let cz = 0; cz < W; cz++) for (let cx = 0; cx < W; cx++) { const c = cz * W + cx, i = R.idx(cx, cz), x = R.iA[i * 4], z = R.iA[i * 4 + 1]; const h = hole(x, z) || r() < .035; let k = h ? 3 : saved ? saved[c] : 0; if (h) R.iA[i * 4 + 3] = 0; else planted++; if (k === 3 && !h) k = 0; kind[c] = k; if (!k) { alive++; R.chunkAlive[i >> 8]++; } R.setState(i, -99, h ? 1 : k, cx, cz); }
  R.markAll();
}
const cellOf = v => (v + HALF) / CELL | 0;
// visita as espigas vivas num raio
function around(x, z, r, fn) {
  const x0 = Math.max(0, cellOf(x - r) - 1), x1 = Math.min(W - 1, cellOf(x + r) + 1), z0 = Math.max(0, cellOf(z - r) - 1), z1 = Math.min(W - 1, cellOf(z + r) + 1);
  for (let cz = z0; cz <= z1; cz++) for (let cx = x0; cx <= x1; cx++) { const c = cz * W + cx; if (kind[c]) continue; const i = R.idx(cx, cz) * 4, a = R.iA[i], b = R.iA[i + 1], d = Math.hypot(a - x, b - z); if (d <= r) fn(cx, cz, d, a, b, i); }
}
let gained = 0;
function reap(cx, cz, k, delay = 0) {
  const c = cz * W + cx; if (kind[c]) return; kind[c] = k; const i = R.idx(cx, cz), x = R.iA[i * 4], z = R.iA[i * 4 + 1], gold = R.iA[i * 4 + 2] < val('ouro');
  R.setState(i, now + delay, k, cx, cz); R.chunkAlive[i >> 8]--; chunkT[i >> 8] = now + delay; alive--; G.cut++;
  const v = val('alma') * mult() * (gold ? 15 : 1) * (now < hourT ? 3 : 1); G.souls += v; G.total += v; gained++;
  if (gold) Snd.gold(); const load = parts.length / 1500; if (gold || Math.random() > load) soul(x, z, delay + (k === 2 ? .5 : .2), gold);
  if (k === 1 && Math.random() < .5 - load) for (let j = 0; j < 2; j++) parts.push({ k: 2, t: -delay, l: 1 + Math.random() * .6, x, y: hgt(x, z) + .75, z, vx: (Math.random() - .5) * 1.6, vy: 1 + Math.random() * 1.2, vz: (Math.random() - .5) * 1.6, s: .02 + Math.random() * .022 });
}
function soul(x, z, d, gold) { parts.push({ k: 0, t: -d, l: 1.5 + Math.random() * .7, x, y: hgt(x, z) + .8, z, a: Math.random() * 6.28, s: gold ? .10 : .055 + Math.random() * .025, gold }); }
function burst(x, z, gen) { spores.push({ x, z, at: now + .30 + Math.random() * .2, gen }); }
function sporeStep() {
  for (let n = 0; n < spores.length && n < 400; n++) { const s = spores[n]; if (s.at > now) continue; spores.splice(n--, 1); const r = val('nuvem'); let hit = 0, far = null;
    around(s.x, s.z, r, (cx, cz, d, x, z) => { if (Math.random() < .25 * d / r) return; reap(cx, cz, 2, d * .28); hit++; if (d > r * .55 && Math.random() < .3) far = [x, z]; });
    if (!hit) continue; Snd.spore(); const y = hgt(s.x, s.z);
    if (parts.length < 1700) for (let j = 0; j < 9; j++) { const a = Math.random() * 6.28, q = Math.random() * r; parts.push({ k: 1, t: -Math.random() * .2, l: 1.7 + Math.random() * .9, x: s.x + Math.cos(a) * q * .4, y: y + .5 + Math.random() * .4, z: s.z + Math.sin(a) * q * .4, vx: Math.cos(a) * q * .55, vy: .35 + Math.random() * .3, vz: Math.sin(a) * q * .55, s: .28 + r * .16 }); }
    if (far && s.gen < 14 && Math.random() < val('cadeia')) burst(far[0], far[1], s.gen + 1); }
}
function doSwing() {
  const r = val('raio'), list = []; around(aim.x, aim.z, r, (cx, cz, d, x, z) => list.push([d, cx, cz, x, z])); if (!list.length) return false;
  list.sort((a, b) => a[0] - b[0]); const n = Math.min(val('feixe'), list.length), sp = L('esporo') ? val('chance') : 0; let bursts = 0;
  for (let i = 0; i < n; i++) { const [, cx, cz, x, z] = list[i]; reap(cx, cz, 1, .10 + i * .004); if (bursts < 6 && Math.random() < sp) { bursts++; burst(x, z, 0); } }
  swingAge = 0; swingSide = -swingSide; Snd.cut(n); G.seen.cut = (G.seen.cut || 0) + 1; return true;
}
function crowStep(dt) {
  const want = L('corvo') ? val('bando') : 0; while (crows.length < want) { const a = Math.random() * 6.28; crows.push({ x: pl.x + Math.cos(a) * 30, y: 12, z: pl.z + Math.sin(a) * 30, yaw: a, pitch: 0, bank: 0, ph: Math.random() * 6, st: 0, t: Math.random() * 3, tx: 0, tz: 0, sp: 7 }); }
  for (const c of crows) { c.t -= dt; let gx, gy, gz;
    if (c.st === 0) { gx = pl.x + Math.cos(now * .35 + c.ph) * 13 - c.x + Math.sin(pl.yaw) * 14; gz = pl.z + Math.sin(now * .35 + c.ph) * 13 - c.z - Math.cos(pl.yaw) * 14; gy = hgt(c.x, c.z) + 5 + Math.sin(c.ph * 3) * 2 - c.y;
      if (c.t < 0) for (let k = 0; k < 14; k++) { const cx = Math.random() * W | 0, cz = Math.random() * W | 0; if (kind[cz * W + cx]) continue; const i = R.idx(cx, cz) * 4, x = R.iA[i], z = R.iA[i + 1], d = Math.hypot(x - c.x, z - c.z); if (d > 34 + (planted - alive) / planted * 90) continue; c.tx = x; c.tz = z; c.st = 1; break; } }
    else { gx = c.tx - c.x; gz = c.tz - c.z; const d = Math.hypot(gx, gz); gy = hgt(c.x, c.z) + 1 + Math.min(4, d * .32) - c.y;
      if (d < .9 || c.t < -9) { if (d < .9) { let n = 0; around(c.tx, c.tz, val('bico'), (cx, cz, q) => { reap(cx, cz, 1, q * .12); n++; }); if (n) Snd.crow(); } c.st = 0; c.t = .9 + Math.random() * 1.3; } }
    const ya = Math.atan2(gx, -gz); let dy = ((ya - c.yaw + 9.4248) % 6.2832 + 6.2832) % 6.2832 - 3.1416; const tr = clamp(dy * 3, -2.8, 2.8); c.yaw += tr * dt; c.bank = lerp(c.bank, tr * .32, dt * 4); const close = c.st && Math.hypot(gx, gz) < 5; c.sp = lerp(c.sp, close ? 5 : 9, dt * 2);
    c.x += Math.sin(c.yaw) * c.sp * dt; c.z -= Math.cos(c.yaw) * c.sp * dt; const vy = clamp(gy * 1.8, -5, 4); c.y += vy * dt; c.pitch = lerp(c.pitch, vy * .09, dt * 4); c.ph2 = (c.ph2 || c.ph) + dt * (vy < -1 ? 3 : 11); c.fl = vy < -1.5 ? .35 : Math.sin(c.ph2) * .8 + .1; }
}
function cast(id) {
  if (mode !== 'jogo') return;
  if (id === 'vento' && L('vento') && now >= coolV) { const f = L('folego'); coolV = now + 45 - f * 5; waves.push({ x: pl.x, z: pl.z, yaw: pl.yaw, half: .55, r: .6, p: .3, max: 16 + f * 4, a: 1 }); Snd.wind(); }
  if (id === 'hora' && L('hora') && now >= coolH) { hourT = now + val('hora'); coolH = now + 90; Snd.bell(); }
}
function waveStep(dt) {
  for (let i = waves.length - 1; i >= 0; i--) { const w = waves[i]; w.r += dt * 11; w.a = sstep(w.max, w.max * .6, w.r) * sstep(.5, 2, w.r); if (w.r > w.max) { waves.splice(i, 1); continue; }
    const p = w.p; w.p = w.r - .5; around(w.x, w.z, w.p, (cx, cz, d, x, z) => { if (d < p - .4) return; const a = Math.atan2(x - w.x, -(z - w.z)); const q = Math.abs(((a - w.yaw + 9.4248) % 6.2832 + 6.2832) % 6.2832 - 3.1416); if (q < w.half) reap(cx, cz, 1, 0); }); }
}
function partStep(dt) {
  const c = R.cam, tx = c.e[0] + c.f[0] * .9 - c.u[0] * .55 - c.r[0] * .3, ty = c.e[1] + c.f[1] * .9 - c.u[1] * .55, tz = c.e[2] + c.f[2] * .9 - c.u[2] * .55 - c.r[2] * .3; let n = 0; const d = R.pd;
  for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; p.t += dt; if (p.t < 0) continue; const u = p.t / p.l; if (u >= 1) { parts[i] = parts[parts.length - 1]; parts.pop(); continue; }
    let x = p.x, y = p.y, z = p.z, s = p.s, r, g, b, a = 0;
    if (p.k === 0) { const e = sstep(.35, 1, u) ** 1.6, sw = (1 - e) * .28 * Math.min(1, u * 3); y += Math.sqrt(u) * 1.5; x += Math.cos(p.a + u * 7) * sw; z += Math.sin(p.a + u * 7) * sw; x = lerp(x, tx, e); y = lerp(y, ty, e); z = lerp(z, tz, e); s *= 1 - .55 * e; const f = Math.min(1, u * 6) * (1 - sstep(.9, 1, u)) * .9;[r, g, b] = p.gold ? [2.2 * f, 1.4 * f, .4 * f] : [.30 * f, .95 * f, .82 * f]; }
    else { p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; if (p.k === 1) { p.vx *= 1 - dt * 1.6; p.vz *= 1 - dt * 1.6; s *= .5 + u; const f = Math.min(1, u * 5) * (1 - u) * .24; r = .17 * f; g = .07 * f; b = .16 * f; a = .55 * f; } else { p.vy -= dt * 3.2; const f = 1 - u; r = .85 * f; g = .52 * f; b = .13 * f; a = f; } }
    if (n < R.PMAX) { d.set([x, y, z, s, r, g, b, a, p.k], n++ * 9); } }
  return n;
}
function birdsData() { // aves distantes + corvos
  if (!deco.length) for (let i = 0; i < 11; i++) deco.push([Math.random() * 6, 5 + Math.random() * 9, Math.random() * 5]);
  let n = 0; const b = R.bd; for (const [a, r, h] of deco) { const q = now * .11 + a * .25, x = 34 + Math.cos(q) * 34 + Math.cos(a * 3) * r, z = -62 + Math.sin(q) * 20 + Math.sin(a * 5) * r; b.set([x, 23 + h + Math.sin(now * .5 + a), z, Math.atan2(-Math.sin(q) * 34, -Math.cos(q) * 20), Math.sin(now * 7 + a * 9) * .6 + .1, .2, 1.1, 0], n++ * 8); }
  for (const c of crows) if (n < 64) b.set([c.x, c.y, c.z, c.yaw, c.fl, c.bank, .62, c.pitch], n++ * 8); return n;
}

// ---------- quadro ----------
function step(dt) {
  now += dt; const play = mode === 'jogo';
  if (play) {
    G.time += dt; const K = inp.keys; let mx = (K.KeyD || K.ArrowRight ? 1 : 0) - (K.KeyA || K.ArrowLeft ? 1 : 0) + inp.jx, mz = (K.KeyW || K.ArrowUp ? 1 : 0) - (K.KeyS || K.ArrowDown ? 1 : 0) + inp.jz; const l = Math.hypot(mx, mz); if (l > 1) { mx /= l; mz /= l; }
    let turn = (K.KeyE ? 1 : 0) - (K.KeyQ ? 1 : 0); if (inp.over && !inp.drag) { const e = Math.abs(inp.nx); if (e > .5) turn += Math.sign(inp.nx) * ((e - .5) / .5) ** 1.7 * 1.15; } inp.turn = lerp(inp.turn || 0, turn, 1 - Math.exp(-dt * 6)); pl.yaw += inp.turn * dt * 1.35 * G.opt.giro;
    const tp = inp.touch ? inp.olhar : -.13 - (inp.over ? Math.max(-.25, inp.ny) * .20 : 0); pl.pitch = lerp(pl.pitch, tp, 1 - Math.exp(-dt * (inp.touch ? 22 : 2.2)));
    const v = val('passo'), c = Math.cos(pl.yaw), s = Math.sin(pl.yaw), k = 1 - Math.exp(-dt * 7); pl.vx = lerp(pl.vx, (c * mx + s * mz) * v, k); pl.vz = lerp(pl.vz, (s * mx - c * mz) * v, k); pl.x += pl.vx * dt; pl.z += pl.vz * dt;
    if (l > .1) G.seen.walk = (G.seen.walk || 0) + dt; const B = HALF + 2; pl.x = clamp(pl.x, -B, B); pl.z = clamp(pl.z, -B, B);
    for (const [o, r] of [[BARN, 8.4], [MILL, 3.7]]) { const dx = pl.x - o.x, dz = pl.z - o.z, d = Math.hypot(dx, dz); if (d < r) { pl.x = o.x + dx / d * r; pl.z = o.z + dz / d * r; } }
    const sp = Math.hypot(pl.vx, pl.vz); pl.bob += dt * (1.2 + sp * 1.55);
    const cam = R.cam; if (cam.vp) { const nx = inp.over ? inp.nx : 0, ny = inp.over ? inp.ny : .3, d = V.norm([0, 1, 2].map(i => cam.f[i] + cam.r[i] * nx * cam.tan[0] - cam.u[i] * ny * cam.tan[1])); const h = pl.y - hgt(pl.x, pl.z) - .55; let q = d[1] < -.02 ? h / -d[1] : 99; let ax = d[0] * q, az = d[2] * q; const m = Math.hypot(ax, az) || 1, mm = 5.5 + val('raio'); if (m > mm) { ax *= mm / m; az *= mm / m; } const e = 1 - Math.exp(-dt * 18); aim.x = lerp(aim.x, pl.x + ax, e); aim.z = lerp(aim.z, pl.z + az, e); }
    swing -= dt; if (swing <= 0 && (inp.hold || L('viva'))) swing = doSwing() ? val('ritmo') : .05;
    if (alive <= planted * .04 && !ending) { ending = now; Snd.bell(); }
    if (ending) { const r = (now - ending) * 24; around(pl.x, pl.z, r, (cx, cz) => reap(cx, cz, 1, Math.random() * .3)); if (!alive && now - ending > 5) finish(); }
  } else if (mode === 'capa') { pl.yaw = -.12 + Math.sin(now * .06) * .10; }
  sporeStep(); crowStep(dt); waveStep(dt); swingAge += dt; gained = 0;
  aim.on = lerp(aim.on, play ? 1 : 0, 1 - Math.exp(-dt * 4)); dim = clamp(dim + Math.sign(dimTo - dim) * dt * .9, Math.min(dim, dimTo), Math.max(dim, dimTo));
  shown = Math.abs(G.souls - shown) < 1 ? G.souls : lerp(shown, G.souls, 1 - Math.exp(-dt * 6));
}
function scytheM() {
  const per = Math.min(.5, Math.max(.2, val('ritmo'))), u = clamp(swingAge / per, 0, 1), a = Math.sin(u * Math.PI) * (1 - u * .25), tw = calm ? 0 : 1, by = Math.sin(pl.bob * 2) * .012 * tw, bx = Math.cos(pl.bob) * .014 * tw, rs = lerp(-.55, 0, aim.on);
  return M.mul(M.mul(M.tr(.66 - a * .55 + bx, -1.72 + by + rs - a * .06, -1.05 - a * .30), M.ry(-.25 + a * 1.05)), M.mul(M.rz(-.06 + a * .42), M.rx(-.34 - a * .38)));
}
let last = 0, uiT = 0, palT = 0, slow = 0, seenF = 0;
function render(dt) {
  pl.y = lerp(pl.y ?? 2, hgt(pl.x, pl.z) + 1.72, 1 - Math.exp(-dt * 9)); const sp = Math.hypot(pl.vx, pl.vz) / 4;
  if ((palT -= dt) < 0) { palT = .5; const p = G.season % 4; R.setPal(blendPal(SEASONS[p], SEASONS[(p + 1) % 4], .6 * (1 - alive / planted) ** 1.3)); }
  const n = partStep(dt), hr = sstep(0, 1, hourT - now) * sstep(0, 1, now - (hourT - (val('hora') || 1)));
  R.frame({ t: now, dt, eye: [pl.x, pl.y + (calm ? 0 : Math.sin(pl.bob * 2) * .022 * (.35 + sp)), pl.z], yaw: pl.yaw, pitch: pl.pitch, aim: [aim.x, aim.z, val('raio'), aim.on], gold: val('ouro'), grow: growAt, fresh: c => now - chunkT[c] < 2, birds: birdsData(), parts: n, waves, scythe: mode === 'capa' || mode === 'fim' ? null : scytheM(), dim: dim * dim, hour: hr || 0 });
}
function loop(ts) {
  requestAnimationFrame(loop); const raw = (ts - last) / 1000; last = ts; const dt = Math.min(.05, Math.max(.001, raw)); if (busy) return; step(dt); render(dt);
  if ((uiT -= dt) < 0) { uiT = .1; hud(); }
  if (G.opt.qual === 'auto' && mode === 'jogo' && raw < .3) { slow = lerp(slow, raw, .02); if (++seenF > 150 && slow > .0235) { seenF = 0; slow = .016; if (R.q > 1) R.quality(1); else if (R.scale > .62) R.scale -= .14; else if (R.q) R.quality(0); } }
}

// ---------- interface ----------
function hud() {
  const s = fmt(shown); if ($('n-almas').textContent !== s) $('n-almas').textContent = s; $('n-almas2').textContent = fmt(G.souls);
  const p = 1 - alive / planted; $('barra').firstElementChild.style.width = p * 100 + '%'; $('campo').textContent = `${(p * 100).toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}% ceifado, ${SEASONS[G.season % 4].name.toLowerCase()}`;
  const n = NOS.filter(can).length, d = $('dispo'); d.hidden = !n; d.textContent = n;
  let t = ''; if (mode === 'jogo') { if ((G.seen.cut || 0) < 4) t = inp.touch ? 'Segure o dedo na tela para ceifar e arraste para olhar' : 'Segure o botão do mouse sobre o trigo para ceifar'; else if (n && !G.seen.buy) t = inp.touch ? 'Você já tem almas: toque em Melhorias' : 'Você já tem almas: aperte Tab e escolha uma melhoria'; else if ((G.seen.walk || 0) < 1.5) t = inp.touch ? 'Ande com o círculo à esquerda' : 'Ande com W A S D e leve o cursor à lateral para virar'; else if (ending) t = 'As últimas espigas se entregam'; } $('dica').hidden = !t; if ($('dica').textContent !== t) $('dica').textContent = t;
  for (const [id, cd, tot] of [['vento', coolV, 45 - L('folego') * 5], ['hora', coolH, 90]]) { let b = $('p-' + id); if (!L(id)) { b?.remove(); continue; } if (!b) { b = document.createElement('button'); b.type = 'button'; b.id = 'p-' + id; b.innerHTML = svg(NO[id].ic) + '<i></i><kbd></kbd>'; b.lastChild.textContent = id === 'vento' ? 1 : 2; b.setAttribute('aria-label', NO[id].n); b.title = NO[id].n; b.addEventListener('click', () => { cast(id); b.blur(); }); $('poderes').append(b); } const k = clamp((cd - now) / tot, 0, 1); b.children[1].style.height = k * 100 + '%'; b.classList.toggle('pronto', !k); }
  if (mode === 'arvore') tree();
}
const can = n => open(n) && L(n.id) < n.max && G.souls >= cost(n);
let sel = NOS[0];
function buildTree() {
  const g = $('galhos'), sv = g.querySelector('svg'), ns = 'http://www.w3.org/2000/svg';
  for (const n of NOS) { const a = n.pai ? NO[n.pai] : { x: 500, y: 560 }, p = document.createElementNS(ns, 'path'); p.setAttribute('class', 'g'); p.setAttribute('d', `M${a.x} ${a.y}C${a.x} ${lerp(a.y, n.y, .6)} ${n.x} ${lerp(a.y, n.y, .4)} ${n.x} ${n.y}`); sv.append(p); n.path = p; }
  const r = document.createElement('div'); r.className = 'no raiz'; r.innerHTML = svg('foice'); r.style.left = '50%'; r.style.top = 560 / 6.2 + '%'; g.append(r);
  for (const n of NOS) { const b = n.el = document.createElement('button'); b.type = 'button'; b.className = 'no'; b.style.left = n.x / 10 + '%'; b.style.top = n.y / 6.2 + '%'; b.innerHTML = svg(n.ic) + '<small></small>'; let was = false;
    b.addEventListener('pointerdown', e => { was = e.pointerType !== 'touch' || sel === n; }); b.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') pick(n); }); b.addEventListener('focus', () => pick(n)); b.addEventListener('click', e => { pick(n); if (was || !e.detail) buy(n); }); g.append(b); }
}
function pick(n) { sel = n; tree(); }
function buy(n) { if (!can(n)) return; G.souls -= cost(n); G.lv[n.id] = L(n.id) + 1; shown = G.souls; G.seen.buy = 1; Snd.buy(); hud(); tree(); save(); }
function tree() {
  for (const n of NOS) { const l = L(n.id), c = n.el.classList; c.toggle('fechado', !open(n)); c.toggle('tem', l > 0 && l < n.max); c.toggle('cheio', l >= n.max); c.toggle('pode', can(n)); c.toggle('foco', n === sel); n.path.classList.toggle('vivo', l > 0); const t = l >= n.max ? 'completo' : `${l} de ${n.max}`, s = n.el.lastChild; if (s.textContent !== t) s.textContent = t; n.el.setAttribute('aria-label', `${n.n}, ${t}`); }
  const n = sel, l = L(n.id), full = l >= n.max, b = $('f-comprar'); $('ficha').querySelector('h3').textContent = n.n; $('f-desc').textContent = n.d; $('f-efeito').textContent = full ? n.t(n.f(l)) : `${n.t(n.f(l))} → ${n.t(n.f(l + 1))}`;
  b.disabled = !can(n); b.textContent = full ? 'Completo' : !open(n) ? `Precisa de ${NO[n.pai].n}` : `${fmt(cost(n))} almas`;
}
function show(m) { mode = m; for (const i of ['arvore', 'ajustes', 'fim']) $(i).hidden = i !== m; $('hud').hidden = m !== 'jogo'; inp.hold = false; inp.keys = {}; if (m === 'arvore') { tree(); const r = $('rolo'); r.scrollLeft = (r.scrollWidth - r.clientWidth) / 2; r.scrollTop = r.scrollHeight; } document.activeElement?.blur?.(); }
function finish() {
  const nx = SEASONS[(G.season + 1) % 4].name.toLowerCase(), h = Math.max(1, Math.round(G.time / 60)); save(); show('fim'); $('fim-t').textContent = 'O campo descansa'; $('fim-p').textContent = `${fmt(G.cut)} espigas ceifadas, ${fmt(G.total)} almas recolhidas em ${h} ${h > 1 ? 'minutos' : 'minuto'}.\nTudo o que você aprendeu fica. Na próxima estação, cada alma vale o dobro.`; $('b-semear').textContent = `Semear: ${nx}`;
}
let busy = false; const raf = () => new Promise(r => { let d; const f = () => { if (!d) { d = 1; r(); } }; requestAnimationFrame(f); setTimeout(f, 60); });
async function nextSeason() {
  $('fim').hidden = true; dimTo = 0; Snd.season(G.season + 1); await new Promise(r => setTimeout(r, 1300)); busy = true; G.season++; ending = 0; spores.length = waves.length = parts.length = 0; pl.x = 0; pl.z = 27; pl.yaw = -.12; sow(); R.setPal(blendPal(SEASONS[G.season % 4], SEASONS[(G.season + 1) % 4], 0)); await R.skyNow(raf); growAt = now + 1; busy = false; dim = 0; dimTo = 1; save(); show('jogo');
}

// ---------- salvar ----------
function save() { if (mode === 'capa') return; try { const b = new Uint8Array(TOTAL / 4); for (let i = 0; i < TOTAL; i++) b[i >> 2] |= kind[i] << (i & 3) * 2; let s = ''; for (let i = 0; i < b.length; i += 4096) s += String.fromCharCode(...b.subarray(i, i + 4096)); localStorage.setItem(SAVE, JSON.stringify({ ...G, pos: [pl.x, pl.z, pl.yaw], field: btoa(s) })); } catch { /* sem armazenamento: o jogo segue sem salvar */ } }
function load() { try { const o = JSON.parse(localStorage.getItem(SAVE)); if (!o?.field) return null; const b = atob(o.field), k = new Uint8Array(TOTAL); for (let i = 0; i < TOTAL; i++) k[i] = b.charCodeAt(i >> 2) >> (i & 3) * 2 & 3;[pl.x, pl.z, pl.yaw] = o.pos; delete o.field; delete o.pos; G = { ...G, ...o, opt: { ...G.opt, ...o.opt } }; return k; } catch { return null; } }

// ---------- entrada ----------
function wire() {
  const cv = $('cena'), pos = e => { inp.px = e.clientX; inp.py = e.clientY; inp.nx = e.clientX / innerWidth * 2 - 1; inp.ny = e.clientY / innerHeight * 2 - 1; inp.over = true; inp.touch = e.pointerType === 'touch'; };
  // toque: um dedo no campo ceifa no centro da tela e, arrastando, gira o olhar
  const dedo = { id: null, x: 0, y: 0 };
  cv.addEventListener('pointerdown', e => { if (e.pointerType === 'touch') { inp.touch = true; inp.over = false; if (dedo.id !== null) return; dedo.id = e.pointerId; dedo.x = e.clientX; dedo.y = e.clientY; inp.hold = true; try { cv.setPointerCapture(e.pointerId); } catch { } return; } pos(e); if (e.button === 2) inp.drag = e.clientX; else inp.hold = true; try { cv.setPointerCapture(e.pointerId); } catch { } });
  cv.addEventListener('pointermove', e => { if (e.pointerType === 'touch') { if (e.pointerId !== dedo.id) return; pl.yaw += (e.clientX - dedo.x) * .0062 * G.opt.giro; inp.olhar = clamp(inp.olhar - (e.clientY - dedo.y) * .0042 * G.opt.giro, -.62, .30); dedo.x = e.clientX; dedo.y = e.clientY; return; } if (inp.drag !== null) { pl.yaw -= (e.clientX - inp.drag) * .0035 * G.opt.giro; inp.drag = e.clientX; } pos(e); });
  const up = e => { if (e.pointerType === 'touch') { if (e.pointerId !== dedo.id) return; dedo.id = null; } inp.hold = false; inp.drag = null; if (e.pointerType === 'touch') { inp.over = false; } }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up); cv.addEventListener('pointerleave', () => { inp.over = false; }); cv.addEventListener('contextmenu', e => e.preventDefault());
  const j = $('manche'), k = j.firstElementChild, mv = e => { const r = j.getBoundingClientRect(); let x = (e.clientX - r.left) / r.width * 2 - 1, y = (e.clientY - r.top) / r.height * 2 - 1; const l = Math.max(1, Math.hypot(x, y)); x /= l; y /= l; inp.jx = x; inp.jz = -y; k.style.transform = `translate(${x * 36}px,${y * 36}px)`; };
  j.addEventListener('pointerdown', e => { inp.touch = true; j.setPointerCapture(e.pointerId); mv(e); }); j.addEventListener('pointermove', e => { if (j.hasPointerCapture(e.pointerId)) mv(e); }); for (const t of ['pointerup', 'pointercancel']) j.addEventListener(t, () => { inp.jx = inp.jz = 0; k.style.transform = ''; });
  addEventListener('keydown', e => { if (mode === 'capa' || mode === 'fim' || e.ctrlKey || e.metaKey || e.altKey) return; if (e.code === 'Tab' && mode !== 'ajustes') { e.preventDefault(); if (!e.repeat) show(mode === 'arvore' ? 'jogo' : 'arvore'); return; } if (e.code === 'Escape') { if (!e.repeat) show(mode === 'jogo' ? 'ajustes' : 'jogo'); return; } if (mode !== 'jogo') return; if (e.code === 'Digit1') cast('vento'); if (e.code === 'Digit2') cast('hora'); if (e.code === 'Space') { inp.hold = true; e.preventDefault(); } if (e.code.startsWith('Arrow')) e.preventDefault(); inp.keys[e.code] = true; });
  addEventListener('keyup', e => { inp.keys[e.code] = false; if (e.code === 'Space') inp.hold = false; }); addEventListener('blur', () => { inp.keys = {}; inp.hold = false; });
  const on = (i, f) => $(i).addEventListener('click', f); on('b-arvore', () => show('arvore')); on('f-arvore', () => show('jogo')); on('b-ajustes', () => show('ajustes')); on('f-ajustes', () => show('jogo')); on('f-comprar', () => buy(sel)); on('b-semear', nextSeason);
  on('b-tela', () => { const p = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.(); p?.catch?.(() => { $('b-tela').textContent = 'Tela cheia indisponível aqui'; }); });
  let sure = 0; on('b-zerar', () => { if (!sure) { sure = 1; $('b-zerar').textContent = 'Apagar tudo mesmo?'; setTimeout(() => { sure = 0; $('b-zerar').textContent = 'Recomeçar do zero'; }, 4000); return; } G = { ...G, souls: 0, total: 0, season: -1, lv: {}, time: 0, cut: 0, seen: {} }; shown = 0; crows.length = 0; coolV = coolH = hourT = 0; show('jogo'); nextSeason(); });
  const o = G.opt; for (const [i, k] of [['v-musica', 'm'], ['v-efeitos', 'f'], ['v-giro', 'giro']]) { $(i).value = o[k]; $(i).addEventListener('input', () => { G.opt[k] = +$(i).value; Snd.setVol(G.opt.m, G.opt.f); }); }
  const ql = () => { const v = G.opt.qual; R.scale = 1; R.quality(v === 'auto' ? (matchMedia('(pointer:coarse)').matches ? 1 : 2) : +v); }; $('v-qual').value = o.qual; $('v-qual').addEventListener('change', () => { G.opt.qual = $('v-qual').value; ql(); }); ql();
  on('b-jogar', () => { Snd.setVol(G.opt.m, G.opt.f); Snd.start(G.season); $('capa').classList.add('sai'); setTimeout(() => { $('capa').hidden = true; }, 1400); if (!alive) { mode = 'jogo'; finish(); } else show('jogo'); });
  document.addEventListener('visibilitychange', () => { save(); Snd.pause(document.hidden); inp.hold = false; }); addEventListener('pagehide', save); setInterval(save, 10000);
}

(async () => {
  const b = $('b-jogar'), bar = b.querySelector('i'), prog = (a, z) => async p => { bar.style.width = (a + (z - a) * p) * 100 + '%'; await raf(); };
  try {
    await raf(); await R.init($('cena'), prog(0, .4)); const s = load(); sow(s); R.setPal(blendPal(SEASONS[G.season % 4], SEASONS[(G.season + 1) % 4], .6 * (1 - alive / planted) ** 1.3)); await R.skyNow(prog(.4, 1));
    buildTree(); shown = G.souls; wire(); b.disabled = false; b.classList.add('forte'); b.querySelector('span').textContent = s ? 'Continuar' : 'Entrar no campo'; last = performance.now(); requestAnimationFrame(loop);
  } catch (e) { console.error(e); b.hidden = true; const m = $('capa-erro'); m.hidden = false; m.textContent = e.message === 'webgl2' ? 'Este navegador não abriu os gráficos 3D (WebGL2). Ative a aceleração de hardware ou tente outro navegador.' : 'O campo não conseguiu abrir neste aparelho. Atualize o navegador ou o driver de vídeo e tente de novo.'; }
})();
