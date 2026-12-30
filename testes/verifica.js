'use strict';
// Checagens da versão 2: salvamento, cópias antigas ou estragadas, caminhos, segunda safra e marcas. Uso: node testes/verifica.js
const assert = require('assert'), fs = require('fs'), path = require('path'), { abrir } = require('./jogo.js');
const casos = {
  async 'cópia antiga, sem os campos novos, abre e segue com o progresso'() {
    const J = await abrir(); J.roda("sow(null); G.ciclo = 2; G.season = 3; G.souls = 1234; G.st.campos = 14; G.lv = { feixe: 4 }; sow(null); for (let i = 0; i < 90; i++) reap(i, 160, 1); mode = 'jogo'; save()");
    const o = JSON.parse(J.guarda.get('almas-do-trigal-2')); for (const k of ['rota', 'clima', 'achados', 'diario', 'st', 'campo', 'foice']) delete o[k]; o.campo = { cut: 5 };
    const vivas = J.roda('alive'), K = await abrir({ save: JSON.stringify(o) }); assert(K.roda(`valido(JSON.parse(${JSON.stringify(JSON.stringify(o))}))`)); assert.strictEqual(K.roda('G.ciclo'), 2); assert.strictEqual(K.roda('G.season'), 3); assert(K.roda('G.souls') >= 1234); assert.strictEqual(K.roda('L("feixe")'), 4); assert.strictEqual(K.roda('alive'), vivas);
  },
  async 'cópias estragadas são recusadas'() {
    const J = await abrir(); J.roda("mode = 'jogo'; G.rota = caminhos(1); save()"); const s = J.guarda.get('almas-do-trigal-2'), v = o => J.roda(`(() => { try { return valido(JSON.parse(${JSON.stringify(JSON.stringify(o))})) } catch { return false } })()`); assert(v(JSON.parse(s)));
    const ruins = [o => { o.field = 'abc'; }, o => { delete o.field; }, o => { o.souls = '9'; }, o => { o.souls = -1; }, o => { o.pos = [1, 2]; }, o => { o.season = 9; }, o => { o.lv = { nada: 1 }; }, o => { o.lv = { feixe: 99 }; }, o => { o.rota = [1]; }, o => { o.rota[0].c = 7; }, o => { o.rota[0].a = '<img>'; }, o => { o.rota[1].s = 500; }, o => { o.campo.safra = 9; }, o => { o.campo.bonus = 99; }, o => { o.achados = { dragao: { n: 1, ano: 0 } }; }, o => { o.clima = 8; }, o => { o.papeis = [77]; }];
    ruins.forEach((f, i) => { const o = JSON.parse(s); f(o); assert(!v(o), 'aceitou a cópia estragada ' + i); }); for (const t of [null, [], 3, {}]) assert(!v(t));
    assert(!!J.roda("(() => { try { JSON.parse('{\"souls\":'); return false } catch { return true } })()"));
  },
  async 'caminhos: dois tempos diferentes, um achado no máximo, nunca dois sorteios vazios seguidos'() {
    const J = await abrir(); const r = J.roda(`(() => { let seco = 0, pior = 0, com = 0, tot = 0; for (let i = 0; i < 4000; i++) { const cap = i % 5; G.clima = i % 5; const r = caminhos(cap), a = r.filter(x => x.a); if (r.length !== 2 || r[0].c === r[1].c || a.length > 1) return 'par inválido'; if (r.some(x => x.c && x.c === G.clima)) return 'clima repetido'; if (a[0] && !ACHADOS[a[0].a].onde.includes(cap)) return 'achado fora do lugar'; if (a[0] && r.find(x => !x.a).s !== 2) return 'sem compensação'; seco = a.length ? 0 : seco + 1; pior = Math.max(pior, seco); com += a.length; tot++; } return { pior, taxa: com / tot }; })()`);
    assert.strictEqual(typeof r, 'object', String(r)); assert(r.pior <= 1); assert(r.taxa > .5 && r.taxa < .85, 'taxa ' + r.taxa);
  },
  async 'o caminho escolhido vale no campo seguinte e o par sobrevive à recarga'() {
    const J = await abrir(); J.roda("sow(null); G.pago = null; mode = 'jogo'; finish()"); const par = J.roda('JSON.stringify(G.rota)'), K = await abrir({ save: J.guarda.get('almas-do-trigal-2') }); K.roda("mode = 'jogo'; finish()"); assert.strictEqual(K.roda('JSON.stringify(G.rota)'), par); const sem = K.roda('G.sem'); K.roda("mode = 'jogo'; finish()"); assert.strictEqual(K.roda('G.sem'), sem, 'sementes pagas duas vezes');
    await K.roda("nextSeason(undefined, { c: 2, a: 'piano', s: 0 })"); assert.strictEqual(K.roda('G.season'), 1); assert.strictEqual(K.roda('G.clima'), 2); assert.strictEqual(K.roda('G.campo.achado.k'), 'piano'); assert.strictEqual(K.roda('G.rota'), null); assert.strictEqual(K.roda('ganho().rota'), 0);
    await K.roda("nextSeason(undefined, { c: 1, a: '', s: 2 })"); assert.strictEqual(K.roda('ganho().rota'), 2); assert(!K.roda('!!G.campo.achado'));
  },
  async 'segunda safra: uma só, só depois do ano 1, e retoma após recarregar no meio'() {
    const J = await abrir(), limpa = "for (let c = 0; c < TOTAL; c++) if (!kind[c]) reap(c % W, c / W | 0, 1); parts.length = 0; ending = now; for (let i = 0; i < 100 && mode === 'jogo'; i++) step(.05)";
    J.roda("sow(null); mode = 'jogo'"); assert.strictEqual(J.roda('SAFRAS()'), 1); J.roda(limpa + ';for (let i = 0; i < 40 && mode === "jogo"; i++) step(.05)'); assert.strictEqual(J.roda('mode'), 'fim'); assert(!J.roda('G.campo.safra'));
    const K = await abrir(); K.roda("G.ciclo = 1; G.fim = 1; sow(null); mode = 'jogo'"); K.roda(limpa); assert.strictEqual(K.roda('G.campo.safra'), 1); assert(K.roda('alive > planted * .9')); assert.strictEqual(K.roda('mode'), 'jogo');
    K.roda(limpa + ';for (let i = 0; i < 40 && mode === "jogo"; i++) step(.05)'); assert.strictEqual(K.roda('mode'), 'fim'); assert.strictEqual(K.roda('G.campo.safra'), 1); assert.strictEqual(K.roda('G.st.campos'), 1);
    const Q = await abrir(); Q.roda("G.ciclo = 1; G.fim = 1; sow(null); mode = 'jogo'; for (let c = 0; c < TOTAL; c++) if (!kind[c]) reap(c % W, c / W | 0, 1); save()"); const T = await abrir({ save: Q.guarda.get('almas-do-trigal-2') }); assert(T.roda('!alive && falta()')); T.roda("show('jogo'); rebrota()"); assert(T.roda('alive > 0'));
  },
  async 'fechar no meio da rebrota: volta na segunda safra, com o que já foi ceifado'() {
    const J = await abrir(); J.roda("G.ciclo = 1; G.fim = 1; sow(null); mode = 'jogo'; rebrota(); step(.05); for (let i = 0; i < 80; i++) reap(i * 3, 170, 1); save()"); const v = J.roda('alive'), g = J.guarda.get('almas-do-trigal-2'), K = await abrir({ save: g });
    assert(K.roda(`valido(JSON.parse(${JSON.stringify(g)}))`)); assert.strictEqual(K.roda('alive'), v); assert.strictEqual(K.roda('G.campo.safra'), 1); assert(!K.roda('falta()')); assert(v < K.roda('planted'));
  },
  async 'progressão: salvamento antigo nos anos 2, 3 e 5 mantém sementes, raízes e preços utilizáveis'() {
    await Promise.all([1, 2, 4].map(async c => { const J = await abrir({ semente: c }); J.roda(`G.ciclo = ${c}; G.fim = 1; G.season = 4; G.sem = 17; G.souls = 5e5; G.raiz = { dobro: 3, barato: 2 }; G.lv = { feixe: 6, ritmo: 5 }; sow(null); for (let i = 0; i < 200; i++) reap(i, 200, 1); mode = 'jogo'; save()`);
      const o = JSON.parse(J.guarda.get('almas-do-trigal-2')); delete o.rota; delete o.campo.safra; delete o.campo.bonus; const K = await abrir({ save: JSON.stringify(o) }); assert.strictEqual(K.roda('G.sem'), 17); assert.strictEqual(K.roda('JSON.stringify([G.raiz, G.lv])'), JSON.stringify([o.raiz, o.lv])); assert.strictEqual(K.roda('alive'), J.roda('alive')); assert(K.roda('falta()')); assert(K.roda('NOS.every(n => Number.isFinite(cost(n)) && cost(n) > 0)')); assert(K.roda('NOS.some(can)'), 'nada para comprar no ano ' + (c + 1)); K.roda("mode = 'jogo'; finish()"); await K.roda('nextSeason(undefined, G.rota[0])'); assert.strictEqual(K.roda('G.ciclo'), c + 1); assert.strictEqual(K.roda('G.season'), 0); assert(K.roda('G.sem') > 17); }));
  },
  async 'marcas da fazenda só aparecem depois do achado, a partir do campo seguinte'() {
    const J = await abrir(), n = () => J.roda("objetos().map(o => o[0]).sort().join()"); assert.strictEqual(n(), ''); J.roda("G.achados = { porta: { n: 1, ano: 0 }, circulo: { n: 1, ano: 0 }, espiga: { n: 1, ano: 0 }, piano: { n: 1, ano: 0 }, cervo: { n: 1, ano: 0 } }; G.fim = 1"); assert.strictEqual(n(), 'desenho,janela,lampiao,piano,seca');
    J.roda("G.campo.achado = { k: 'piano', x: 0, z: 0, ok: 0 }"); assert.strictEqual(n(), 'desenho,janela,lampiao,piano,seca'); assert(!J.roda("marca('piano')")); J.roda("G.campo.achado = null; mode = 'jogo'; sow(null); visitaT = 0; for (let i = 0; i < 400; i++) step(.05)"); assert(J.roda('!!visita')); assert(J.roda('Math.hypot(visita.x - pl.x, visita.z - pl.z) < 20')); J.roda('for (let i = 0; i < 1400; i++) step(.05)'); assert(!J.roda('!!visita'), 'o cervo não foi embora');
  },
  async 'gráficos: as opções da página existem no motor, saves antigos mantêm o nível e uma queda no Ultra volta ao Alto'() {
    const html = fs.readFileSync(path.join(__dirname, '..', 'v2', 'index.html'), 'utf8'), sel = html.match(/<select id="v-qual">(.*?)<\/select>/s)[1]; assert.deepStrictEqual([...sel.matchAll(/value="(\w+)"/g)].map(m => m[1]), ['auto', '3', '2', '1', '0']);
    const J = await abrir(); J.roda("mode = 'jogo'; save()"); const s = JSON.parse(J.guarda.get('almas-do-trigal-2')); assert('qual' in s.opt);
    for (const q of ['0', '1', '2']) { s.opt.qual = q; const K = await abrir({ save: JSON.stringify(s) }); assert.strictEqual(K.roda('G.opt.qual'), q); assert.strictEqual(K.roda('R.q'), +q); }
    s.opt.qual = '3'; const K = await abrir({ save: JSON.stringify(s), outros: { 'almas-ultra': '1' } }); assert.strictEqual(K.roda('G.opt.qual'), '2'); assert.strictEqual(K.roda('R.q'), 2); assert(!K.guarda.get('almas-ultra'));
  },
  async 'shaders: todo uniform usado está declarado, no modo comum e no Ultra'() {
    const J = await abrir(), sh = JSON.parse(J.roda('JSON.stringify(SH)')); let n = 0;
    for (const [nome, src] of Object.entries(sh)) for (const ultra of [0, 1]) { const pilha = []; let ok = []; for (const l of src.replace(/\/\/.*$/gm, '').split('\n')) { const m = l.match(/^\s*#(ifdef|ifndef|else|endif)\s*(\w*)/); if (!m) { if (pilha.every(Boolean)) ok.push(l); } else if (m[1] === 'else') pilha.push(!pilha.pop()); else if (m[1] === 'endif') pilha.pop(); else pilha.push((m[2] === 'ULTRA' && !!ultra) === (m[1] === 'ifdef')); }
      assert.strictEqual(pilha.length, 0, nome + ': #ifdef sem fechar'); ok = ok.join('\n'); if (/^(grass|aux)/.test(nome) && !ultra) continue; const tem = new Set([...ok.matchAll(/uniform([^;]*);/g)].flatMap(m => m[1].match(/\bu[A-Z]\w*/g) || [])); for (const u of ok.match(/\bu[A-Z]\w*/g) || []) { n++; assert(tem.has(u), `${nome}${ultra ? ' (Ultra)' : ''} usa ${u} sem declarar`); } }
    assert(n > 100);
  },
  async 'desenho: cada bloco leva toda espiga, murcha, toco e capim, no grupo certo, e a que está caindo ainda vai inteira'() {
    const J = await abrir(); J.roda("G.ciclo = 1; G.fim = 1; sow(null); mode = 'jogo'; now = 50; for (let i = 0; i < 9000; i++) reap(i * 7 % W, i * 13 % W, i % 5 ? 1 : 2, i % 3 * .4); parts.length = 0; R.blocos.arrumaCampo(now, .1)");
    const ve = () => J.roda(`(() => { const { cont, pk } = R.blocos, n = [0, 0, 0, 0]; let tot = 0; for (let i = 0; i < TOTAL; i++) if (R.iA[i * 4 + 3] > 0) tot++;
      for (let c = 0; c < CN * CN; c++) { let o = c * 1536; for (let g = 0; g < 4; g++) for (let i = 0; i < cont[c * 4 + g]; i++, o += 6) { const k = pk[o + 5], t = pk[o + 4], r = pk[o + 2] * 91.7; n[g]++; if (pk[o + 3] <= 0) return 'cova vazia'; if (g === 3 ? k !== 3 : g === 2 ? k !== 1 : g === 1 ? k !== 2 : k === 3) return 'grupo ' + g + ' com tipo ' + k; if ((g === 1 || g === 2) && (now < t + 1.5 || r - Math.floor(r) < .1)) return 'caindo ou florindo, sem a espiga'; } } return n.reduce((a, b) => a + b) === tot ? n.join() : 'faltou ' + n + ' de ' + tot; })()`);
    const a = ve(); assert(/^\d+,0,\d+,\d+$/.test(a), a); J.roda('now += 3; R.blocos.arrumaCampo(now, .1)'); const b = ve(); assert(/^\d+,[1-9]\d*,[1-9]\d*,\d+$/.test(b), b); assert(+b.split(',')[2] > +a.split(',')[2]);
  },
  async 'desenho: nada que aparece na tela é cortado'() {
    const J = await abrir(); assert.strictEqual(J.roda(`(() => { let n = 0; for (let k = 0; k < 300; k++) { const y = k * 2.4, p = Math.sin(k) * 1.5, cp = Math.cos(p), f = [Math.sin(y) * cp, Math.sin(p), -Math.cos(y) * cp], r = [Math.cos(y), 0, Math.sin(y)], u = V.cross(r, f), e = [k % 50 - 25, 2, k % 37 - 18], m = M.mul(M.persp(.98, 1.7, .06, 900), M.view(e, r, u, f)), pl = R.planos(m);
      for (let j = 0; j < 60; j++) { const q = [0, 1, 2].map(i => e[i] + Math.sin(j * 9.1 + i * 2.3 + k) * 40), c = [0, 1, 3].map(i => m[i] * q[0] + m[4 + i] * q[1] + m[8 + i] * q[2] + m[12 + i]), tela = c[2] > 0 && Math.abs(c[0]) < c[2] && Math.abs(c[1]) < c[2]; if (tela) { n++; if (!R.visto(pl, ...q, 0)) return 'cortou um ponto visível'; } } } return n > 500 ? 'ok' : 'poucos ' + n; })()`), 'ok');
  },
  async 'gráficos: a resolução cai quando pesa, volta quando folga e não fica indo e voltando'() {
    const J = await abrir(); J.roda("sow(null); show('jogo'); G.opt.qual = 'auto'; globalThis.T0 = 0; globalThis.roda = (n, ms) => { step = render = hud = retrato = () => {}; for (let i = 0; i < n; i++) loop(T0 += ms); }; globalThis.pesa = n => { for (let i = 0; i < n; i++) loop(T0 += 12 + 24 * R.scale ** 2 * (R.q + 1) / 3); }; roda(5, 16); pesa(1500)"); const e = J.roda('R.scale'); assert(e < .9, 'não caiu: ' + e);
    J.roda('roda(1500, 16.6)'); const s = J.roda('R.scale'); assert(s > e, 'não voltou'); J.roda('pesa(400)'); assert(J.roda('R.scale') < s); assert.strictEqual(J.roda('folga'), 2400);
  },
  async 'gráficos: limite do aparelho não tira nitidez, e abrir Ajustes não mexe na medida'() {
    const J = await abrir(); J.roda("sow(null); show('jogo'); G.opt.qual = 'auto'; zeraRitmo(); step = render = hud = retrato = () => {}; globalThis.T0 = 0; globalThis.roda = (n, ms) => { for (let i = 0; i < n; i++) loop(T0 += ms); }; R.quality(2); R.scale = 1; roda(4000, 33.3)");
    assert.strictEqual(J.roda('R.scale'), 1); assert.strictEqual(J.roda('R.q'), 2); assert(Math.abs(J.roda('media') - .0333) < .0005); J.roda('roda(400, 16.6)'); const m = J.roda('media'); assert(Math.abs(m - .0166) < .0005);
    J.roda("for (let k = 0; k < 40; k++) { show('ajustes'); roda(20, 16.6); show('jogo'); loop(T0 += 180); roda(14, 16.6); }"); assert(Math.abs(J.roda('media') - m) < .0005, 'a medida andou'); assert.strictEqual(J.roda('R.scale'), 1);
    J.roda("globalThis.pesa = n => { for (let i = 0; i < n; i++) loop(T0 += 12 + 24 * R.scale ** 2 * (R.q + 1) / 3); }; pesa(5000)"); assert(J.roda('media') < .0235, 'peso de verdade não foi aliviado');
  },
  async 'gráficos: quem já rodou liso não volta à resolução cheia quando esquenta'() {
    const J = await abrir(); J.roda("sow(null); show('jogo'); G.opt.qual = 'auto'; zeraRitmo(); step = render = hud = retrato = () => {}; globalThis.T0 = 0; globalThis.roda = (n, ms) => { for (let i = 0; i < n; i++) loop(T0 += ms); }; R.quality(2); R.scale = 1; roda(600, 16.6); roda(4000, 36)"); assert(J.roda('R.scale') < .7); assert(J.roda('R.q') < 2);
    J.roda("roda(200, 25)"); assert(/^40 fps, nitidez \d+%$/.test(J.el('fps').textContent), J.el('fps').textContent);
  },
  async 'menus: fechar não repete o título do capítulo'() {
    const J = await abrir(); J.roda("sow(null); show('jogo')"); const c = J.el('titulo').classList, tirou = []; c.remove = x => tirou.push(x); J.roda("show('arvore')"); assert(tirou.includes('vai')); tirou.length = 0; J.roda("show('jogo')"); assert(!tirou.includes('vai'));
  },
  async 'idioma: toda frase do jogo e da página tem inglês, com os mesmos encaixes'() {
    const J = await abrir({ lingua: 'en-US' }); assert.strictEqual(J.roda('IDIOMA'), 'en'); const D = JSON.parse(J.roda('JSON.stringify(INGLES)')), falta = new Set(), le = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8'), js = le('fonte/js/game.js').replace(/^\s*\/\/.*$/gm, ''), html = le('v2/index.html');
    const quer = t => { if (!Object.hasOwn(D, t)) falta.add(t); }, solta = t => t.replace(/\\n/g, '\n');
    for (const [, t] of js.matchAll(/'((?:[^'\\\n]|\\.)*)'/g)) if (/[à-úÀ-Ú]/.test(t) && t !== 'Português') quer(solta(t));
    for (const [, t] of js.matchAll(/TX\('((?:[^'\\]|\\.)*)'/g)) quer(solta(t));
    const corpo = html.slice(html.indexOf('<body>')).replace(/<script[^]*?<\/script>/g, '').replace(/<kbd>.*?<\/kbd>/g, '').replace(/<(\w+)[^>]*data-pronto[^>]*>[^<]*/g, ''); for (const [, t] of corpo.matchAll(/>([^<]*[a-zà-ú][^<]*)</gi)) quer(t.trim()); for (const [, t] of corpo.matchAll(/aria-label="([^"]+)"/g)) quer(t);
    for (const [k, v] of Object.entries(D)) { const e = t => [...new Set(t.match(/\{\d\}/g) || [])].sort().join(); assert.strictEqual(e(v), e(k), k); assert(v.trim(), k); }
    J.roda("sow(null); G.ciclo = 1; mode = 'jogo'; for (const n of [...NOS, ...RAIZES]) for (let l = 0; l <= n.max; l++) n.f ? n.t(n.f(l)) : n.t(l); G.papeis = [0, 1]; G.achados = { cervo: { n: 2, ano: 0 } }; for (const v of ['melhorias', 'raizes', 'papeis']) aba(v); finish(); memorias(); abertura(); rebrota(); hud()");
    for (const t of J.roda('[...faltas]')) falta.add(t); assert.deepStrictEqual([...falta], []); assert.strictEqual(J.roda('fmt(1234)'), '1,234'); assert.strictEqual(J.roda('CAPS[0].t'), 'The Clearing');
    const K = await abrir(); assert.strictEqual(K.roda('fmt(1234)'), '1.234'); assert.strictEqual(K.roda('CAPS[0].t'), 'O roçado'); const O = await abrir({ lingua: 'en-US', outros: { 'almas-idioma': 'pt' } }); assert.strictEqual(O.roda('IDIOMA'), 'pt', 'a escolha da pessoa vale mais que a do navegador');
  },
  'fechado: o arquivo publicado é o da fonte e não deixa nada do jogo à mostra'() {
    const vm = require('vm'), { fechado } = require('./monta.js'), js = fs.readFileSync(path.join(__dirname, '..', 'v2', 'jogo.js'), 'utf8').replace(/\r\n/g, '\n'); assert.strictEqual(js, fechado(), 'rode node testes/versao.js antes de publicar');
    const html = fs.readFileSync(path.join(__dirname, '..', 'v2', 'index.html'), 'utf8'); assert.strictEqual((html.match(/<script/g) || []).length, 1); assert(/<script src="jogo\.js/.test(html));
    const c = vm.createContext({ document: { getElementById: () => ({}), documentElement: { dataset: {} }, querySelectorAll: () => [] }, matchMedia: () => ({ matches: false }), location: { href: 'https://a.b/' }, navigator: { language: 'pt' }, requestAnimationFrame() { }, setTimeout() { }, addEventListener() { }, performance, URL, console }); c.window = c; const antes = Object.keys(c).join(); vm.runInContext(js, c);
    assert.strictEqual(Object.keys(c).join(), antes); for (const n of ['G', 'NOS', 'SAVE', 'TX', 'R', 'Snd', 'save', 'step']) assert.strictEqual(vm.runInContext('typeof ' + n, c), 'undefined', n + ' está à mostra');
    for (const t of ['Math.random = () => 0', 'JSON.stringify = 1', 'Array.prototype.push = 1', 'Object.prototype.feixe = 10']) assert.throws(() => vm.runInContext("'use strict';" + t, c), t);
  },
  async 'selo: progresso mexido volta ao último bom, e o recusado não se perde'() {
    const chave = 'x', S = 'almas-do-trigal-2', J = await abrir({ chave }); J.roda("sow(null); mode = 'jogo'; for (let i = 0; i < 500; i++) reap(i % W, 150 + (i / W | 0), 1); save()"); const bom = J.guarda.get(S), almas = J.roda('G.souls'); assert(/,"selo":"[0-9a-f]{32}"\}$/.test(bom)); JSON.parse(bom);
    const K = await abrir({ chave, save: bom }); assert.strictEqual(K.roda('G.souls'), almas); assert.strictEqual(K.roda('recusou'), false); assert.strictEqual(K.guarda.get(S + '-bom'), bom);
    for (const ruim of [bom.replace(/"souls":\d+/, '"souls":999'), bom.replace(/"feixe":\d+|"lv":\{/, '"lv":{"feixe":10').replace('10"', '10,"'), bom.slice(0, 900), 'nada']) { assert.notStrictEqual(ruim, bom); const N = await abrir({ chave, save: ruim, outros: { [S + '-bom']: bom } }); assert.strictEqual(N.roda('G.souls'), almas); assert.strictEqual(N.roda('recusou'), true); assert.strictEqual(N.guarda.get(S + '-recusado'), ruim); }
  },
  async 'selo: progresso de antes do selo continua, a não ser com números impossíveis'() {
    const chave = 'x', J = await abrir(); J.roda("sow(null); mode = 'jogo'; for (let i = 0; i < 9000; i++) reap(i % W, 100 + (i / W | 0), 1); save()"); const s = J.guarda.get('almas-do-trigal-2'); assert(!/selo/.test(s)); const K = await abrir({ chave, save: s }); assert.strictEqual(K.roda('G.souls'), J.roda('G.souls'));
    for (const f of [o => { o.souls = 1e15; }, o => { o.souls = o.total = 1e15; }, o => { o.souls = o.total = o.campo.almas = 5e7; }, o => { o.souls = o.total = o.campo.almas = 2e6; }, o => { o.souls = o.total + 5000; }, o => { o.campo.ouro = o.st.ouro = 5000; }, o => { o.sem = 40; }, o => { o.sem = 1e4; }, o => { o.ciclo = 3; }, o => { for (const k of ['feixe', 'ritmo', 'raio', 'alma']) o.lv[k] = 8; }, o => { o.raiz = { dobro: 8, bolsa: 6, toque: 6 }; }]) { const o = JSON.parse(s); f(o); const N = await abrir({ chave, save: JSON.stringify(o) }); assert.strictEqual(N.roda('G.souls'), 0, String(f)); assert(N.roda('recusou')); }
  },
  async 'selo: número impossível no meio do jogo não é salvo'() {
    const J = await abrir({ chave: 'x' }); J.roda("sow(null); mode = 'jogo'; save()"); const s = J.guarda.get('almas-do-trigal-2'); J.roda('G.souls = 1e15; save()'); assert.strictEqual(J.guarda.get('almas-do-trigal-2'), s); assert(J.roda('recarregou === true')); assert.throws(() => J.roda("'use strict'; NO.feixe.f = () => 1e9"));
  },
  async 'opinião: sem endereço o botão não aparece, e só https entra'() {
    const J = await abrir(); for (const u of ['', 'http://a.b/c', 'javascript:alert(1)', 'https://a.b/"x']) { assert.strictEqual(J.roda(`opiniao(${JSON.stringify(u)})`), false, u); assert.strictEqual(J.el('a-opiniao').hidden, true); } assert(J.roda("opiniao('https://exemplo.com/f')")); assert.strictEqual(J.el('a-opiniao2').hidden, false); assert.strictEqual(J.el('a-opiniao').href, 'https://exemplo.com/f'); assert(J.roda("OPINIAO === '' || /^https:/.test(OPINIAO)"));
  },
  'versão: o carimbo acompanha os arquivos, senão o celular não saberia que há novidade'() {
    const { calcula } = require('./versao.js'), d = path.join(__dirname, '..', 'v2'), v = calcula(), html = fs.readFileSync(d + '/index.html', 'utf8'); assert.strictEqual(JSON.parse(fs.readFileSync(d + '/versao.json', 'utf8')).v, v, 'rode node testes/versao.js antes de publicar'); assert(html.includes(`data-versao="${v}"`)); assert.strictEqual((html.match(new RegExp('\\?v=' + v + '"', 'g')) || []).length, 2);
  },
  'código: sem alert, sem onclick, chaves do CSS fechadas'() {
    const d = path.join(__dirname, '..', 'v2'), css = fs.readFileSync(d + '/style.css', 'utf8'), html = fs.readFileSync(d + '/index.html', 'utf8'), js = fs.readFileSync(d + '/../fonte/js/game.js', 'utf8'); let n = 0; for (const c of css) { if (c === '{') n++; if (c === '}') assert(--n >= 0, 'chave sobrando no CSS'); } assert.strictEqual(n, 0); assert(!/\son\w+\s*=/.test(html)); assert(!/\balert\(/.test(js));
    for (const m of js.matchAll(/(?:\$|on)\('([\w-]+)'(?:\)|,)/g)) { const i = m[1]; if (!/^(p-|b-$)/.test(i)) assert(html.includes(`id="${i}"`), 'o código usa #' + i + ', que não existe na página'); }
  }
};
// sem argumento, cada checagem roda no seu processo, algumas por vez; com um número, roda só aquela
const lista = Object.entries(casos), um = process.argv[2];
if (um !== undefined) (async () => { const [n, f] = lista[um], t = Date.now(); try { await f(); console.log(`ok     ${n} (${((Date.now() - t) / 1000).toFixed(1)} s)`); process.exit(0); } catch (e) { console.log('FALHOU ' + n + '\n       ' + e.stack.split('\n').slice(0, 4).join('\n       ')); process.exit(1); } })();
else { let i = 0, ruim = 0; const vez = async () => { while (i < lista.length) { const k = i++; await new Promise(r => require('child_process').execFile(process.execPath, [__filename, String(k)], (e, o, err) => { if (e) ruim++; console.log((o || 'FALHOU ' + lista[k][0] + '\n' + err).trimEnd()); r(); })); } }; Promise.all(Array.from({ length: Math.max(2, Math.min(6, require('os').cpus().length >> 1)) }, vez)).then(() => process.exit(ruim ? 1 : 0)); }
