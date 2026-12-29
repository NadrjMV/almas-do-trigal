'use strict';
// Mede quanto dura cada campo com um jogador automático. Uso: node testes/ritmo.js [semente] [ano] [campos] [pesos]
const { abrir } = require('./jogo.js');
const BOT = `
let bx = 0, bz = 0, bT = 0, bC = 0, bN = 0;
function robo(dt) { // anda até o trigo mais perto, ceifa à frente e compra a melhoria mais barata a cada 8 s
  if ((bT -= dt) < 0 || Math.hypot(bx - pl.x, bz - pl.z) < 1.2) { bT = 1.6; let m = 1e9; const A = pend(); if (A && !alive) { bx = A.x; bz = A.z; } else for (let i = 0; i < 70; i++) { const p = i < 45, cx = p ? clamp(cellOf(pl.x) + (Math.random() * 60 - 30 | 0), 0, W - 1) : Math.random() * W | 0, cz = p ? clamp(cellOf(pl.z) + (Math.random() * 60 - 30 | 0), 0, W - 1) : Math.random() * W | 0; if (kind[cz * W + cx]) continue; const j = R.idx(cx, cz) * 4, x = R.iA[j], z = R.iA[j + 1], q = Math.hypot(x - pl.x, z - pl.z); if (q < m) { m = q; bx = x; bz = z; } } }
  const a = Math.atan2(bx - pl.x, -(bz - pl.z)); let d = ((a - pl.yaw + 9.4248) % 6.2832 + 6.2832) % 6.2832 - 3.1416; pl.yaw += clamp(d, -1.5 * dt, 1.5 * dt); inp.keys.KeyW = Math.abs(d) < 1.2 && Math.hypot(bx - pl.x, bz - pl.z) > 1; inp.hold = true; inp.over = false;
  const k = Math.min(3.2, Math.max(1, Math.hypot(bx - pl.x, bz - pl.z))); aim.x = pl.x + Math.sin(pl.yaw) * k; aim.z = pl.z - Math.cos(pl.yaw) * k;
  if ((bC -= dt) < 0) { bC = 8; for (;;) { const o = NOS.filter(can).sort((a, b) => cost(a) - cost(b))[0]; if (!o) break; buy(o); if (++bN % 3 === 0) break; } if (L('vento')) cast('vento'); if (L('hora')) cast('hora'); }
}
function plantaTudo() {
  for (;;) { const r = RAIZES.filter(r => Z(r.id) < r.max && G.sem >= rcost(r)).sort((a, b) => rcost(a) - rcost(b))[0]; if (!r) break; back = 'fim'; plantar(r); } back = 'jogo'; }
async function campo() { let t = 0; const dt = 1 / 20; mode = 'jogo'; while (mode !== 'fim' && t < 3600) { step(dt); robo(dt); if (parts.length > 40) parts.length = 0; t += dt; if (mode === 'papel') show('jogo'); if (adeus) { encerrar(); } }
  const o = { ano: G.ciclo + 1, cap: G.season + 1, min: +(G.campo.t / 60).toFixed(1), nos: compras(), total: NOS.reduce((a, n) => a + n.max, 0), clima: G.clima };
  plantaTudo(); await nextSeason(undefined, G.rota[Math.random() * 2 | 0]); return o; }
`;
(async () => {
  const [, , s = 1, ano = 1, campos = 5, pesos] = process.argv, J = await abrir({ semente: +s }); J.roda(BOT); if (pesos) J.roda(`PESOS[Math.min(${ano - 1}, 3)] = [${pesos}]`);
  if (ano > 1) J.roda(`G.ciclo = ${ano - 1}; G.sem = ${130 * (ano - 1)}; plantaTudo(); herdar(); G.clima = 0`); J.roda('sow(null);growAt=-9'); // cada ano rende perto de 130 sementes
  for (let i = 0; i < +campos; i++) { const o = await J.roda('campo()'); console.log(`ano ${o.ano} cap ${o.cap}: ${String(o.min).padStart(4)} min, ${o.nos}/${o.total} melhorias, clima ${o.clima}, semente ${s} ${pesos || ''}`); }
  process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
