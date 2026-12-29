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
  'código: sem alert, sem onclick, chaves do CSS fechadas'() {
    const d = path.join(__dirname, '..', 'v2'), css = fs.readFileSync(d + '/style.css', 'utf8'), html = fs.readFileSync(d + '/index.html', 'utf8'), js = fs.readFileSync(d + '/js/game.js', 'utf8'); let n = 0; for (const c of css) { if (c === '{') n++; if (c === '}') assert(--n >= 0, 'chave sobrando no CSS'); } assert.strictEqual(n, 0); assert(!/\son\w+\s*=/.test(html)); assert(!/\balert\(/.test(js));
    for (const m of js.matchAll(/(?:\$|on)\('([\w-]+)'(?:\)|,)/g)) { const i = m[1]; if (!/^(p-|b-$)/.test(i)) assert(html.includes(`id="${i}"`), 'o código usa #' + i + ', que não existe na página'); }
  }
};
(async () => { let ruim = 0; await Promise.all(Object.entries(casos).map(async ([n, f]) => { try { await f(); console.log('ok     ' + n); } catch (e) { ruim++; console.log('FALHOU ' + n + '\n       ' + e.stack.split('\n').slice(0, 4).join('\n       ')); } })); process.exit(ruim ? 1 : 0); })();
