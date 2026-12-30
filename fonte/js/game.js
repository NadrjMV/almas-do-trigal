'use strict';
const $ = i => document.getElementById(i), SAVE = 'almas-do-trigal-2';
const CHAVE = ''; // testes/monta.js põe a chave na versão publicada. Vazia (testes e versão do PC): nada é selado nem recusado
const OPINIAO = ''; // endereço do "O que achou do jogo?" (formulário, Discord...). Vazio: o botão não aparece
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const fmt = n => { n = Math.floor(n); return n < 1e5 ? n.toLocaleString(LOCAL) : n < 1e6 ? TX('{0} mil', (n / 1e3).toLocaleString(LOCAL, { maximumFractionDigits: 1 })) : n < 1e9 ? TX('{0} mi', (n / 1e6).toLocaleString(LOCAL, { maximumFractionDigits: 2 })) : TX('{0} bi', (n / 1e9).toLocaleString(LOCAL, { maximumFractionDigits: 2 })); };
const dec = (n, d = 1) => n.toLocaleString(LOCAL, { maximumFractionDigits: d }), pct = n => dec(n * 100) + '%';

// ---------- melhorias ----------
const IC = {
  foice: 'M9 21 18 6M18 6C14 3 8 4 4 9.500c4.500-2.500 8.500-2.500 12-.5', feixe: 'M12 21V9M8 21 9 11M16 21l-1-10M7 15h10M12 9c-2-2-2-4 0-6 2 2 2 4 0 6zM8 10C6 9 5 7 5.500 5 8 6 9 8 8 10zM16 10c2-1 3-3 2.500-5C16 6 15 8 16 10z',
  raio: 'M12 12m-2 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0M12 12m-6 0a6 6 0 1 0 12 0 6 6 0 1 0-12 0M12 1v3M12 20v3M1 12h3M20 12h3', ritmo: 'M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9', viva: 'M4 12c0-5 4-8 8-8s8 3 8 8-4 8-8 8M4 12l-2-3M4 12l3-2M12 8v4l3 2',
  passo: 'M8 3c2 0 3 3 2.500 6S9 13 7.500 13 5 11 5 8s1-5 3-5zM6 16h3v2a1.500 1.500 0 0 1-3 0zM16 7c2 0 3 2 3 5s-1 5-2.500 5S14 16 13.500 13 14 7 16 7zM15 20h3v1a1.500 1.500 0 0 1-3 0z', alma: 'M12 2c2 4 6 6 6 11a6 6 0 0 1-3 5c1 2 0 3-2 4 .5-2-1-2.500-2-3.500C7 18 6 16 6 13.500 6 9 10.500 7 12 2zM10 13v1M14 13v1', ouro: 'M12 22V11M12 11c-3-2-3-6 0-9 3 3 3 7 0 9zM4 6l2 1M20 6l-2 1M3 12h3M18 12h3',
  sol: 'M12 12m-4 0a4 4 0 1 0 8 0 4 4 0 1 0-8 0M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2', cogu: 'M3 11c0-5 4-8 9-8s9 3 9 8c-5 2-13 2-18 0zM10 12.500V20c0 1 4 1 4 0v-7.500M8 7h.01M13 6h.01M16 9h.01', dado: 'M3 11c0-5 4-8 9-8s9 3 9 8c-5 2-13 2-18 0zM12 15v6M9 18h6', larg: 'M12 9c-3 0-4 1-4 3s8 2 8 0-1-3-4-3zM11 13v4h2v-4M5 5C2 9 2 15 5 19M19 5c3 4 3 10 0 14', cadeia: 'M6 7m-3 0a3 3 0 1 0 6 0 3 3 0 1 0-6 0M18 9m-2 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0M12 18m-3 0a3 3 0 1 0 6 0 3 3 0 1 0-6 0M9 7l7 1.500M8 10l3 5M17 11l-3 5',
  rato: 'M3 16c0-6 5-9 10-9 5 0 8 4 8 9H3zM7 8a2.500 2.500 0 1 1 3-1M6 12h.01M3 16l-1 1M21 16c2 1 1 4-2 4h-6', ninho: 'M3 15c2 5 16 5 18 0M3 15c4 2 14 2 18 0M6 14c0-3 5-3 5 0M12 14c0-4 6-4 6 0M9 9c0-3 5-3 5 0', dente: 'M7 3c-3 2-3 7-1 11 1 3 1 7 2.500 7S10 15 12 15s2 6 3.500 6 1.500-4 2.500-7c2-4 2-9-1-11-2-1-3 .5-5 .5S9 2 7 3z', papel: 'M6 3h9l4 4v14H6zM15 3v4h4M9 11h7M9 15h5', semente: 'M12 21c-5-3-6-9 0-18 6 9 5 15 0 18zM12 21v-9',
  corvo: 'M2 9c4-1 6 0 8 3 1-5 5-8 12-8-3 2-4 4-5 7-1 4-4 6-8 6l-4 3 1-4C4 15 4 11 2 9z', bando: 'M2 8c3-1 4 0 5 2 1-2 2-3 5-2M12 15c3-1 4 0 5 2 1-2 2-3 5-2M11 4c2-1 3 0 4 1.500C16 4 17 3 19 4', bico: 'M4 8c6-5 13-3 16 4-5-1-8 0-10 3-3 0-6-2-6-7zM9 9h.01', vento: 'M2 9h12c4 0 4-6 0-6-2 0-3 1-3 2.500M2 13h17c4 0 4 6 0 6-2 0-3-1-3-2.500M2 17h8', folego: 'M2 7h9c3 0 3-4 0-4M2 11h16M2 15h13c4 0 4 6 0 6M20 9l2 2-2 2'
};
const svg = k => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[k].replace(/\.500/g, '.5')}"/></svg>`;
const NOS = [
  { id: 'feixe', pai: '', x: 435, y: 445, ic: 'feixe', n: 'Braçada', d: 'Mais espigas a cada golpe da foice.', c: 12, g: 2.35, max: 10, f: l => [3, 5, 8, 12, 18, 27, 40, 58, 82, 115, 160][l], t: v => TX('{0} espigas', v) },
  { id: 'ritmo', pai: '', x: 560, y: 445, ic: 'ritmo', n: 'Mão leve', d: 'A foice volta mais depressa.', c: 18, g: 2.05, max: 10, f: l => .62 * .86 ** l, t: v => TX('{0} s por golpe', dec(v, 2)) },
  { id: 'raio', pai: 'feixe', x: 385, y: 320, ic: 'raio', n: 'Alcance', d: 'O círculo da foice cresce.', c: 30, g: 2.1, max: 10, f: l => .7 + .21 * l, t: v => TX('{0} m de raio', dec(v, 2)) },
  { id: 'alma', pai: 'feixe', x: 495, y: 320, ic: 'alma', n: 'Almas densas', d: 'Cada espiga guarda mais almas.', c: 120, g: 2.9, max: 8, f: l => 1 + l, t: v => TX(v > 1 ? '{0} almas por espiga' : '{0} alma por espiga', v) },
  { id: 'viva', pai: 'ritmo', x: 600, y: 320, ic: 'viva', n: 'Foice viva', d: 'Ela ceifa sozinha onde você olhar.', c: 450, g: 1, max: 1, f: l => l, t: v => TX(v ? 'Sem segurar o botão' : 'Só enquanto segura') },
{ id: 'passo', pai: '', x: 400, y: 552, ic: 'passo', n: 'Passo manso', d: 'Caminhe mais rápido entre as fileiras.', c: 40, g: 2.4, max: 5, f: l => 3.2 + .85 * l, t: v => TX('{0} m por segundo', dec(v, 2)) },
  { id: 'ouro', cap: 1, pai: 'alma', x: 495, y: 200, ic: 'ouro', n: 'Espigas douradas', d: 'Algumas espigas brilham e valem 15 vezes mais.', c: 380, g: 2.6, max: 6, f: l => .003 * l, t: v => v ? TX('{0} das espigas', pct(v)) : TX('Nenhuma') },
  { id: 'hora', pai: 'ouro', x: 495, y: 85, ic: 'sol', n: 'Hora dourada', d: 'Poder: por alguns segundos, tudo vale o triplo.', c: 2600, g: 2.3, max: 5, f: l => l ? 10 + 3 * l : 0, t: v => v ? TX('{0} s de duração', v) : TX('Fechado') },
  { id: 'esporo', pai: '', x: 310, y: 520, ic: 'cogu', n: 'Esporos', d: 'Reação em cadeia: a espiga que você corta pode infectar as vizinhas.', c: 150, g: 1, max: 1, f: l => l, t: v => TX(v ? 'Ativo' : 'Fechado') },
  { id: 'chance', pai: 'esporo', x: 185, y: 470, ic: 'dado', n: 'Virulência', d: 'Chance de uma espiga ceifada soltar esporos.', c: 110, g: 1.9, max: 10, f: l => .04 + .026 * l, t: v => TX('{0} de chance', pct(v)) },
  { id: 'nuvem', pai: 'esporo', x: 275, y: 390, ic: 'larg', n: 'Nuvem', d: 'O veneno alcança mais longe.', c: 140, g: 1.95, max: 10, f: l => .8 + .22 * l, t: v => TX('{0} m de raio', dec(v, 2)) },
  { id: 'cadeia', pai: 'nuvem', x: 175, y: 310, ic: 'cadeia', n: 'Contágio', d: 'Uma nuvem pode dar origem a outra, e a outra.', c: 700, g: 2.5, max: 6, f: l => .13 * l, t: v => TX('{0} de seguir adiante', pct(v)) },
  { id: 'rato', cap: 1, pai: '', x: 715, y: 530, ic: 'rato', n: 'Ratos', d: 'Correm nos seus calcanhares e roem o que estiver em volta. Só trabalham enquanto você anda.', c: 160, g: 1, max: 1, f: l => l, t: v => TX(v ? 'Seguindo você' : 'Fechado') },
  { id: 'ninho', pai: 'rato', x: 812, y: 452, ic: 'ninho', n: 'Ninhada', d: 'Mais ratos na sua sombra.', c: 130, g: 1.8, max: 8, f: l => 3 + 3 * l, t: v => TX('{0} ratos', v) },
  { id: 'dente', pai: 'rato', x: 872, y: 546, ic: 'dente', n: 'Dentes', d: 'Cada mordida leva um tufo maior.', c: 170, g: 1.9, max: 7, f: l => .42 + .13 * l, t: v => TX('{0} m por mordida', dec(v, 2)) },
  { id: 'corvo', cap: 2, pai: '', x: 745, y: 405, ic: 'corvo', n: 'Corvos', d: 'Caçam longe de você: vão atrás das sobras que ficaram isoladas pelo campo.', c: 420, g: 1, max: 1, f: l => l, t: v => TX(v ? 'Caçando sobras' : 'Fechado') },
  { id: 'bando', pai: 'corvo', x: 835, y: 310, ic: 'bando', n: 'Bando', d: 'Mais corvos no céu.', c: 380, g: 1.8, max: 8, f: l => 3 + 3 * l, t: v => TX('{0} corvos', v) },
  { id: 'bico', pai: 'corvo', x: 905, y: 372, ic: 'bico', n: 'Bico largo', d: 'Cada mergulho leva mais trigo.', c: 420, g: 1.9, max: 8, f: l => .6 + .2 * l, t: v => TX('{0} m por mergulho', dec(v, 2)) },
  { id: 'vento', cap: 3, pai: 'viva', x: 640, y: 195, ic: 'vento', n: 'Vendaval', d: 'Poder: abre um corredor longo na direção em que você olha.', c: 1400, g: 1, max: 1, f: l => l, t: v => TX(v ? 'Ativo' : 'Fechado') },
  { id: 'folego', pai: 'vento', x: 720, y: 85, ic: 'folego', n: 'Fôlego', d: 'O vendaval vai mais longe e volta antes.', c: 1100, g: 2.2, max: 6, f: l => l, t: v => TX('{0} m, a cada {1} s', 16 + v * 4, 45 - v * 5) }
];
NOS.forEach(verte);
const NO = Object.fromEntries(NOS.map(n => [n.id, n]));

// ---------- estado ----------
let G = { souls: 0, total: 0, season: 0, ciclo: 0, lv: {}, sem: 0, raiz: {}, papeis: [], time: 0, cut: 0, seen: {}, opt: { m: .8, f: .8, giro: 1, qual: 'auto', fps: 1 }, st: { ouro: 0, campos: 0, reacao: 0 }, campo: {}, diario: [], foice: 0, fim: 0, clima: 0, achados: {}, rota: null };
const CARO = 2; // as melhorias encarecem por ano no mesmo passo em que as almas dobram
// do ano 2 em diante os últimos níveis pesam mais, para o campo durar: [preço geral, aumento por nível]
const PESOS = [[1, 1], [2.2, 1.17], [3.6, 1.18], [6, 1.19]], custo = (o, n, l) => { const p = PESOS[Math.min(o.ciclo, 3)]; return Math.round(n.c * (n.pai || n.max === 1 ? 1.6 : 1.25) * (n.g * 1.24 * (n.max > 1 ? p[1] : 1)) ** l * p[0] * (1 - .06 * (o.raiz.barato || 0)) * CARO ** o.ciclo); };
const L = id => G.lv[id] || 0, Z = id => G.raiz[id] || 0,
  val = id => NO[id].f(L(id)) + (id === 'feixe' ? Z('toque') * 2 : id === 'ouro' ? Z('brilho') * .003 : 0) * 1 || 0,
  cost = n => custo(G, n, L(n.id)), mult = () => (1 + .5 * Z('dobro')) * 2 ** G.ciclo;

// ---------- capítulos ----------
const CAPS = [
  { t: 'O roçado', p: 'Um pedaço de terra redondo, do tamanho de uma lembrança.', novo: 'Foice e esporos', m: [0, 8, 31], s: (x, z) => Math.hypot(x, z - 8) < 25 + Math.sin(Math.atan2(x, z) * 5) * 1.2 },
  { t: 'A faixa do rio', p: 'O trigo segue o caminho de um rio que secou.', novo: 'Ratos e espigas douradas', s: (x, z) => Math.abs(x - 14 * Math.sin(z * .07)) < 17 && z < 46 && z > -53 },
  { t: 'Os anéis', p: 'Alguém plantou em círculos. Alguém andou em círculos.', novo: 'Corvos', s: (x, z) => { const r = Math.hypot(x, z); return r < 53 && (r + 2) % 11 > 2; } },
  { t: 'As ilhas', p: 'Na névoa, cada moita parece a última.', novo: 'Vendaval', s: (x, z) => { const i = Math.round(x / 18), j = Math.round(z / 18), h = Math.sin(i * 12.9 + j * 78.2) * 43758.5; const q = h - Math.floor(h); return Math.hypot(x - i * 18 - (q - .5) * 5, z - j * 18 - (q * 7 % 1 - .5) * 5) < 7 + q * 2.6; } },
  { t: 'O trigal inteiro', p: 'Do moinho à porteira, tudo de uma vez.', novo: 'Todas as habilidades', s: () => true }
];
const cap = () => CAPS[G.season];
// cada ano soma uma mudança às anteriores
const ANOS = [
  { t: '', novo: '', p: '' },
  { t: 'As flores', novo: 'flores nascem onde você ceifou, e entre elas o passo fica mais leve', p: 'Onde a foice passou, alguma coisa resolveu brotar.' },
  { t: 'As almas no vento', novo: 'almas soltas vagam pelo campo, chegue perto para recolher', p: 'Algumas almas não vieram com você. Ainda estão por aí.' },
  { t: 'As folhas velhas', novo: 'uma espiga dourada leva as vizinhas com ela', p: 'As árvores envelheceram, e nenhuma parece se importar.' },
  { t: 'O campo se refaz', novo: 'a luz não vai mais embora, e o campo se entrega mais cedo', p: 'O verde voltou sem pedir licença.' }
];
const ano = () => ANOS[Math.min(G.ciclo, 4)], FIM_EM = () => G.ciclo >= 4 ? .10 : .05;
const FOICES = [
  { n: 'Foice de sempre', como: 'Sua desde o começo', ok: () => true, lam: [1, 1, 1], cabo: [1, 1, 1], bri: 0 },
  { n: 'Ferro antigo', como: 'Ceife 100 mil espigas', ok: () => G.cut >= 1e5, lam: [.62, .40, .30], cabo: [.62, .60, .62], bri: 0 },
  { n: 'Madeira e bronze', como: 'Ceife 100 espigas douradas', ok: () => G.st.ouro >= 100, lam: [1.45, .88, .38], cabo: [1.7, 1.15, .75], bri: 0 },
  { n: 'Prata lunar', como: 'Termine Os anéis', ok: () => G.ciclo > 0 || G.season > 2 || (G.season === 2 && !!G.pago), lam: [.95, 1.18, 1.55], cabo: [.75, .85, 1.15], bri: .03 },
  { n: 'Foice das memórias', como: 'Leia os sete papéis e sente no banco no fim do ano', ok: () => G.fim && G.papeis.length === PAPEIS.length, lam: [.70, 1.35, 1.20], cabo: [1.5, 1.4, 1.25], bri: .13 },
  { n: 'Foice dos achados', como: 'Encontre os cinco achados', ok: () => TODOS.every(k => G.achados[k]), lam: [1.55, 1.12, .55], cabo: [.55, .95, .75], bri: .09 }
];
// o tempo que faz em cada campo: muda o jeito de colher, nunca castiga
const CLIMAS = [
  null,
  { n: 'Neblina baixa', r: 'Só se vê de perto, com mais almas soltas', p: 'Neblina baixa. Só se vê de perto, e as almas soltas acendem no caminho.' },
  { n: 'Trigo molhado', r: 'Foice mais lenta, almas em dobro', p: 'Trigo molhado. A foice pesa mais, e cada alma vale o dobro.' },
  { n: 'Noite de vaga-lumes', r: 'As luzes levam a cantos dourados', p: 'Noite de vaga-lumes. Siga as luzes: elas conhecem um canto dourado.' },
  { n: 'Vento forte', r: 'O golpe a favor dele abre um corredor', p: 'Vento forte. Ceife a favor dele e o golpe vai mais longe.' }
];
// encontros raros: no máximo um por campo, e nenhum se perde por demora
const ACHADOS = {
  espiga: { n: 'A espiga gigante', b: 'Passou da altura do espantalho.\nNinguém teve coragem de colher antes de você.', m: 'Ela secou em pé, amarrada ao espantalho.', sinal: 'Algo alto brilha no meio do trigo', dica: 'Mais alta que você, brilha de longe', onde: [0, 1, 2, 3, 4] },
  cervo: { n: 'O cervo', b: 'Ele veio porque você ficou parado.\nFoi embora sem fazer barulho.', m: 'De vez em quando ele volta para ver você trabalhar.', sinal: 'Há rastros de cervo na terra', dica: 'Foge de quem anda, chega perto de quem espera', onde: [0, 1, 2, 3, 4] },
  porta: { n: 'O celeiro aberto', b: 'Alguém deixou a lamparina acesa.\nO café ainda estava morno.', m: 'A janela do celeiro ficou acesa.', sinal: 'Alguém acendeu uma luz no celeiro', dica: 'Uma luz onde sempre houve porta fechada', onde: [0, 1, 3, 4] },
  circulo: { n: 'O desenho no trigo', b: 'De dentro não se entende.\nDe cima, parece um convite.', m: 'Alguém repetiu o desenho na parede do celeiro.', sinal: 'Um desenho que só se vê de cima', dica: 'Só se enxerga de cima, no mapa', onde: [0, 4] },
  piano: { n: 'O piano no campo', b: 'Afinado, no meio do nada.\nA música que toca aqui veio dele.', m: 'Agora ele fica ao lado do celeiro. Chegue perto e ele toca.', sinal: 'Uma música vem de longe', dica: 'Um móvel que não devia estar ali', onde: [0, 1, 2, 3, 4] }
};
const PORTA = { x: BARN.x + 9 * Math.sin(.42), z: BARN.z + 9 * Math.cos(.42) }, VENTO = [.8645, .5026], TODOS = Object.keys(ACHADOS);
const PAPEIS = [
  { c: 0, x: -7.4, z: 4.2, t: 'Pregado perto do espantalho', b: 'Vesti nele a sua camisa azul.\nDe longe, no fim da tarde, eu ainda aceno.' },
  { c: 1, x: 4.2, z: -10, t: 'Letra apressada', b: 'O rio foi embora numa terça.\nO trigo cresceu assim mesmo, seguindo a curva,\ncomo quem não foi avisado.' },
  { c: 2, x: 16.6, z: -18.2, t: 'Na frente do celeiro', b: 'Quarenta sacas e nenhuma pesa como devia.\nQuando encosto o ouvido, parece gente dormindo.' },
  { c: 2, x: -42, z: 18, t: 'Papel dobrado muitas vezes', b: 'Contei os anéis: um por ano.\nParei de contar quando percebi\nque havia mais anéis do que anos.' },
  { c: 3, x: 36, z: 18, t: 'Úmido de névoa', b: 'Perguntei de quem eram as pegadas.\nServiram direitinho nas minhas botas.' },
  { c: 3, x: -36, z: -50, t: 'Escrito a lápis', b: 'Quem planta pede para ficar.\nQuem colhe deixa ir.\nEu só aprendi a primeira parte.' },
  { c: 4, x: 2, z: -48, t: 'O último, sem assinatura', b: 'Se você chegou até aqui com a foice na mão,\nentão eu finalmente aprendi.\nPode soltar.' }
];
const RAIZES = [
  { id: 'bolsa', n: 'Bolso cheio', ic: 'alma', d: 'Comece cada campo já com almas.', c: 2, i: 2, max: 6, t: l => l ? TX('{0} almas no começo', fmt(60 * 3.2 ** (l - 1))) : TX('Começa sem almas') },
  { id: 'dobro', n: 'Colheita rica', ic: 'ouro', d: 'Toda alma vale mais, para sempre.', c: 3, i: 2, max: 8, t: l => l ? TX('+{0}% por espiga', l * 50) : TX('Nada ainda') },
  { id: 'toque', n: 'Mão antiga', ic: 'feixe', d: 'Mais espigas por golpe desde o primeiro.', c: 2, i: 2, max: 6, t: l => l ? TX('+{0} por golpe', l * 2) : TX('Nada ainda') },
  { id: 'pressa', n: 'Pés que lembram', ic: 'passo', d: 'Caminhe mais rápido em qualquer campo.', c: 2, i: 1, max: 5, t: l => l ? TX('+{0}% de velocidade', l * 14) : TX('Nada ainda') },
  { id: 'barato', n: 'Boa vizinhança', ic: 'semente', d: 'Todas as melhorias custam menos.', c: 3, i: 2, max: 7, t: l => l ? TX('-{0}% no preço', l * 6) : TX('Nada ainda') },
  { id: 'brilho', n: 'Olho de ouro', ic: 'sol', d: 'Espigas douradas nascem em todo campo.', c: 4, i: 2, max: 5, t: l => l ? TX('{0} das espigas', pct(l * .003)) : TX('Nada ainda') },
  { id: 'mofo', n: 'Esporos de herança', ic: 'cogu', d: 'Comece todo campo com os Esporos abertos.', c: 5, i: 0, max: 1, t: l => TX(l ? 'Já nascem abertos' : 'Precisa comprar a cada campo') },
  { id: 'viva', n: 'Foice desperta', ic: 'viva', d: 'Comece todo campo com a Foice viva.', c: 6, i: 0, max: 1, t: l => TX(l ? 'Já nasce desperta' : 'Precisa comprar a cada campo') }
];
for (const t of [CAPS, ANOS, FOICES, CLIMAS, Object.values(ACHADOS), PAPEIS, RAIZES]) t.forEach(verte);
const rcost = r => r.c + r.i * Z(r.id), POR = 4; // 1 semente a cada POR melhorias compradas no campo
const SAFRAS = () => G.ciclo ? 2 : 1, falta = () => (G.campo.safra || 0) + 1 < SAFRAS() && !G.pago, ouro = () => val('ouro') * (G.campo.safra ? 2 : 1) + (G.campo.safra ? .003 : 0);
const compras = () => NOS.reduce((a, n) => a + L(n.id), 0) - Z('mofo') - Z('viva'), ganho = () => ({ campo: 4 + G.season, melhorias: Math.floor(compras() / POR), rota: G.campo.bonus || 0 });
const PRECISA = n => (n.cap || 0) > G.season && !G.ciclo;
const open = n => !PRECISA(n) && (!n.pai || L(n.pai) > 0);
const kind = new Uint8Array(TOTAL); // 0 viva, 1 ceifada, 2 murcha, 3 sem espiga
let now = 0, alive = 0, planted = 1, shown = 0, growAt = -99, dim = 0, dimTo = 1, mode = 'capa', hourT = 0, coolV = 0, coolH = 0, ending = 0;
const H0 = new Float32Array(TOTAL); let mood = 0, near = null, back = 'jogo', view = 'melhorias', standT = 0;
const rats = [], trail = [];
const pl = { x: 0, z: 27, yaw: -.12, pitch: -.12, vx: 0, vz: 0, bob: 0 };
const inp = { olhar: -.16, touch: matchMedia('(pointer:coarse)').matches, hold: false, mexeu: 0, semTrava: 0, solto: -9, keys: {}, jx: 0, jz: 0 };
const aim = { x: 0, z: 22, on: 0 }; let swing = 0, swingAge = 9, swingSide = 1;
let adeus = 0, finalT = 0, aurora = 0, foto = 0, zoom = 1, raj = 0, evT = 100, chuva = 0, estrela = null, bando2 = 0; const soltas = [], borbo = [], enxame = { x: 0, z: 20, r: 0 }; let bicho = null, festa = 0, livre = 0;
const spores = [], waves = [], parts = [], crows = [], deco = [];

// ---------- o que a fazenda guarda dos achados ----------
const doCeleiro = (x, z) => { const c = Math.cos(.42), s = Math.sin(.42); return { x: BARN.x + x * c + z * s, z: BARN.z - x * s + z * c }; }, PIANO = doCeleiro(3.7, 8.05);
const marca = k => { const g = G.achados[k], A = G.campo.achado; return !!g && (A?.k !== k || (g.n > 1 && (k === 'espiga' || k === 'circulo'))); }; // aparece a partir do campo seguinte
let visita = null, visitaT = 60, tocou = -99;
function marcas(dt) {
  const joga = (mode === 'jogo' && !foto) || mode === 'banco'; if (joga && marca('piano') && now - tocou > 75 && Math.hypot(pl.x - PIANO.x, pl.z - PIANO.z) < 3.2) { tocou = now; Snd.piano(); }
  if (!marca('cervo') || bicho) { visita = null; return; }
  if (!visita) { if (joga && (visitaT -= dt) < 0) { const a = pl.yaw + (Math.random() < .5 ? 2.5 : -2.5); visita = { x: clamp(pl.x + Math.sin(a) * 34, -HALF, HALF), z: clamp(pl.z - Math.cos(a) * 34, -HALF, HALF), yaw: 0, sp: 0, ph: 0, t: 0, lado: Math.random() < .5 ? .55 : -.55 }; } return; }
  if (mode === 'arvore' || mode === 'papel') return;
  const b = visita, dx = pl.x - b.x, dz = pl.z - b.z, q = Math.hypot(dx, dz); b.t += dt; if (b.t < 55 && q < 5 && Math.hypot(pl.vx, pl.vz) > .8) b.t = 55; let gx = 0, gz = 0, s = 0;
  if (b.t < 55) { const e = mode === 'banco' ? 7 : 12; gx = pl.x + Math.sin(pl.yaw + b.lado) * e - b.x; gz = pl.z - Math.cos(pl.yaw + b.lado) * e - b.z; const d = Math.hypot(gx, gz); if (d > (b.sp > .4 ? 1.5 : 5)) s = d > 12 ? 5.5 : 2.2; }
  else { gx = -dx; gz = -dz; s = 6; if (q > 62) { visita = null; visitaT = 150 + Math.random() * 150; return; } }
  anda(b, dt, gx, gz, s, dx, dz, q);
}
function anda(b, dt, gx, gz, s, dx, dz, q) { // passo do cervo, comum ao achado e à visita
  b.sp = lerp(b.sp, s, 1 - Math.exp(-dt * 5)); const a = s ? Math.atan2(gx, -gz) : q < 30 ? Math.atan2(dx, -dz) : b.yaw, dy = ((a - b.yaw + 9.4248) % 6.2832 + 6.2832) % 6.2832 - 3.1416; b.yaw += clamp(dy * 4, -3.5, 3.5) * dt; b.x += Math.sin(b.yaw) * b.sp * dt; b.z -= Math.cos(b.yaw) * b.sp * dt; b.ph += dt * (2 + b.sp * 1.5);
  for (const [o, r] of [[BARN, 8.8], [MILL, 4], [BANCO, 1.8]]) { const x = b.x - o.x, z = b.z - o.z, l = Math.hypot(x, z) || 1; if (l < r) { b.x = o.x + x / l * r; b.z = o.z + z / l * r; } }
}

const forma2 = (x, z) => cap().s(x, z) && !hole(x, z), pend = () => G.campo.achado && !G.campo.achado.ok ? G.campo.achado : null;
function lugar(d0, d1, folga = 1) { // um ponto dentro do trigo, a uma distância boa da chegada
  for (let i = 0; i < 400; i++) { const x = (Math.random() * 2 - 1) * (HALF - 7), z = (Math.random() * 2 - 1) * (HALF - 7), d = Math.hypot(x, z - 27); if (d < d0 || d > d1 || !forma2(x, z) || Math.hypot(x - BANCO.x, z - BANCO.z) < 8 || Math.hypot(x - BARN.x, z - BARN.z) < 11 || Math.hypot(x - MILL.x, z - MILL.z) < 7) continue; if ([[1, 0], [-1, 0], [0, 1], [0, -1]].every(([a, b]) => forma2(x + a * folga, z + b * folga))) return { x, z }; } return null;
}
const risco = (x, z) => { const d = Math.hypot(x, z); if (Math.abs(d - 7.4) < .75 || d < 1.7) return true; for (let i = 0; i < 3; i++) { const a = i * 2.0944 + .5, e = Math.hypot(x - Math.sin(a) * 7.4, z - Math.cos(a) * 7.4); if (e < 2.5) return e > 1.1; const l = x * Math.sin(a) + z * Math.cos(a); if (l > 0 && l < 7.4 && Math.abs(x * Math.cos(a) - z * Math.sin(a)) < .45) return true; } return false; };
function caminhos(cap) { // as duas opções do próximo campo; no máximo uma traz achado, e a outra compensa com sementes
  const o = [1, 2, 3, 4].filter(c => c !== G.clima), pega = () => o.splice(Math.random() * o.length | 0, 1)[0], r = [pega(), Math.random() < .15 ? 0 : pega()].map(c => ({ c, a: '', s: 0 }));
  if (Math.random() > .55 && (G.seen.vazio || 0) < 1) G.seen.vazio = 1;
  else { G.seen.vazio = 0; const k = TODOS.filter(k => ACHADOS[k].onde.includes(cap) && k !== G.seen.ultimo).flatMap(k => G.achados[k] ? [k] : [k, k, k]), i = Math.random() < .5 ? 0 : 1; r[i].a = k[Math.random() * k.length | 0]; r[1 - i].s = 2; } return r;
}
function sorteia(r) { // põe no campo o caminho escolhido
  G.clima = r?.c || 0; if (!r) return; G.campo.bonus = r.s;
  if (r.a) { const k = r.a, p = k === 'porta' ? PORTA : lugar(14, 40, k === 'circulo' ? 9 : k === 'piano' ? 2 : .8); if (p) { G.seen.ultimo = k; G.campo.achado = { k, x: p.x, z: p.z, ok: 0 }; } }
}
function chegada() { // o que não vai para o arquivo salvo recomeça junto com o campo
  const A = pend(); chuva = G.clima === 2 ? Infinity : 0; visita = null; visitaT = 45 + Math.random() * 70; bicho = A?.k === 'cervo' ? { x: A.x, z: A.z, yaw: 0, st: 0, t: 0, sp: 0, ph: 0 } : null; Object.assign(enxame, { x: pl.x + Math.sin(pl.yaw) * 5, z: pl.z - Math.cos(pl.yaw) * 5, r: 0 }); festa = 0;
}
function encontrou() {
  const A = pend(); if (!A) return; A.ok = 1; const k = A.k, D = ACHADOS[k], g = G.achados[k], v = Math.round(planted * .03 * val('alma') * mult()), n = g ? 1 : 3; G.achados[k] = g ? { n: g.n + 1, ano: g.ano } : { n: 1, ano: G.ciclo };
  G.souls += v; G.total += v; G.campo.almas = (G.campo.almas || 0) + v; G.sem += n; if (!g) G.seen.marca = k; for (let i = 0; i < 26; i++) soul(A.x + Math.random() * 3 - 1.5, A.z + Math.random() * 3 - 1.5, i * .05, i % 3 === 0);
  if (k === 'piano') Snd.piano(); else Snd.bell(); letreiro(D.n, D.b.replace('\n', ' '), TX('+{0} almas e {1}', fmt(v), n > 1 ? TX('{0} sementes', n) : TX('1 semente'))); save();
}
function achadoStep(dt) {
  const A = pend(), d = A ? Math.hypot(A.x - pl.x, A.z - pl.z) : 99, joga = mode === 'jogo' && !foto;
  if (A && joga && now - growAt > 2 && A.k !== 'cervo' && A.k !== 'espiga' && d < { porta: 5.5, circulo: 2, piano: 2.6 }[A.k]) encontrou();
  if (bicho && mode !== 'arvore') { const b = bicho, dx = pl.x - b.x, dz = pl.z - b.z, q = Math.hypot(dx, dz), v = Math.hypot(pl.vx, pl.vz); b.t += dt; livre = v < .5 ? livre + dt : 0; let gx = 0, gz = 0, s = 0;
    if (b.st === 0) { if (v > .8 && q < 10) { let m = -1; for (let i = 0; i < 12; i++) { const a = Math.random() * 6.283, x = b.x + Math.sin(a) * 17, z = b.z + Math.cos(a) * 17, e = Math.hypot(x - pl.x, z - pl.z); if (Math.abs(x) < HALF - 3 && Math.abs(z) < HALF - 3 && e > m) { m = e; b.gx = x; b.gz = z; } } if (m > 0) { b.st = 1; b.t = 0; } } else if (livre > 1.1 && q < 42) { if (q < 3) { if (joga && A) { A.x = b.x; A.z = b.z; encontrou(); b.st = 2; b.t = 0; } } else { gx = dx; gz = dz; s = q > 14 ? 4.2 : 2; } } }
    else if (b.st === 1) { gx = b.gx - b.x; gz = b.gz - b.z; s = 9; if (Math.hypot(gx, gz) < 1 || b.t > 4) { b.st = 0; b.t = 0; } }
    else if (b.t > 5) { gx = b.x - pl.x; gz = b.z - pl.z; s = 7; if (q > 75) bicho = null; }
    anda(b, dt, gx, gz, s, dx, dz, q); }
  if (G.clima === 3 && mode !== 'capa') { // vaga-lumes: sempre um pouco à frente, na direção do canto dourado
    if ((enxame.r -= dt) < 0) { enxame.r = .6; const c = G.campo.canto, n = c?.n || 0; let q = 0; if (c && !c.fim) around(c.x, c.z, c.on ? 4.2 : 3, () => q++); if (!c || (!c.fim && q < (c.on ? 12 : 60))) { let m = 90, z = null; if (n < 3) for (let i = 0; i < 24; i++) { const x = (Math.random() * 2 - 1) * (HALF - 5), y = (Math.random() * 2 - 1) * (HALF - 5), e = Math.hypot(x - pl.x, y - pl.z); if (e < 14 || e > 60) continue; let k = 0; around(x, y, 3, () => k++); if (k > m) { m = k; z = { x, z: y }; } } festa = 0; G.campo.canto = z ? { ...z, on: 0, n: n + (c?.on ? 1 : 0), fim: 0 } : { x: 0, z: 0, on: 0, n, fim: 1 }; } }
    const c = G.campo.canto; if (c && !c.fim) { const dx = c.x - pl.x, dz = c.z - pl.z, q = Math.hypot(dx, dz) || 1, k = Math.min(q, 6.5), e = 1 - Math.exp(-dt * 1.7); enxame.x = lerp(enxame.x, pl.x + dx / q * k, e); enxame.z = lerp(enxame.z, pl.z + dz / q * k, e); if (q < 5.5 && !c.on && joga) { c.on = 1; Snd.gold(); } festa = lerp(festa, c.on ? 4.2 : 0, 1 - Math.exp(-dt * 1.5)); } }
}
const dourado = (x, z) => festa > .1 && Math.hypot(x - G.campo.canto.x, z - G.campo.canto.z) < festa;
function objetos() {
  const A = G.campo.achado, o = []; if (A?.k === 'porta') o.push(['porta', null]); if (A?.k === 'piano') o.push(['piano', M.mul(M.tr(A.x, hgt(A.x, A.z), A.z), M.ry(Math.atan2(-A.x, 27 - A.z)))]);
  if (marca('porta')) o.push(['janela', null]); if (marca('circulo')) o.push(['desenho', null]); if (marca('espiga')) o.push(['seca', null]); if (G.fim) o.push(['lampiao', null]); if (marca('piano')) o.push(['piano', M.mul(M.tr(PIANO.x, hgt(PIANO.x, PIANO.z), PIANO.z), M.ry(.42))]);
  for (const b of [bicho, visita]) if (b) { const m = Math.min(1, b.sp / 5); o.push(['cervo', M.mul(M.mul(M.tr(b.x, hgt(b.x, b.z) + Math.abs(Math.sin(b.ph * .6)) * .28 * m, b.z), M.ry(-b.yaw)), M.rx(Math.sin(b.ph * 1.2) * .11 * m))]); } return o;
}
function hole(x, z) { // clareiras: celeiro, moinho, espantalho, ponto de partida e a trilha até a porteira
  const near = (o, k = 1) => Math.hypot(x - o.x, z - o.z) < o.r * k; const c = Math.cos(.42), s = Math.sin(.42), dx = x - BARN.x, dz = z - BARN.z, bx = dx * c - dz * s, bz = dx * s + dz * c;
  return (Math.abs(bx) < 5.5 && bz > -7.4 && bz < 9.6) || near(MILL, .78) || Math.hypot(x + 9, z - 6) < .8 || Math.hypot(x, z - 27) < 1.7 || (z > 27 && Math.abs(x - Math.sin(z * .16 - 4.3) * 1.5) < .85) || Math.hypot(x - 22, z + 22) < 2.4 || Math.hypot(x - BANCO.x, z - BANCO.z) < BANCO.r || (G.campo.achado?.k === 'piano' && Math.hypot(x - G.campo.achado.x, z - G.campo.achado.z) < 1.9) || PAPEIS.some(p => p.c === G.season && Math.hypot(x - p.x, z - p.z) < .75);
}
function sow(saved) {
  if (!H0[0]) for (let i = 0; i < TOTAL; i++) H0[i] = R.iA[i * 4 + 3];
  alive = planted = 0; R.chunkAlive.fill(0); const forma = cap().s, A = G.campo.achado, circ = A?.k === 'circulo' ? A : null; const r = rng(4242);
  for (let cz = 0; cz < W; cz++) for (let cx = 0; cx < W; cx++) { const c = cz * W + cx, i = R.idx(cx, cz), x = R.iA[i * 4], z = R.iA[i * 4 + 1]; const q = r(), g = !forma(x, z), d = !g && circ && Math.hypot(x - A.x, z - A.z) < 11 && risco(x - A.x, z - A.z), h = g || d || hole(x, z) || q < .035; let k = h ? 3 : saved ? saved[c] : 0; const tuft = g && q > .45 && !(Math.hypot(x - BANCO.x, z - BANCO.z) < 1.4 || Math.hypot(x - BARN.x, z - BARN.z) < 8 || Math.hypot(x - MILL.x, z - MILL.z) < 3.2); R.iA[i * 4 + 3] = h ? (tuft ? H0[i] * .5 : d ? H0[i] : 0) : H0[i]; if (!h) planted++; if (k === 3 && !h) k = 0; kind[c] = k; if (!k) { alive++; R.chunkAlive[i >> 8]++; } R.setState(i, -99, g ? 3 : h ? 1 : k, cx, cz); }
  if (A?.k === 'espiga') { const cx = cellOf(A.x), cz = cellOf(A.z), c = cz * W + cx, i = R.idx(cx, cz); if (!kind[c]) { alive--; R.chunkAlive[i >> 8]--; } if (kind[c] < 3) planted--; kind[c] = 3; R.iA[i * 4 + 3] = 3.6; R.setState(i, -99, A.ok ? 1 : 0, cx, cz); if (!A.ok) R.chunkAlive[i >> 8]++; }
  R.markAll();
}
function rebrota() { // do ano 2 em diante o campo nasce mais uma vez, em volta de você
  G.campo.safra = (G.campo.safra || 0) + 1; ending = 0; spores.length = waves.length = 0; G.campo.canto = null; sow(null); growAt = now; Snd.season(G.season); letreiro(TX('O trigo rebrotou'), TX('A luz voltou com ele, e a cor já é outra.'), TX('Última safra deste campo, com mais espigas douradas')); save();
}
const cellOf = v => (v + HALF) / CELL | 0;
// visita as espigas vivas num raio
function around(x, z, r, fn) {
  const x0 = Math.max(0, cellOf(x - r) - 1), x1 = Math.min(W - 1, cellOf(x + r) + 1), z0 = Math.max(0, cellOf(z - r) - 1), z1 = Math.min(W - 1, cellOf(z + r) + 1);
  for (let cz = z0; cz <= z1; cz++) for (let cx = x0; cx <= x1; cx++) { const c = cz * W + cx; if (kind[c]) continue; const i = R.idx(cx, cz) * 4, a = R.iA[i], b = R.iA[i + 1], d = Math.hypot(a - x, b - z); if (d <= r) fn(cx, cz, d, a, b, i); }
}
let gained = 0;
function reap(cx, cz, k, delay = 0) {
  const c = cz * W + cx; if (kind[c]) return; kind[c] = k; const i = R.idx(cx, cz), x = R.iA[i * 4], z = R.iA[i * 4 + 1], sorte = R.iA[i * 4 + 2] < ouro(), gold = sorte || dourado(x, z);
  R.setState(i, now + delay, k, cx, cz); R.chunkAlive[i >> 8]--; alive--; G.cut++; G.campo.cut = (G.campo.cut || 0) + 1;
  const v = val('alma') * mult() * (gold ? 15 : 1) * (now < hourT ? 3 : 1) * (G.clima === 2 ? 2 : 1); G.souls += v; G.total += v; G.campo.almas = (G.campo.almas || 0) + v; gained++;
  if (gold) { Snd.gold(); G.st.ouro++; G.campo.ouro = (G.campo.ouro || 0) + 1; if (sorte && G.ciclo >= 3) around(x, z, 1.2, (a, b, d) => reap(a, b, 1, delay + .15 + d * .2)); } const load = parts.length / 1500; if (gold || Math.random() > load) soul(x, z, delay + (k === 2 ? .5 : .2), gold);
  if (k === 1 && Math.random() < .5 - load) for (let j = 0; j < 2; j++) parts.push({ k: 2, t: -delay, l: 1 + Math.random() * .6, x, y: hgt(x, z) + .75, z, vx: (Math.random() - .5) * 1.6, vy: 1 + Math.random() * 1.2, vz: (Math.random() - .5) * 1.6, s: .02 + Math.random() * .022 });
}
function soul(x, z, d, gold) { parts.push({ k: 0, t: -d, l: 1.5 + Math.random() * .7, x, y: hgt(x, z) + .8, z, a: Math.random() * 6.28, s: gold ? .10 : .055 + Math.random() * .025, gold }); }
function burst(x, z, gen, r = { n: 0 }) { spores.push({ x, z, at: now + .30 + Math.random() * .2, gen, r }); }
function sporeStep() {
  for (let n = 0; n < spores.length && n < 400; n++) { const s = spores[n]; if (s.at > now) continue; spores.splice(n--, 1); const r = val('nuvem'); let hit = 0, far = null;
    around(s.x, s.z, r, (cx, cz, d, x, z) => { if (Math.random() < .25 * d / r) return; reap(cx, cz, 2, d * .28); hit++; if (d > r * .55 && Math.random() < .3) far = [x, z]; });
    if (!hit) continue; s.r.n += hit; if (s.r.n > G.st.reacao) G.st.reacao = s.r.n; Snd.spore(); const y = hgt(s.x, s.z);
    if (parts.length < 1700) for (let j = 0; j < 9; j++) { const a = Math.random() * 6.28, q = Math.random() * r; parts.push({ k: 1, t: -Math.random() * .2, l: 1.7 + Math.random() * .9, x: s.x + Math.cos(a) * q * .4, y: y + .5 + Math.random() * .4, z: s.z + Math.sin(a) * q * .4, vx: Math.cos(a) * q * .55, vy: .35 + Math.random() * .3, vz: Math.sin(a) * q * .55, s: .28 + r * .16 }); }
    if (far && s.gen < 14 && Math.random() < val('cadeia')) burst(far[0], far[1], s.gen + 1, s.r); }
}
let venta = 0;
function doSwing() {
  const r = val('raio'), list = [], A = pend(); if (A?.k === 'espiga' && now - growAt > 2 && Math.hypot(A.x - aim.x, A.z - aim.z) < r + .7) { const cx = cellOf(A.x), cz = cellOf(A.z), i = R.idx(cx, cz); R.setState(i, now + .1, 1, cx, cz); R.chunkAlive[i >> 8]--; encontrou(); swingAge = 0; swingSide = -swingSide; Snd.cut(1); return true; } around(aim.x, aim.z, r, (cx, cz, d, x, z) => list.push([d, cx, cz, x, z])); if (!list.length) return false;
  list.sort((a, b) => a[0] - b[0]); const n = Math.min(val('feixe'), list.length), sp = L('esporo') ? val('chance') : 0; let bursts = 0;
  for (let i = 0; i < n; i++) { const [, cx, cz, x, z] = list[i]; reap(cx, cz, 1, .10 + i * .004); if (bursts < 6 && Math.random() < sp) { bursts++; burst(x, z, 0); } }
  if (G.clima === 4 && now > venta) { const dx = aim.x - pl.x, dz = aim.z - pl.z; if ((dx * VENTO[0] + dz * VENTO[1]) / (Math.hypot(dx, dz) || 1) > .6) { venta = now + .9; waves.push({ x: aim.x - VENTO[0] * r, z: aim.z - VENTO[1] * r, yaw: Math.atan2(VENTO[0], -VENTO[1]), half: .3, r: .6, p: .3, max: 5 + r * 2.4, a: .5, k: .5 }); Snd.rajada(); } }
  swingAge = 0; swingSide = -swingSide; Snd.cut(n); G.seen.cut = (G.seen.cut || 0) + 1; return true;
}
function ratStep(dt) { // só roem enquanto você anda
  const want = L('rato') ? val('ninho') : 0, sp = Math.hypot(pl.vx, pl.vz), go = sp > .6 && mode === 'jogo'; if (!want) return;
  if (!trail.length || Math.hypot(trail[0][0] - pl.x, trail[0][1] - pl.z) > .5) { trail.unshift([pl.x, pl.z]); if (trail.length > 16) trail.pop(); }
  while (rats.length < want) rats.push({ x: pl.x + Math.random() * 3 - 1.5, z: pl.z + 2, yaw: 0, t: 0, has: 0, tx: 0, tz: 0, ph: Math.random() * 9, sp: 0 });
  if (mode === 'banco') { rats.forEach((r, i) => { // ficam ao lado do banco, fora da vista do campo
    const l = i % 2 ? 1 : -1, tx = BANCO.x + l * (2.3 + (i >> 1) % 5 * .55), tz = BANCO.z + .5 - (i % 3) * .55, dx = tx - r.x, dz = tz - r.z, d = Math.hypot(dx, dz); r.has = 0; r.t = 0; if (d > .15) { r.sp = Math.min(4, 1 + d * 2); r.ph += dt * r.sp * 5; r.yaw = Math.atan2(dx, -dz); const k = Math.min(1, r.sp * dt / d); r.x += dx * k; r.z += dz * k; } else { r.sp = 0; r.yaw = lerp(r.yaw, l * .25, Math.min(1, dt * 3)); } }); return; }
  const bite = val('dente');
  for (const r of rats) { r.t -= dt; r.ph += dt * r.sp * 5;
    if (r.t <= 0) { r.t = .5 + Math.random() * .4; r.has = 0; const p = trail[Math.random() * Math.min(trail.length, 9) | 0]; if (go) for (let k = 0; k < 10; k++) { const a = Math.random() * 6.28, d = 1 + Math.random() * 3.4, cx = cellOf(p[0] + Math.cos(a) * d), cz = cellOf(p[1] + Math.sin(a) * d); if (cx < 0 || cz < 0 || cx >= W || cz >= W || kind[cz * W + cx]) continue; const i = R.idx(cx, cz) * 4; r.tx = R.iA[i]; r.tz = R.iA[i + 1]; r.has = 1; r.t = 2; break; } if (!r.has) { const a = Math.random() * 6.28; r.tx = p[0] + Math.cos(a) * 1.7; r.tz = p[1] + Math.sin(a) * 1.7; } }
    const dx = r.tx - r.x, dz = r.tz - r.z, d = Math.hypot(dx, dz); if (d > 14) { r.x = pl.x - Math.sin(pl.yaw) * 3; r.z = pl.z + Math.cos(pl.yaw) * 3; r.t = 0; continue; }
    if (d < .3) { if (r.has) { let n = 0; around(r.tx, r.tz, bite, (cx, cz, q) => { reap(cx, cz, 1, q * .1); n++; }); if (n) Snd.nibble(); r.has = 0; r.t = .12 + Math.random() * .15; } r.sp = lerp(r.sp, 0, Math.min(1, dt * 10)); }
    else { r.sp = lerp(r.sp, Math.min(3 + val('passo') * 1.25, d * 6), Math.min(1, dt * 7)); r.yaw = Math.atan2(dx, -dz); r.x += dx / d * r.sp * dt; r.z += dz / d * r.sp * dt; } }
}
function crowStep(dt) {
  const want = L('corvo') ? val('bando') : 0; while (crows.length < want) { const a = Math.random() * 6.28; crows.push({ x: pl.x + Math.cos(a) * 30, y: 12, z: pl.z + Math.sin(a) * 30, yaw: a, pitch: 0, bank: 0, ph: Math.random() * 6, st: 0, t: Math.random() * 3, tx: 0, tz: 0, sp: 7 }); }
  for (const c of crows) { c.t -= dt; let gx, gy, gz;
    if (c.st === 0) { gx = pl.x + Math.cos(now * .35 + c.ph) * 13 - c.x + Math.sin(pl.yaw) * 14; gz = pl.z + Math.sin(now * .35 + c.ph) * 13 - c.z - Math.cos(pl.yaw) * 14; gy = hgt(c.x, c.z) + 5 + Math.sin(c.ph * 3) * 2 - c.y;
      if (c.t < 0) { let best = 1e9; for (let k = 0; k < 46; k++) { const cx = Math.random() * W | 0, cz = Math.random() * W | 0; if (kind[cz * W + cx]) continue; const i = R.idx(cx, cz), x = R.iA[i * 4], z = R.iA[i * 4 + 1], q = R.chunkAlive[i >> 8] + Math.hypot(x - c.x, z - c.z) * 1.5 + (Math.hypot(x - pl.x, z - pl.z) < 7 ? 200 : 0); if (q < best) { best = q; c.tx = x; c.tz = z; c.st = 1; } } if (!c.st) c.t = .3; } }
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
  for (let i = waves.length - 1; i >= 0; i--) { const w = waves[i]; w.r += dt * 11; w.a = sstep(w.max, w.max * .6, w.r) * sstep(.5, 2, w.r) * (w.k || 1); if (w.r > w.max) { waves.splice(i, 1); continue; }
    const p = w.p; w.p = w.r - .5; around(w.x, w.z, w.p, (cx, cz, d, x, z) => { if (d < p - .4) return; const a = Math.atan2(x - w.x, -(z - w.z)); const q = Math.abs(((a - w.yaw + 9.4248) % 6.2832 + 6.2832) % 6.2832 - 3.1416); if (q < w.half) reap(cx, cz, 1, 0); }); }
}
function recolhe(s) { const v = val('alma') * mult() * 40; G.souls += v; G.total += v; G.campo.almas = (G.campo.almas || 0) + v; Snd.gold(); for (let i = 0; i < 9; i++) soul(s.x + Math.random() - .5, s.z + Math.random() - .5, i * .05, false); }
function natureza(dt) { // surpresas raras, sem aviso e sem recompensa
  const play = mode === 'jogo' || mode === 'banco'; raj = lerp(raj, G.clima === 4 ? .62 + .25 * Math.sin(now * .55) : 0, 1 - Math.exp(-dt * .38)); achadoStep(dt); marcas(dt);
  if (play && (evT -= dt) < 0) { evT = 180 + Math.random() * 180; const noite = G.season === 2 || G.season === 4, o = ['revoada', 'rajada', 'chuva', noite ? 'estrela' : 'borboletas']; evento(o[Math.random() * 4 | 0]); }
  if (chuva > 0) { chuva -= dt; if (chuva <= 0) Snd.chuva(0); const f = Math.min(1, chuva / 4); for (let i = 0; i < 9 && parts.length < 1500; i++) if (Math.random() < f) { const a = Math.random() * 6.28, d = 1.5 + Math.random() * 15; parts.push({ k: 4, t: 0, l: .75, x: pl.x + Math.cos(a) * d, y: pl.y + 6, z: pl.z + Math.sin(a) * d, s: .22 }); } }
  if (estrela) { const e = estrela; e.t += dt; const u = e.t / 1.5; if (u > 1) estrela = null; else for (let i = 0; i < 3; i++) { const q = u - i * dt / 4.5; parts.push({ k: 5, t: 0, l: .7, x: e.x + e.dx * q, y: e.y - 26 * q, z: e.z + e.dz * q, s: .75 * Math.sin(Math.PI * Math.max(0, q)) + .1 }); } }
  for (let i = borbo.length - 1; i >= 0; i--) { const b = borbo[i]; if ((b.t += dt) > 45) borbo.splice(i, 1); }
  if ((G.ciclo >= 3 || G.clima === 4) && parts.length < 1400 && Math.random() < dt * (G.clima === 4 ? 16 : 5)) parts.push({ k: 3, t: 0, l: 7, x: pl.x + Math.random() * 30 - 18, y: pl.y + 3 + Math.random() * 3, z: pl.z + Math.random() * 30 - 17, a: Math.random() * 6, s: .05 + Math.random() * .03 });
  if ((G.ciclo >= 2 || G.clima === 1) && alive) { while (soltas.length < (G.clima === 1 ? 9 : 5)) { const a = Math.random() * 6.28, d = 14 + Math.random() * 26; soltas.push({ x: clamp(pl.x + Math.cos(a) * d, -HALF, HALF), z: clamp(pl.z + Math.sin(a) * d, -HALF, HALF), a, t: 0 }); }
    for (let i = soltas.length - 1; i >= 0; i--) { const s = soltas[i]; s.t += dt; s.x += (.55 + Math.sin(s.t * .5 + s.a) * .5) * dt; s.z += (.3 + Math.cos(s.t * .4 + s.a) * .5) * dt; const d = Math.hypot(s.x - pl.x, s.z - pl.z); if (mode === 'jogo' && !foto && d < 2.4) { recolhe(s); soltas.splice(i, 1); } else if (d > 60 || Math.abs(s.x) > HALF + 4 || Math.abs(s.z) > HALF + 4) soltas.splice(i, 1); } } else soltas.length = 0;
}
function evento(n) {
  if (n === 'revoada') bando2 = now; else if (n === 'rajada') { raj = 1.5; Snd.rajada(); } else if (n === 'chuva') { if (G.clima !== 2) chuva = 28; Snd.chuva(1); }
  else if (n === 'estrela') { const a = pl.yaw + Math.random() * .8 - .4, x = pl.x + Math.sin(a) * 150, z = pl.z - Math.cos(a) * 150, l = Math.random() < .5 ? -1 : 1; estrela = { t: 0, x: x - Math.cos(a) * 45 * l, y: 78, z: z - Math.sin(a) * 45 * l, dx: Math.cos(a) * 90 * l, dz: Math.sin(a) * 90 * l }; }
  else for (let i = 0; i < 5; i++) borbo.push({ t: -i, a: Math.random() * 6, c: i % 3 });
}
function partStep(dt) {
  const c = R.cam, tx = c.e[0] + c.f[0] * .9 - c.u[0] * .55 - c.r[0] * .3, ty = c.e[1] + c.f[1] * .9 - c.u[1] * .55, tz = c.e[2] + c.f[2] * .9 - c.u[2] * .55 - c.r[2] * .3; let n = 0; const d = R.pd;
  for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; p.t += dt; if (p.t < 0) continue; const u = p.t / p.l; if (u >= 1) { parts[i] = parts[parts.length - 1]; parts.pop(); continue; }
    let x = p.x, y = p.y, z = p.z, s = p.s, r, g, b, a = 0;
    if (p.k > 2) { const f = Math.min(1, u * 8) * Math.min(1, (1 - u) * 4);
      if (p.k === 3) { p.x += (.9 + raj * 5 + Math.sin(p.t * 1.7 + p.a) * .6) * dt; p.z += (.4 + raj * 2.9 + Math.cos(p.t * 1.3 + p.a) * .5) * dt; p.y = Math.max(hgt(p.x, p.z) + .06, p.y - (.55 + .25 * Math.sin(p.t * 2 + p.a)) * dt); x = p.x; y = p.y; z = p.z; r = .62 * f; g = .25 * f; b = .05 * f; a = f; }
      else if (p.k === 4) { p.y -= 9.5 * dt; y = p.y; r = .20 * f; g = .24 * f; b = .29 * f; a = .12 * f; }
      else { r = 1.6 * (1 - u) ** 2; g = 1.9 * (1 - u) ** 2; b = 2.3 * (1 - u) ** 2; } }
    else if (p.k === 0) { const e = sstep(.35, 1, u) ** 1.6, sw = (1 - e) * .28 * Math.min(1, u * 3); y += Math.sqrt(u) * 1.5; x += Math.cos(p.a + u * 7) * sw; z += Math.sin(p.a + u * 7) * sw; x = lerp(x, tx, e); y = lerp(y, ty, e); z = lerp(z, tz, e); s *= 1 - .55 * e; const f = Math.min(1, u * 6) * (1 - sstep(.9, 1, u)) * (G.clima === 1 ? 1.5 : .9);[r, g, b] = p.gold ? [2.2 * f, 1.4 * f, .4 * f] : [.30 * f, .95 * f, .82 * f]; }
    else { p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; if (p.k === 1) { p.vx *= 1 - dt * 1.6; p.vz *= 1 - dt * 1.6; s *= .5 + u; const f = Math.min(1, u * 5) * (1 - u) * .24; r = .17 * f; g = .07 * f; b = .16 * f; a = .55 * f; } else { p.vy -= dt * 3.2; const f = 1 - u; r = .85 * f; g = .52 * f; b = .13 * f; a = f; } }
    if (n < R.PMAX) { d.set([x, y, z, s, r, g, b, a, p.k], n++ * 9); } }
  for (const s of soltas) if (n < R.PMAX - 8) { const f = Math.min(1, s.t) * (.75 + .25 * Math.sin(now * 2 + s.a)); d.set([s.x, hgt(s.x, s.z) + 1.35 + Math.sin(now * .9 + s.a) * .18, s.z, .30, .34 * f, 1.05 * f, .9 * f, 0, 0], n++ * 9); }
  if (G.clima === 3 && G.campo.canto && !G.campo.canto.fim && mode !== 'capa') for (let i = 0; i < 22 && n < R.PMAX - 1; i++) { const a = i * 2.4 + now * (.35 + (i % 5) * .09), q = .3 + (i % 7) * .22 + festa * .45 * (i % 3) / 2, x = enxame.x + Math.cos(a) * q, z = enxame.z + Math.sin(a * 1.2) * q, f = .35 + .65 * Math.max(0, Math.sin(now * 2.1 + i * 1.9)); d.set([x, hgt(x, z) + 1.25 + Math.sin(now * .8 + i) * .38, z, .085, 1.25 * f, 1.5 * f, .32 * f, 0, 0], n++ * 9); }
  for (const b of borbo) if (b.t > 0 && n < R.PMAX - 1) { const q = b.t * .55 + b.a, r = 2.2 + Math.sin(b.t * .4 + b.a) * .8, f = Math.min(1, b.t, (45 - b.t) / 3), x = pl.x + Math.sin(pl.yaw) * 2.4 + Math.cos(q) * r, z = pl.z - Math.cos(pl.yaw) * 2.4 + Math.sin(q * 1.3) * r; d.set([x, hgt(x, z) + 1.35 + Math.sin(b.t * 2.3 + b.a) * .3, z, .065, ...[[.95, .85, .6], [.95, .5, .15], [.65, .55, .95]][b.c].map(v => v * f), f, 6], n++ * 9); }
  return n;
}
function birdsData() { // aves distantes + corvos
  if (!deco.length) for (let i = 0; i < 11; i++) deco.push([Math.random() * 6, 5 + Math.random() * 9, Math.random() * 5]);
  let n = 0; const b = R.bd; for (const [a, r, h] of deco) { const q = now * .11 + a * .25, x = 34 + Math.cos(q) * 34 + Math.cos(a * 3) * r, z = -62 + Math.sin(q) * 20 + Math.sin(a * 5) * r; b.set([x, 23 + h + Math.sin(now * .5 + a), z, Math.atan2(-Math.sin(q) * 34, -Math.cos(q) * 20), Math.sin(now * 7 + a * 9) * .6 + .1, .2, 1.1, 0], n++ * 8); }
  const rv = now - bando2; if (bando2 && rv < 26) for (let i = 0; i < 19; i++) { const s = Math.abs(i - 9), u = rv * 6.5 - 80; b.set([u - s * 2.1, 21 + Math.sin(now + i) * .5, -22 + (i - 9) * 1.7 + u * .15, 1.72, Math.sin(now * 8 + i) * .6 + .1, 0, .9, 0], n++ * 8); }
  for (const p of PAPEIS) if (p.c === G.season && !G.papeis.includes(PAPEIS.indexOf(p)) && Math.random() < .05 && parts.length < 1500 && Math.hypot(p.x - pl.x, p.z - pl.z) < 45) parts.push({ k: 2, t: 0, l: 2.2, x: p.x + Math.random() * .5 - .25, y: hgt(p.x, p.z) + 1.5, z: p.z + Math.random() * .5 - .25, vx: 0, vy: 3.6, vz: 0, s: .035 });
  for (const c of crows) if (n < 64) b.set([c.x, c.y, c.z, c.yaw, c.fl, c.bank, .62, c.pitch], n++ * 8); return n;
}

// ---------- quadro ----------
function step(dt) {
  now += dt; const play = mode === 'jogo';
  if (play) {
    G.time += dt; G.campo.t = (G.campo.t || 0) + dt; const K = inp.keys; let mx = (K.KeyD || K.ArrowRight ? 1 : 0) - (K.KeyA || K.ArrowLeft ? 1 : 0) + inp.jx, mz = (K.KeyW || K.ArrowUp ? 1 : 0) - (K.KeyS || K.ArrowDown ? 1 : 0) + inp.jz; const l = Math.hypot(mx, mz); if (l > 1) { mx /= l; mz /= l; }
    let turn = (K.KeyE ? 1 : 0) - (K.KeyQ ? 1 : 0); inp.turn = lerp(inp.turn || 0, turn, 1 - Math.exp(-dt * 6)); pl.yaw += inp.turn * dt * 1.35 * G.opt.giro;
    pl.pitch = inp.touch ? lerp(pl.pitch, inp.olhar, 1 - Math.exp(-dt * 22)) : inp.olhar;
    const pc = cellOf(pl.z) * W + cellOf(pl.x), v = val('passo') * (1 + .14 * Z('pressa')) * (G.ciclo && (kind[pc] === 1 || kind[pc] === 2) ? 1.15 : 1), c = Math.cos(pl.yaw), s = Math.sin(pl.yaw), k = 1 - Math.exp(-dt * 7); pl.vx = lerp(pl.vx, (c * mx + s * mz) * v, k); pl.vz = lerp(pl.vz, (s * mx - c * mz) * v, k); pl.x += pl.vx * dt; pl.z += pl.vz * dt;
    if (l > .1) G.seen.walk = (G.seen.walk || 0) + dt; const B = HALF + 2; pl.x = clamp(pl.x, -B, B); pl.z = clamp(pl.z, -B, B);
    for (const [o, r] of [[BARN, 8.4], [MILL, 3.7], ...(G.campo.achado?.k === 'piano' ? [[G.campo.achado, 1.35]] : []), ...(marca('piano') ? [[PIANO, 1.2]] : [])]) { const dx = pl.x - o.x, dz = pl.z - o.z, d = Math.hypot(dx, dz); if (d < r) { pl.x = o.x + dx / d * r; pl.z = o.z + dz / d * r; } }
    near = null; if (Math.hypot(pl.x - BANCO.x, pl.z - BANCO.z) < 3) near = 'banco'; const pi = PAPEIS.findIndex((p, i) => p.c === G.season && !G.papeis.includes(i) && Math.hypot(p.x - pl.x, p.z - pl.z) < 2.3); if (pi >= 0 && !foto) { leu(pi); return; }
    const sp = Math.hypot(pl.vx, pl.vz); pl.bob += dt * (1.2 + sp * 1.55);
    const cam = R.cam; if (cam.vp) { const ny = inp.touch ? .3 : .12, d = V.norm([0, 1, 2].map(i => cam.f[i] - cam.u[i] * ny * cam.tan[1])); const h = pl.y - hgt(pl.x, pl.z) - .55; let q = d[1] < -.02 ? h / -d[1] : 99; let ax = d[0] * q, az = d[2] * q; const m = Math.hypot(ax, az) || 1, mm = 5.5 + val('raio'); if (m > mm) { ax *= mm / m; az *= mm / m; } const e = 1 - Math.exp(-dt * 18); aim.x = lerp(aim.x, pl.x + ax, e); aim.z = lerp(aim.z, pl.z + az, e); }
    swing -= dt; if (swing <= 0 && !foto && now - growAt > 2.4 && (inp.hold || L('viva'))) swing = doSwing() ? val('ritmo') * (G.clima === 2 ? 1.35 : 1) : .05;
    if (alive <= planted * FIM_EM() && !ending) { ending = now; Snd.bell(); }
    if (ending) { const r = (now - ending) * 24; around(pl.x, pl.z, r, (cx, cz) => reap(cx, cz, 1, Math.random() * .3)); if (!alive && !foto && now - ending > 4.2 && falta()) rebrota(); else if (!alive && !foto && now - ending > 5) { if (G.season === CAPS.length - 1 && !G.fim) adeus = 1; else if (!pend()) { if (now - ending > 5 + (G.campo.achado ? 4 : 0)) finish(); } } }
  } else if (mode === 'banco') { const k = 1 - Math.exp(-dt * 1.6); pl.x = lerp(pl.x, BANCO.x, k); pl.z = lerp(pl.z, BANCO.z - .15, k); if (inp.mexeu) pl.pitch = inp.olhar; else { pl.yaw = lerp(pl.yaw, Math.sin(now * .05) * .22 - .05, k * .6); inp.olhar = pl.pitch = lerp(pl.pitch, .06, k * .6); } pl.vx = pl.vz = 0; standT += dt; if (adeus) despedida(dt); }
  else if (mode === 'capa') { pl.yaw = -.12 + Math.sin(now * .06) * .10; }
  natureza(dt); sporeStep(); ratStep(dt); crowStep(dt); waveStep(dt); swingAge += dt; gained = 0;
  aim.on = lerp(aim.on, play && !foto && !adeus ? 1 : 0, 1 - Math.exp(-dt * 4)); dim = clamp(dim + Math.sign(dimTo - dim) * dt * .9, Math.min(dim, dimTo), Math.max(dim, dimTo));
  shown = Math.abs(G.souls - shown) < 1 ? G.souls : lerp(shown, G.souls, 1 - Math.exp(-dt * 6));
}
function scytheM() {
  const per = Math.min(.5, Math.max(.2, val('ritmo'))), u = clamp(swingAge / per, 0, 1), a = Math.sin(u * Math.PI) * (1 - u * .25), tw = calm ? 0 : 1, by = Math.sin(pl.bob * 2) * .012 * tw, bx = Math.cos(pl.bob) * .014 * tw, rs = lerp(-.55, 0, aim.on);
  return M.mul(M.mul(M.tr(.66 - a * .55 + bx, -1.72 + by + rs - a * .06, -1.05 - a * .30), M.ry(-.25 + a * 1.05)), M.mul(M.rz(-.06 + a * .42), M.rx(-.34 - a * .38)));
}
function tempo2(p) { // o tempo do campo por cima das cores da estação
  const c = G.clima, m = (a, k) => a.map((v, i) => v * k[i]), cinza = (a, t, k = 1) => { const l = a[0] * .3 + a[1] * .5 + a[2] * .2; return a.map((v, i) => lerp(v, l * [.92, 1, 1.12][i], t) * k); };
  if (c === 1) return { ...p, fogD: Math.max(.034, p.fogD), nev: .9, sunC: m(p.sunC, [.72, .74, .80]) };
  if (c === 2) return { ...p, sunC: cinza(p.sunC, .55, .62), amb: cinza(p.amb, .3, 1.05), fog: cinza(p.fog, .6, .72), fogD: p.fogD * 1.9, zen: cinza(p.zen, .5, 1), hor: cinza(p.hor, .6, .72), glow: m(p.glow, [.4, .42, .45]), cl: cinza(p.cl, .6, .62), cs: cinza(p.cs, .5, .9), cov: p.cov - .045, soil: m(p.soil, [.55, .58, .66]), nev: .22 };
  if (c === 3) { const q = blendPal(p, SEASONS[2], G.season === 2 ? 0 : .97); q.ecl = 0; q.night = Math.max(q.night, .9); return q; } return p;
}
let claro = 0;
function luz(ja) {
  const alvo = (1 - alive / planted) ** 1.25; claro = ja ? alvo : lerp(claro, alvo, .3); mood = claro; const seco = mood; mood *= (G.ciclo >= 4 ? .35 : 1) * (1 - aurora * .85); const p = tempo2(SEASONS[G.season]), q = blendPal(p, dusk(p), mood * .9);
  if (G.campo.safra) { const t = (a, k) => a.map((v, i) => v * k[i]); q.w1 = t(q.w1, [1.15, .46, .60]); q.w2 = t(q.w2, [1.10, .57, .60]); q.w3 = t(q.w3, [1.08, .72, .72]); q.stem = t(q.stem, [1.15, .80, .75]); } // a segunda safra nasce acobreada
  if (aurora) { q.ecl = p.ecl * (1 - aurora); q.night *= 1 - aurora; for (const k of ['sunC', 'amb']) q[k] = q[k].map((v, i) => v * lerp(1, [1.25, 1.55, 1.7][i], aurora)); }
  if (G.ciclo >= 3) q.tree = q.tree.map((v, i) => v * [2.5, .95, .6][i]); if (G.ciclo >= 4) q.soil = q.soil.map((v, i) => lerp(v, q.g2[i], seco * .75)); R.setPal(q); Snd.mood(mood); Snd.chuva(chuva > 0 ? 1 : 0);
}
const FALAS = [[3, 'O vento passa e não encontra nada para curvar.'], [11, 'Daqui dá para ver o espantalho. Ele ainda acena.'], [19, 'Você acena de volta.'], [27, '']];
function despedida(dt) { // o fim do primeiro ano: só sentar e olhar
  finalT += dt; const u = finalT, todos = G.papeis.length === PAPEIS.length; aurora = sstep(14, 32, u); if (palT > .1) palT = .1;
  let t = ''; for (const [a, s] of FALAS) if (u > a && u < a + 6.6) t = TX(s || (todos ? 'Pode soltar.' : 'Ainda há papéis no campo. Ele espera.')); const e = $('fala'); if (t && e.textContent !== t) e.textContent = t; e.classList.toggle('ve', !!t); if (u > 36) encerrar();
}
function encerrar() { G.fim = G.ciclo + 1; adeus = 0; $('fala').classList.remove('ve'); finish(); }
function levantar() { inp.olhar = clamp(pl.pitch, inp.touch ? -.62 : -1.5, inp.touch ? .30 : 1.5); if (!adeus) show('jogo'); else if (finalT > 4) encerrar(); }
function ratsData() { let n = 0; for (const r of rats) if (n < 64) R.rd.set([r.x, hgt(r.x, r.z) + Math.abs(Math.sin(r.ph)) * .05 * Math.min(1, r.sp), r.z, r.yaw + Math.sin(r.ph * .5) * .15, 0, 0, .62, 0], n++ * 8); return n; }
let last = 0, uiT = 0, palT = 0;
function render(dt) {
  pl.y = lerp(pl.y ?? 2, hgt(pl.x, pl.z) + (mode === 'banco' ? 1.28 : 1.72), 1 - Math.exp(-dt * (mode === 'banco' ? 1.6 : 9))); const sp = Math.hypot(pl.vx, pl.vz) / 4;
  if ((palT -= dt) < 0) { palT = .5; luz(); }
  const n = partStep(dt), hr = sstep(0, 1, hourT - now) * sstep(0, 1, now - (hourT - (val('hora') || 1)));
  R.frame({ t: now, dt, eye: [pl.x, pl.y + (calm ? 0 : Math.sin(pl.bob * 2) * .022 * (.35 + sp)), pl.z], yaw: pl.yaw, pitch: pl.pitch, aim: [aim.x, aim.z, val('raio'), aim.on], gold: ouro(), grow: growAt, birds: birdsData(), objs: objetos(), canto: festa > .1 ? [G.campo.canto.x, G.campo.canto.z, festa, 1] : [0, 0, 0, 0], parts: n, waves, rats: ratsData(), papers: PAPEIS.flatMap((p, i) => p.c === G.season && !G.papeis.includes(i) ? [M.mul(M.tr(p.x, hgt(p.x, p.z), p.z), M.ry(Math.atan2(pl.x - p.x, pl.z - p.z)))] : []), flor: G.ciclo ? Math.min(.22, .10 + .04 * (G.ciclo - 1)) : aurora * .13, raj, zoom: foto ? zoom : 1, foice: FOICES[G.foice] || FOICES[0], scythe: foto || mode === 'capa' || mode === 'fim' || mode === 'banco' ? null : scytheM(), dim: dim * dim, hour: hr || 0 });
}
const CELULAR = matchMedia('(pointer:coarse)').matches; let ultraFalhou = () => { }, meio = false;
// ---------- ritmo: média de blocos de 120 quadros jogados; o que acontece ao abrir e fechar menus não conta ----------
let media = 0, soma = 0, nq = 0, pula = 10, bons = 0, folga = 1200, subiu = false, partida = null, teto = 0, bom = 9;
function zeraRitmo() { media = soma = nq = bons = teto = 0; pula = 10; folga = 1200; subiu = false; partida = null; bom = 9; }
function medir(raw) {
  if (mode !== 'jogo') { pula = 10; return; } if (pula > 0) { pula--; return; } if (raw > .2) return;
  soma += raw; if (++nq < 120) return; media = soma / nq; soma = nq = 0; bom = Math.min(bom, media); if (G.opt.qual === 'auto' || G.opt.qual === '3') regula();
}
let quadros = 0, desde = 0;
function contador(ts) { // quadros do último segundo, debaixo do progresso
  if (mode !== 'jogo' || !G.opt.fps) { desde = 0; return; } if (!desde) { desde = ts; quadros = 0; return; } quadros++; if (ts - desde < 1000) return;
  $('fps').textContent = TX('{0} fps, nitidez {1}%', Math.round(quadros * 1000 / (ts - desde)), Math.round(R.scale * 100)); desde = ts; quadros = 0;
}
function menos() { // um degrau mais leve; falso quando já está no mais leve
  if (R.q > 2 || R.q < 2) { const p = R.q > 2 ? .12 : .14; if (R.scale > .65) { R.scale = Math.max(.64, R.scale - p); return true; } } // o Ultra só abre mão de resolução
  if (R.q > 2 && CELULAR && !R.leve) { R.leve = true; return true; } // último degrau no celular: espigas detalhadas só bem perto
  if (R.q > 2 || !R.q) return false; R.quality(R.q - 1); return true;
}
function regula() {
  const lim = R.q > 2 ? .0185 : .0235; if (teto) { if (media > lim && media < teto * 1.25) return; teto = 0; }
  if (media > lim) { bons = 0; if (subiu) { subiu = false; folga = Math.min(folga * 2, 20000); } partida ||= { m: media, q: R.q, s: R.scale }; if (menos() || partida.fim) return; partida.fim = true;
    if (media > partida.m * .9 && bom > lim) { R.quality(partida.q); R.scale = partida.s; R.leve = false; teto = partida.m; partida = null; } } // aliviar não adiantou: quem limita é o aparelho (economia de energia, por exemplo). Devolve a nitidez, a não ser que ele já tenha rodado liso nesta sessão
  else { partida = null; bons += 120; if (bons >= folga && R.scale < .99 && media < .0172) { R.scale = Math.min(1, R.scale + (R.q > 2 ? .12 : .14)); bons = 0; subiu = true; } } // sobrou folga: sobe um degrau; se pesar outra vez, espera o dobro
}
function loop(ts) {
  requestAnimationFrame(loop); if (!CELULAR && (mode === 'arvore' || mode === 'ajustes' || mode === 'papel') && (meio = !meio)) return; // atrás de um menu escurecido, metade dos quadros basta. No celular não: com a folga a placa baixa a velocidade e demora a voltar
  const raw = (ts - last) / 1000; last = ts; const dt = Math.min(.05, Math.max(.001, raw)); if (busy) return; step(dt); render(dt); if (R.ruim && R.q === 3) ultraFalhou(); if (mode === 'jogo' && !foto && !G.campo.foto && now - growAt > 7 && alive > planted * .5) retrato();
  if ((uiT -= dt) < 0) { uiT = .1; hud(); }
  medir(raw); contador(ts);
}

// ---------- interface ----------
const sobra = () => mode === 'jogo' && !foto && !alive && ending && !adeus && !!pend() && !falta() && now - ending > 5;
function hud() {
  const s = fmt(shown); if ($('n-almas').textContent !== s) $('n-almas').textContent = s; if (view === 'melhorias') $('n-almas2').textContent = fmt(G.souls);
  const p = ((G.campo.safra || 0) + 1 - alive / planted) / SAFRAS(); $('barra').firstElementChild.style.width = p * 100 + '%'; $('campo').textContent = TX('{0}% ceifado, {1}', (p * 100).toLocaleString(LOCAL, { minimumFractionDigits: 1, maximumFractionDigits: 1 }), (G.ciclo ? TX(G.campo.safra ? 'segunda safra' : 'primeira safra') : cap().t.toLowerCase()) + (G.clima ? ', ' + CLIMAS[G.clima].n.toLowerCase() : '')); mapa();
  const bb = $('b-banco'); bb.hidden = near !== 'banco' || mode !== 'jogo'; $('b-terminar').hidden = !sobra() || near === 'banco';
  const n = NOS.filter(can).length, d = $('dispo'); d.hidden = !n; d.textContent = n;
  let t = ''; if (mode === 'jogo') { if (!inp.touch && !preso() && !foto) t = inp.semTrava > 1 ? 'Segure o botão do mouse para ceifar e arraste para olhar' : 'Clique no campo para olhar em volta com o mouse'; else if (adeus) t = 'Não há mais nada a ceifar. O banco sob a árvore espera por você.'; else if ((G.seen.cut || 0) < 4) t = inp.touch ? 'Segure o dedo na tela para ceifar e arraste para olhar' : 'Segure o botão do mouse sobre o trigo para ceifar'; else if (n && !G.seen.buy) t = inp.touch ? 'Você já tem almas: toque em Melhorias' : 'Você já tem almas: aperte Tab e escolha uma melhoria'; else if ((G.seen.walk || 0) < 1.5) t = inp.touch ? 'Ande com o círculo à esquerda' : 'Ande com W A S D e olhe em volta com o mouse'; else if (sobra()) t = 'O trigo acabou, mas ainda há algo neste campo'; else if (ending) t = 'As últimas espigas se entregam'; else if (near === 'banco' && !G.seen.sat) t = 'Um banco. Dá para sentar e só ouvir.'; else if (L('rato') && (G.seen.rat || 0) < 60) { G.seen.rat = (G.seen.rat || 0) + 1; t = 'Os ratos só roem enquanto você anda'; } else if (bicho && pend() && !G.achados.cervo && Math.hypot(bicho.x - pl.x, bicho.z - pl.z) < 24) t = 'Tem alguém olhando para você. Tente ficar parado.'; else if (pend() && now - growAt > 7 && now - growAt < 15) t = 'Há algo diferente neste campo'; } t = TX(t); $('dica').hidden = !t; if ($('dica').textContent !== t) $('dica').textContent = t;
  for (const [id, cd, tot] of [['vento', coolV, 45 - L('folego') * 5], ['hora', coolH, 90]]) { let b = $('p-' + id); if (!L(id)) { b?.remove(); continue; } if (!b) { b = document.createElement('button'); b.type = 'button'; b.id = 'p-' + id; b.innerHTML = svg(NO[id].ic) + '<i></i><kbd></kbd>'; b.lastChild.textContent = id === 'vento' ? 1 : 2; b.setAttribute('aria-label', NO[id].n); b.title = NO[id].n; b.addEventListener('click', () => { cast(id); b.blur(); }); $('poderes').append(b); } const k = clamp((cd - now) / tot, 0, 1); b.children[1].style.height = k * 100 + '%'; b.classList.toggle('pronto', !k); }
  if (mode === 'arvore' && view === 'melhorias') tree();
  if (mode === 'banco') $('dica-banco').hidden = standT > 5;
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
function buy(n) { if (!can(n)) return; G.souls -= cost(n); G.lv[n.id] = L(n.id) + 1; shown = G.souls; G.seen.buy = 1; if (n.id === 'esporo' && !G.seen.esp) G.seen.esp = 1; Snd.buy(); hud(); tree(); save(); }
function tree() {
  for (const n of NOS) { const l = L(n.id), c = n.el.classList; c.toggle('fechado', !open(n)); c.toggle('tem', l > 0 && l < n.max); c.toggle('cheio', l >= n.max); c.toggle('pode', can(n)); c.toggle('foco', n === sel); n.path.classList.toggle('vivo', l > 0); const t = l >= n.max ? TX('completo') : TX('{0} de {1}', l, n.max), s = n.el.lastChild; if (s.textContent !== t) s.textContent = t; n.el.setAttribute('aria-label', `${n.n}, ${t}`); }
  const n = sel, l = L(n.id), full = l >= n.max, b = $('f-comprar'); $('ficha').querySelector('h3').textContent = n.n; $('f-desc').textContent = n.d; $('f-efeito').textContent = full ? n.t(n.f(l)) : `${n.t(n.f(l))} → ${n.t(n.f(l + 1))}`;
  b.disabled = !can(n); b.textContent = full ? TX('Completo') : PRECISA(n) ? TX('Chega no capítulo {0}', n.cap + 1) : !open(n) ? TX('Precisa de {0}', NO[n.pai].n) : TX('{0} almas', fmt(cost(n)));
}
function show(m) { mode = m; for (const i of ['arvore', 'ajustes', 'fim', 'papel', 'banco']) $(i).hidden = i !== m; $('hud').hidden = m !== 'jogo'; $('titulo').hidden = m !== 'jogo'; if (m !== 'jogo') $('titulo').classList.remove('vai'); if (m === 'ajustes' && G.opt.qual === '3' && media) { $('m-qual').textContent = TX('Ultra a {0} quadros por segundo, com {1}% da resolução', Math.round(1 / media), Math.round(R.scale * 100)); $('m-qual').hidden = false; } inp.hold = false; inp.keys = {}; if (m === 'arvore') { aba(view); const r = $('rolo'); r.scrollLeft = (r.scrollWidth - r.clientWidth) / 2; r.scrollTop = r.scrollHeight; } document.activeElement?.blur?.(); prende(); }
// no computador o mouse fica preso ao campo e vira a cabeça; nas telas com botões ele se solta
const preso = () => document.pointerLockElement === $('cena'), livreOlhar = () => (mode === 'jogo' && !foto) || mode === 'banco';
function prende() {
  if (!livreOlhar()) { if (preso()) document.exitPointerLock(); return; } if (inp.touch || preso()) return;
  if (!$('cena').requestPointerLock) { inp.semTrava = 9; return; } try { $('cena').requestPointerLock()?.catch?.(() => { }); } catch { /* a dica na tela explica como olhar */ }
}
function olhar(dx, dy, k = .0022) { const m = k * G.opt.giro; if (mode === 'banco' && !inp.mexeu) { if (Math.abs(dx) + Math.abs(dy) < 3) return; inp.mexeu = 1; inp.olhar = pl.pitch; } pl.yaw += clamp(dx, -250, 250) * m; inp.olhar = clamp(inp.olhar - clamp(dy, -250, 250) * m, -1.5, 1.5); if (foto) pl.pitch = inp.olhar; }
function retrato() { // a página do diário guarda como o campo era antes da foice
  const c = document.createElement('canvas'), s = $('cena'); c.width = 288; c.height = 162; foto = 1; zoom = 1; render(.001); const k = Math.max(288 / s.width, 162 / s.height), w = s.width * k, h = s.height * k;
  c.getContext('2d').drawImage(s, (288 - w) / 2, (162 - h) / 2, w, h); foto = 0; render(.001); G.campo.foto = c.toDataURL('image/jpeg', .72);
}
function finish() { // campo limpo: mostra a conta das sementes, linha por linha
  if (!G.pago) { const g = ganho(); G.pago = { ...g, compras: compras() }; G.sem += g.campo + g.melhorias + g.rota; G.st.campos++;
    const d = G.campo; G.diario.push({ ano: G.ciclo, cap: G.season, cut: d.cut || 0, almas: d.almas || 0, t: d.t || 0, n: compras(), clima: G.clima, achado: d.achado?.ok ? d.achado.k : '', papeis: PAPEIS.map((p, i) => i).filter(i => PAPEIS[i].c === G.season && G.papeis.includes(i)).length, foto: d.foto || '' }); if (G.diario.length > 30) G.diario.shift(); } save(); view = 'raizes'; show('fim'); const g = G.pago, u = G.season === CAPS.length - 1;
  $('fim-t').textContent = u ? TX(G.ciclo ? 'Mais uma volta' : 'O trigal descansa') : TX('Capítulo {0} colhido', G.season + 1); $('fim-p').textContent = u && !G.ciclo ? TX('{0} Se quiser voltar, o ano recomeça e o campo já não será o mesmo.', ANOS[1].p) : TX('{0} espigas em silêncio.', fmt(planted * ((G.campo.safra || 0) + 1)));
  const li = (a, b) => { const e = document.createElement('li'), x = document.createElement('span'), y = document.createElement('b'); x.textContent = a; y.textContent = b; e.append(x, y); return e; };
  $('conta').replaceChildren(li(TX('Campo terminado'), '+' + g.campo), li(TX('{0} melhorias compradas, 1 a cada {1}', g.compras, POR), '+' + g.melhorias), ...(g.rota ? [li(TX('Caminho tranquilo'), '+' + g.rota)] : []), ...FOICES.filter((f, i) => f.ok() && !(G.seen.foices || [0]).includes(i)).map(f => li(TX('Nova foice, em Memórias'), f.n)), li(TX('Sementes para plantar'), G.sem)); G.seen.foices = FOICES.map((f, i) => f.ok() ? i : -1); save(); rotas();
}
function rotas() { // dois caminhos para o mesmo capítulo: tempos diferentes e, às vezes, um sinal de achado
  if (!G.rota) { G.rota = caminhos((G.season + 1) % CAPS.length); save(); }
  const n = (G.season + 1) % CAPS.length; $('rotas-t').textContent = TX('{0}: {1}. Por onde você vai?', n ? TX('Capítulo {0}', n + 1) : TX('Ano {0}', G.ciclo + 2), CAPS[n].t);
  $('rotas').replaceChildren(...G.rota.map(r => { const b = el('button'), C = CLIMAS[r.c]; b.type = 'button'; b.append(el('strong', C ? C.n : TX('Céu aberto')), el('span', C ? C.r : TX('Um campo como os de antes'))); if (r.a) b.append(el('small', ACHADOS[r.a].sinal)); else if (r.s) b.append(el('small', TX('Caminho tranquilo, +{0} sementes', r.s))); b.addEventListener('click', () => { if (!busy && mode === 'fim' && !$('fim').hidden) nextSeason(undefined, r); }); return b; }));
}
function aba(v) {
  view = v; for (const [i, k] of [['a-melhorias', 'melhorias'], ['a-raizes', 'raizes'], ['a-papeis', 'papeis']]) $(i).setAttribute('aria-selected', k === v); $('rolo').hidden = $('ficha').hidden = v !== 'melhorias'; $('raizes').hidden = v !== 'raizes'; $('papeis').hidden = v !== 'papeis';
  $('saldo').lastChild.textContent = ' ' + TX(v === 'raizes' ? 'sementes' : 'almas'); $('saldo').hidden = v === 'papeis'; $('n-almas2').textContent = v === 'raizes' ? G.sem : fmt(G.souls); $('f-arvore').textContent = TX(back === 'fim' ? 'Voltar' : 'Voltar ao campo');
  if (v === 'melhorias') tree(); else if (v === 'raizes') raizes(); else { papeis(); memorias(); }
}
function raizes() {
  const c = compras(), f = POR - c % POR, g = ganho(); $('regra').textContent = back === 'fim' ? TX('Raízes nunca se perdem. Plante agora ou guarde as sementes para depois.') : TX('Almas e melhorias ficam neste campo. Sementes e raízes seguem com você. Ao terminar aqui você ganha {0}: {1} pelo campo{2} e {3} pelas {4} melhorias. {5} para mais uma.', g.campo + g.melhorias + g.rota, g.campo, g.rota ? TX(', {0} pelo caminho tranquilo', g.rota) : '', g.melhorias, c, f === 1 ? TX('Falta 1 compra') : TX('Faltam {0} compras', f));
  $('b-sem').hidden = back === 'fim'; $('b-sem').firstElementChild.style.width = c % POR / POR * 100 + '%';
  for (const r of RAIZES) { const l = Z(r.id), full = l >= r.max, e = r.el; e.classList.toggle('tem', l > 0); e.querySelector('strong').textContent = full ? r.t(l) : `${r.t(l)} → ${r.t(l + 1)}`; const b = e.querySelector('button'); b.disabled = full || G.sem < rcost(r); b.textContent = full ? TX('Completa') : TX('{0} sementes', rcost(r)); }
}
function plantar(r) { if (Z(r.id) >= r.max || G.sem < rcost(r)) return; G.sem -= rcost(r); G.raiz[r.id] = Z(r.id) + 1; if (back !== 'fim') { if (r.id === 'mofo') { G.lv.esporo = 1; } if (r.id === 'viva') G.lv.viva = 1; } Snd.buy(); save(); aba('raizes'); }
function papeis() { $('lista').replaceChildren(...PAPEIS.map((p, i) => { const e = document.createElement('article'), h = document.createElement('h3'), t = document.createElement('p'), ok = G.papeis.includes(i); e.className = ok ? '' : 'falta'; h.textContent = ok ? p.t : TX('Ainda no campo'); if (ok) versos(t, p.b); else t.textContent = TX('Capítulo {0}', p.c + 1); e.append(h, t); return e; })); }
// ---------- atualização: compara a versão aberta com a publicada e troca com um toque ----------
function atualizador() {
  if (!/^https?:$/.test(location.protocol)) return; // aberto do zip: não há de onde atualizar
  const { versao: minha, quando: q0 = '' } = document.documentElement.dataset, quando = EN ? q0.replace(/^(\d+)\/(\d+) às (.+)$/, (_, d, m, h) => `${m}/${d} at ${h}`) : q0; let nova = null, ocupado = false; if (!minha) return;
  const diz = t => { t = TX(t); $('m-versao').textContent = t; if (!$('b-nova').hidden) { $('capa-nova').textContent = t; $('capa-nova').hidden = false; } };
  const procura = async manual => {
    if (ocupado) return; if (manual) diz('Procurando');
    try { const r = await fetch('versao.json?t=' + Date.now(), { cache: 'no-store' }); if (!r.ok) throw 0; const j = await r.json(); if (!/^\w{6,40}$/.test(j.v)) throw 0; nova = j.v === minha ? null : j; }
    catch { if (manual) diz('Sem conexão com o site. Tente de novo daqui a pouco.'); return; }
    $('nova').hidden = $('b-nova').hidden = !nova; $('b-atualizar').textContent = TX(nova ? 'Atualizar agora' : 'Procurar atualização'); $('b-atualizar').classList.toggle('forte', !!nova);
    if (nova) diz('Saiu uma versão nova. Seu progresso continua.'); else { $('capa-nova').hidden = true; $('m-versao').textContent = TX(manual ? 'Você já está na mais nova, de {0}' : 'Versão de {0}', quando); }
  };
  const troca = async () => {
    if (ocupado || busy) return; ocupado = true; diz('Atualizando'); save();
    try { const alvo = location.pathname + '?v=' + nova.v, [a] = await Promise.all([alvo, location.pathname].map(async u => { const r = await fetch(u, { cache: 'reload' }); if (!r.ok) throw 0; return r.text(); })); if (!a.includes(`data-versao="${nova.v}"`)) { ocupado = false; diz('A versão nova ainda está chegando ao site. Tente de novo em um minuto.'); return; } location.replace(alvo); }
    catch { ocupado = false; diz('A atualização não baixou. Verifique a internet e tente de novo.'); }
  };
  $('versao').hidden = false; $('m-versao').textContent = TX('Versão de {0}', quando); $('b-atualizar').addEventListener('click', () => nova ? troca() : procura(true)); $('b-nova').addEventListener('click', troca);
  if (new URLSearchParams(location.search).get('v') === minha) { history.replaceState(null, '', location.pathname); $('capa-nova').textContent = TX('Jogo atualizado. Seu progresso está aqui.'); $('capa-nova').hidden = false; }
  else procura(); document.addEventListener('visibilitychange', () => { if (!document.hidden) procura(); }); setInterval(() => { if (!document.hidden) procura(); }, 300000);
}
const el = (tag, txt, cls) => { const e = document.createElement(tag); if (txt !== undefined) e.textContent = txt; if (cls) e.className = cls; return e; };
const versos = (e, t) => { e.replaceChildren(...t.split('\n').map(v => el('span', v))); return e; };
const tempo = s => s < 3600 ? `${Math.max(1, Math.round(s / 60))} min` : `${Math.floor(s / 3600)} h ${Math.round(s % 3600 / 60)} min`;
const linhas = a => { const d = el('dl'); for (const [k, v] of a) { const w = el('div'); w.append(el('dt', TX(k)), el('dd', v)); d.append(w); } return d; };
function memorias() {
  $('achados').replaceChildren(...TODOS.map(k => { const D = ACHADOS[k], g = G.achados[k], e = el('article', undefined, g ? '' : 'falta'); e.append(el('h3', g ? D.n : TX('Ainda não encontrado')), g ? versos(el('p'), D.b) : el('p', D.dica)); if (g) e.append(el('small', D.m), el('small', TX('{0}, a primeira no ano {1}', g.n === 1 ? TX('Visto uma vez') : TX('Visto {0} vezes', g.n), g.ano + 1))); return e; }));
  $('diario').replaceChildren(...(G.diario.length ? [...G.diario].reverse().map(d => { const a = el('article'); if (/^data:image\/jpeg;base64,/.test(d.foto)) { const i = el('img'); i.src = d.foto; i.alt = CAPS[d.cap].t; a.append(i); } a.append(el('h3', CAPS[d.cap].t), el('small', TX('Ano {0}, capítulo {1}', d.ano + 1, d.cap + 1)), linhas([['Espigas', fmt(d.cut)], ['Almas', fmt(d.almas)], ['Duração', tempo(d.t)], ['Melhorias', d.n], ...(CLIMAS[d.clima] ? [['Tempo do dia', CLIMAS[d.clima].n]] : []), ...(ACHADOS[d.achado] ? [['Achado', ACHADOS[d.achado].n]] : []), ['Papéis', TX('{0} de {1}', d.papeis, PAPEIS.filter(p => p.c === d.cap).length)]])); return a; }) : [el('p', TX('Cada campo terminado vira uma página aqui.'))]));
  const c = G.campo; $('numeros').replaceChildren(...[['Neste campo', [['Espigas ceifadas', fmt(c.cut || 0)], ['Almas recolhidas', fmt(c.almas || 0)], ['Espigas douradas', fmt(c.ouro || 0)], ['Tempo', tempo(c.t || 0)]]], ['Desde o começo', [['Espigas ceifadas', fmt(G.cut)], ['Almas recolhidas', fmt(G.total)], ['Espigas douradas', fmt(G.st.ouro)], ['Maior reação de esporos', fmt(G.st.reacao)], ['Campos terminados', G.st.campos], ['Ano atual', G.ciclo + 1], ['Tempo no trigal', tempo(G.time)]]]].map(([t, l]) => { const a = el('article'); a.append(el('h3', TX(t)), linhas(l)); return a; }));
  $('foices').replaceChildren(...FOICES.map((f, i) => { const b = el('button'), ok = f.ok(), m = el('i'); b.type = 'button'; b.disabled = !ok; b.setAttribute('aria-pressed', G.foice === i); const cor = v => 'rgb(' + v.map(x => Math.min(255, x * 165 | 0)) + ')'; m.style.background = ok ? cor(f.lam) : '#241512'; b.append(m, el('strong', f.n), el('small', G.foice === i ? TX('Na sua mão') : ok ? TX('Usar') : f.como)); b.addEventListener('click', () => { G.foice = i; Snd.buy(); save(); memorias(); }); return b; }));
}
function baixar(blob, nome) { const a = el('a'), u = URL.createObjectURL(blob); a.href = u; a.download = nome; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 20000); }
function exportar() { save(); const s = localStorage.getItem(SAVE); if (!s) { $('m-copia').textContent = TX('Este navegador não deixa salvar, então não há o que copiar.'); return; } baixar(new Blob([s], { type: 'application/json' }), 'almas-do-trigal-2.json'); $('m-copia').textContent = TX('Cópia criada. Abra este mesmo menu no outro aparelho e escolha o arquivo.'); }
function valido(o) { // um arquivo de fora só entra se cada campo tiver o formato esperado
  const num = (v, a, b) => typeof v === 'number' && v >= a && v <= b, int = (v, a, b) => Number.isInteger(v) && num(v, a, b), obj = v => v && typeof v === 'object' && !Array.isArray(v), nivel = (v, l) => obj(v) && Object.entries(v).every(([k, n]) => l.some(x => x.id === k && int(n, 0, x.max)));
  return obj(o) && typeof o.field === 'string' && atob(o.field).length === TOTAL / 4 && Array.isArray(o.pos) && o.pos.length === 3 && o.pos.every(v => num(v, -1e4, 1e4)) && int(o.season, 0, CAPS.length - 1) && int(o.ciclo, 0, 200) && [o.souls, o.total, o.time, o.cut, o.sem].every(v => num(v, 0, 1e300)) && nivel(o.lv, NOS) && nivel(o.raiz, RAIZES) && Array.isArray(o.papeis) && o.papeis.every(v => int(v, 0, PAPEIS.length - 1)) && obj(o.opt) && obj(o.seen)
    && (o.diario === undefined || (Array.isArray(o.diario) && o.diario.every(d => obj(d) && int(d.cap, 0, CAPS.length - 1) && int(d.ano, 0, 200) && [d.cut, d.almas, d.t, d.n, d.papeis].every(v => num(v, 0, 1e300)) && typeof d.foto === 'string'))) && (o.st === undefined || (obj(o.st) && ['ouro', 'campos', 'reacao'].every(k => num(o.st[k], 0, 1e300)))) && (o.campo === undefined || (obj(o.campo) && ['cut', 'almas', 'ouro', 't'].every(k => o.campo[k] === undefined || num(o.campo[k], 0, 1e300)))) && (o.clima === undefined || int(o.clima, 0, 4)) && (o.achados === undefined || (obj(o.achados) && Object.entries(o.achados).every(([k, a]) => TODOS.includes(k) && obj(a) && int(a.n, 1, 1e6) && int(a.ano, 0, 200))))
    && (!o.campo?.achado || (TODOS.includes(o.campo.achado.k) && [o.campo.achado.x, o.campo.achado.z].every(v => num(v, -HALF, HALF)))) && (!o.campo?.canto || ['x', 'z', 'on', 'n', 'fim'].every(k => num(o.campo.canto[k], -HALF, HALF))) && [undefined, 0, 1].includes(o.campo?.safra) && [undefined, 0, 2].includes(o.campo?.bonus) && (!o.rota || (Array.isArray(o.rota) && o.rota.length === 2 && o.rota.every(r => obj(r) && int(r.c, 0, 4) && (r.a === '' || TODOS.includes(r.a)) && [0, 2].includes(r.s))))
    && (o.foice === undefined || int(o.foice, 0, FOICES.length - 1));
}
async function importar(f) { if (!f) return; let s, ok = false; try { s = await f.text(); ok = valido(JSON.parse(s)); } catch { /* arquivo ilegível: a mensagem abaixo explica */ } if (ok && !abreSalvo(s)) { $('m-copia').textContent = TX('Esta cópia foi alterada fora do jogo e não abre. Seu progresso aqui continua igual.'); return; } if (!ok) { $('m-copia').textContent = TX('Este arquivo não é uma cópia do Almas do Trigal. Nada foi alterado.'); return; } busy = true; localStorage.setItem(SAVE, s); location.reload(); }
function fotografar(sim) { foto = sim ? 1 : 0; zoom = 1; $('v-zoom').value = 1; show('jogo'); $('hud').hidden = $('titulo').hidden = !!sim; $('foto').hidden = !sim; $('m-foto').textContent = ''; if (sim) $('titulo').classList.remove('vai'); }
function clicar() { render(.001); $('cena').toBlob(async b => { if (!b) return; const n = 'trigal.jpg', f = new File([b], n, { type: 'image/jpeg' }); if (inp.touch && navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f] }); return; } catch (e) { if (e.name === 'AbortError') return; } } baixar(b, n); $('m-foto').textContent = TX('Foto salva nos downloads'); setTimeout(() => { $('m-foto').textContent = ''; }, 3000); }, 'image/jpeg', .93); }
function leu(i) { G.papeis.push(i); G.sem += 1; Snd.page(); $('papel-t').textContent = PAPEIS[i].t; versos($('papel-b'), PAPEIS[i].b); $('papel-n').textContent = TX('Papel {0} de {1}, mais 1 semente', G.papeis.length, PAPEIS.length); show('papel'); save(); }
function sentar() { if (near !== 'banco') return; G.seen.sat = 1; standT = finalT = inp.mexeu = 0; pl.yaw = Math.atan2(Math.sin(pl.yaw), Math.cos(pl.yaw)); show('banco'); }
let mctx, mimg;
function mapa() { // o que falta, visto de cima
  const c = $('mapa'); if (!mctx) { mctx = c.getContext('2d'); mimg = mctx.createImageData(80, 80); } const d = mimg.data, [mx, mz, mh] = cap().m || [0, 0, HALF], mx0 = mx - mh, mz0 = mz - mh;
  for (let y = 0; y < 80; y++) for (let x = 0; x < 80; x++) { let v = 0, m = 0; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const gx = (x + i / 4) / 80 * 2 * mh + mx0, gz = (y + j / 4) / 80 * 2 * mh + mz0, k = Math.abs(gx) < HALF && Math.abs(gz) < HALF ? kind[cellOf(gz) * W + cellOf(gx)] : 3; if (!k) v++; else if (k < 3) m++; } const o = (y * 80 + x) * 4, a = v / 16; if (v) { d[o] = 200 + 55 * a; d[o + 1] = 130 + 70 * a; d[o + 2] = 40; d[o + 3] = 150 + 105 * Math.min(1, a * 3); } else if (m) { d[o] = 74; d[o + 1] = 46; d[o + 2] = 44; d[o + 3] = 235; } else { d[o] = 90; d[o + 1] = 92; d[o + 2] = 58; d[o + 3] = 120; } }
  mctx.putImageData(mimg, 0, 0); const p = v => clamp((v - mx0) / (2 * mh) * 80, 2, 78), pz = v => clamp((v - mz0) / (2 * mh) * 80, 2, 78); mctx.fillStyle = '#a6f0e2'; PAPEIS.forEach((q, i) => { if (q.c === G.season && !G.papeis.includes(i)) mctx.fillRect(p(q.x) - 1.5, pz(q.z) - 1.5, 3, 3); });
  { const A = pend(); if (A && sobra() && now % 1.2 < .8) mctx.fillRect(p(bicho ? bicho.x : A.x) - 3, pz(bicho ? bicho.z : A.z) - 3, 6, 6); }
  if (adeus && now % 1.2 < .8) { mctx.fillRect(p(BANCO.x) - 3, pz(BANCO.z) - 3, 6, 6); }
  mctx.save(); mctx.translate(p(pl.x), pz(pl.z)); mctx.rotate(pl.yaw); mctx.fillStyle = '#fff'; mctx.beginPath(); mctx.moveTo(0, -5); mctx.lineTo(3.2, 3.5); mctx.lineTo(0, 2); mctx.lineTo(-3.2, 3.5); mctx.fill(); mctx.restore();
}
let busy = false; const raf = () => new Promise(r => { let d; const f = () => { if (!d) { d = 1; r(); } }; requestAnimationFrame(f); setTimeout(f, 60); });
const bolsa = o => o.raiz.bolsa ? Math.round(60 * 3.2 ** (o.raiz.bolsa - 1)) * CARO ** o.ciclo : 0;
function herdar() { G.lv = {}; G.pago = null; G.campo = {}; G.souls = bolsa(G); shown = G.souls; if (Z('mofo')) G.lv.esporo = 1; if (Z('viva')) G.lv.viva = 1; }
async function nextSeason(ate, rota) {
  const n = typeof ate === 'number' ? ate : G.season + 1; $('fim').hidden = true; dimTo = 0; await new Promise(r => setTimeout(r, 1300)); busy = true; if (n >= CAPS.length) { G.season = 0; G.ciclo++; } else G.season = n; back = 'jogo'; view = 'melhorias'; herdar(); Snd.season(G.season);
  adeus = finalT = aurora = raj = bando2 = 0; if (chuva) Snd.chuva(0); chuva = 0; estrela = null; soltas.length = borbo.length = 0; evT = 90 + Math.random() * 90;
  ending = coolV = coolH = hourT = 0; spores.length = waves.length = parts.length = crows.length = rats.length = trail.length = 0; pl.x = 0; pl.z = 27; pl.yaw = -.12; G.rota = null; sorteia(rota); chegada(); sow(); luz(1); await R.skyNow(raf); growAt = now + 1; busy = false; dim = 0; dimTo = 1; show('jogo'); save(); abertura();
}
function abertura() {
  const k = G.seen.marca; if (ACHADOS[k] && marca(k)) { delete G.seen.marca; letreiro(`${G.season + 1}. ${cap().t}`, CLIMAS[G.clima]?.p || cap().p, ACHADOS[k].m); return; }
  letreiro(`${G.season + 1}. ${cap().t}`, CLIMAS[G.clima]?.p || cap().p, G.ciclo ? TX('Ano {0}: {1}', G.ciclo + 1, ano().novo) : TX('Novo neste campo: {0}', cap().novo.toLowerCase())); }
function letreiro(a, b, c) { const e = $('titulo'); e.querySelector('h2').textContent = a; e.querySelector('p').textContent = b; e.querySelector('small').textContent = c; e.classList.remove('vai'); void e.offsetWidth; e.classList.add('vai'); }

// ---------- salvar ----------
// ---------- selo do progresso ----------
// Sem servidor isto não impede quem estuda o código; impede editar o arquivo salvo ou colar números no console.
function selo(t) { // resumo de 128 bits do texto junto com a chave
  let a = 0x9E3779B9, b = 0x243F6A88, c = 0xB7E15162, d = 0xDEADBEEF; t = CHAVE + t + CHAVE;
  for (let i = 0; i < t.length; i++) { const k = t.charCodeAt(i); a = b ^ Math.imul(a ^ k, 597399067); b = c ^ Math.imul(b ^ k, 2869860233); c = d ^ Math.imul(c ^ k, 951274213); d = a ^ Math.imul(d ^ k, 2716044179); }
  a = Math.imul(c ^ (a >>> 18), 597399067); b = Math.imul(d ^ (b >>> 22), 2869860233); c = Math.imul(a ^ (c >>> 17), 951274213); d = Math.imul(b ^ (d >>> 19), 2716044179);
  return [a ^ b ^ c ^ d, b ^ a, c ^ a, d ^ a].map(v => (v >>> 0).toString(16).padStart(8, '0')).join('');
}
const sela = t => CHAVE ? t.slice(0, -1) + ',"selo":"' + selo(t) + '"}' : t;
function plausivel(o) { // cabe no que dá para ter jogado até aqui? O teto sai do próprio progresso: espigas, douradas, tempo, raízes e melhorias
  const niv = (q, id) => Object.hasOwn(q, id) ? q[id] : 0, rz = id => niv(o.raiz, id), lv = id => niv(o.lv, id), c = o.campo || {}, st = o.st || {}, cut = c.cut || 0, ouros = c.ouro || 0, almas = c.almas || 0;
  const campos = o.ciclo * CAPS.length + o.season, vezes = (1 + .5 * rz('dobro')) * 2 ** o.ciclo, soltas = (t, n) => 40 * (t / 1.5 + 10 * n), achado = .03 * TOTAL;
  // o jogo inteiro
  if (o.cut < campos * 5000 || o.cut > (campos + 1) * 2 * TOTAL || o.time < campos * 20 || cut > o.cut || almas > o.total * 1.001 + 1) return false;
  if (o.total > ((o.cut + 14 * (st.ouro || 0)) * 6 + soltas(o.time, campos + 1) + achado * (campos + 1)) * 9 * vezes) return false;
  // este campo: o que rendeu, e o que sobrou depois de pagar as melhorias
  const sorte = (.003 * (lv('ouro') + rz('brilho'))) * (c.safra ? 2 : 1) + (c.safra ? .003 : 0);
  if (cut > TOTAL * ((c.safra || 0) + 1) || ouros > cut * sorte * 1.4 + 80 + (o.clima === 3 ? 2500 : 0)) return false;
  if (almas > ((cut + 14 * ouros) * (lv('hora') ? 3 : 1) * (o.clima === 2 ? 2 : 1) + (o.ciclo >= 2 || o.clima === 1 ? soltas(c.t || 0, 1) : 0) + achado) * (1 + lv('alma')) * vezes * 1.02 + 5) return false;
  let gasto = 0; for (const n of NOS) for (let l = (n.id === 'esporo' && rz('mofo')) || (n.id === 'viva' && rz('viva')) ? 1 : 0; l < lv(n.id); l++) gasto += custo(o, n, l);
  if (o.souls + gasto > (bolsa(o) + almas) * 1.01 + 50) return false;
  // sementes: o que cada campo terminado pagou, os papéis e os achados
  const feitos = campos + (o.pago ? 1 : 0), dia = (o.diario || []).slice(-feitos || Infinity); let ganhas = (feitos - dia.length) * 45 + o.papeis.length + 5, usadas = o.sem;
  for (const d of dia) ganhas += 6 + d.cap + d.n / 3; for (const a of Object.values(o.achados || {})) ganhas += a.n + 2;
  for (const r of RAIZES) for (let l = 0; l < rz(r.id); l++) usadas += r.c + r.i * l;
  return usadas <= ganhas && new Set(o.papeis).size === o.papeis.length;
}
function abreSalvo(t) { // devolve o progresso, ou null se foi mexido por fora. Cópias de antes do selo entram se forem plausíveis
  try {
    const o = JSON.parse(t); if (!CHAVE) return o; const m = /,"selo":"([0-9a-f]{32})"\}$/.exec(t);
    if (m && selo(t.slice(0, m.index) + '}') !== m[1]) return null; delete o.selo; return valido(o) && plausivel(o) ? o : null;
  } catch { return null; }
}
const BOM = SAVE + '-bom', RECUSADO = SAVE + '-recusado', AVISO = SAVE + '-aviso';
let recusou = false;
function lerSalvo() { // se o progresso foi mexido, volta à última abertura boa; o texto recusado fica guardado à parte
  const t = localStorage.getItem(SAVE); let o = t && abreSalvo(t); if (!CHAVE) return o;
  if (o) { try { localStorage.setItem(BOM, t); } catch { /* sem espaço para a cópia */ } } else if (t) { recusou = true; try { localStorage.setItem(RECUSADO, t); } catch { /* sem espaço */ } const b = localStorage.getItem(BOM); o = b && abreSalvo(b); }
  if (localStorage.getItem(AVISO)) { recusou = true; localStorage.removeItem(AVISO); } return o;
}
function save() { if (mode === 'capa' || busy) return; if (CHAVE && !plausivel(G)) { busy = true; try { localStorage.setItem(AVISO, '1'); } catch { /* sem armazenamento */ } location.reload(); return; } try { const b = new Uint8Array(TOTAL / 4); for (let i = 0; i < TOTAL; i++) b[i >> 2] |= kind[i] << (i & 3) * 2; let s = ''; for (let i = 0; i < b.length; i += 4096) s += String.fromCharCode(...b.subarray(i, i + 4096)); localStorage.setItem(SAVE, sela(JSON.stringify({ ...G, pos: [pl.x, pl.z, pl.yaw], field: btoa(s) }))); } catch { /* sem armazenamento: o jogo segue sem salvar */ } }
function load() { try { const o = lerSalvo(); if (!o?.field) return null; const b = atob(o.field), k = new Uint8Array(TOTAL); for (let i = 0; i < TOTAL; i++) k[i] = b.charCodeAt(i >> 2) >> (i & 3) * 2 & 3;[pl.x, pl.z, pl.yaw] = o.pos; delete o.field; delete o.pos; G = { ...G, ...o, opt: { ...G.opt, ...o.opt } }; return k; } catch { return null; } }

// ---------- entrada ----------
function opiniao(url) { // só endereço https; abre em outra aba, sem levar nada do jogador
  const ok = /^https:\/\/[^\s"<>]+$/.test(url); for (const i of ['a-opiniao', 'a-opiniao2']) { const a = $(i); a.hidden = !ok; if (ok) a.href = url; } return ok;
}
function wire() {
  const cv = $('cena'); let arr = null; // arrastar com o botão: modo foto, ou navegador que não prende o mouse
  document.addEventListener('pointerdown', e => { inp.touch = e.pointerType === 'touch'; }, true);
  document.addEventListener('mousemove', e => { if (preso() && livreOlhar()) olhar(e.movementX, e.movementY); });
  document.addEventListener('pointerlockchange', () => { if (preso()) { inp.semTrava = 0; return; } inp.hold = false; inp.solto = performance.now(); if (mode === 'jogo' && !foto && !busy) show('ajustes'); });
  document.addEventListener('pointerlockerror', () => { inp.semTrava++; });
  // toque: um dedo no campo ceifa no centro da tela e, arrastando, gira o olhar
  const dedo = { id: null, x: 0, y: 0 };
  cv.addEventListener('pointerdown', e => { if (e.pointerType === 'touch') { inp.touch = true; if (dedo.id !== null) return; dedo.id = e.pointerId; dedo.x = e.clientX; dedo.y = e.clientY; inp.hold = true; try { cv.setPointerCapture(e.pointerId); } catch { } return; } if (mode === 'banco') { levantar(); return; } if (!preso()) { prende(); arr = [e.clientX, e.clientY]; try { cv.setPointerCapture(e.pointerId); } catch { } } if (e.button === 0) inp.hold = true; });
  cv.addEventListener('pointermove', e => { if (e.pointerType === 'touch') { if (e.pointerId !== dedo.id) return; pl.yaw += (e.clientX - dedo.x) * .0062 * G.opt.giro; inp.olhar = clamp(inp.olhar - (e.clientY - dedo.y) * .0042 * G.opt.giro, -.62, .30); dedo.x = e.clientX; dedo.y = e.clientY; return; } if (arr && !preso() && (foto || mode === 'jogo')) { olhar(e.clientX - arr[0], e.clientY - arr[1], .0035); arr = [e.clientX, e.clientY]; } });
  const up = e => { if (e.pointerType === 'touch') { if (e.pointerId !== dedo.id) return; dedo.id = null; } inp.hold = false; arr = null; }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up); cv.addEventListener('contextmenu', e => e.preventDefault());
  const j = $('manche'), k = j.firstElementChild, mv = e => { const r = j.getBoundingClientRect(); let x = (e.clientX - r.left) / r.width * 2 - 1, y = (e.clientY - r.top) / r.height * 2 - 1; const l = Math.max(1, Math.hypot(x, y)); x /= l; y /= l; inp.jx = x; inp.jz = -y; k.style.transform = `translate(${x * 36}px,${y * 36}px)`; };
  j.addEventListener('pointerdown', e => { inp.touch = true; j.setPointerCapture(e.pointerId); mv(e); }); j.addEventListener('pointermove', e => { if (j.hasPointerCapture(e.pointerId)) mv(e); }); for (const t of ['pointerup', 'pointercancel']) j.addEventListener(t, () => { inp.jx = inp.jz = 0; k.style.transform = ''; });
  addEventListener('keydown', e => { if (mode === 'banco') { levantar(); return; } if (foto) { if (e.code === 'Escape' || e.code === 'KeyP') { fotografar(0); return; } if (e.code === 'Tab') { e.preventDefault(); return; } } if (mode === 'papel') { if (['Escape', 'Enter', 'Space'].includes(e.code)) { e.preventDefault(); show('jogo'); } return; } if (mode === 'arvore' && back === 'fim') { if (e.code === 'Escape') { back = 'jogo'; finish(); } return; } if (mode === 'capa' || mode === 'fim' || e.ctrlKey || e.metaKey || e.altKey) return; if (e.code === 'Tab' && mode !== 'ajustes') { e.preventDefault(); if (!e.repeat) { if (mode !== 'arvore') view = 'melhorias'; show(mode === 'arvore' ? 'jogo' : 'arvore'); } return; } if (e.code === 'Escape') { if (!e.repeat && performance.now() - inp.solto > 300) show(mode === 'jogo' ? 'ajustes' : 'jogo'); return; } if (mode !== 'jogo') return; if (e.code === 'Enter' && sobra()) { e.preventDefault(); finish(); return; } if (e.code === 'KeyF' && !foto) sentar(); if (e.code === 'KeyP' && !e.repeat) { fotografar(1); return; } if (e.code === 'KeyM') $('mapa').hidden = !$('mapa').hidden; if (e.code === 'Digit1') cast('vento'); if (e.code === 'Digit2') cast('hora'); if (e.code === 'Space') { inp.hold = true; e.preventDefault(); } if (e.code.startsWith('Arrow')) e.preventDefault(); inp.keys[e.code] = true; });
  addEventListener('keyup', e => { inp.keys[e.code] = false; if (e.code === 'Space') inp.hold = false; }); addEventListener('blur', () => { inp.keys = {}; inp.hold = false; });
  const on = (i, f) => $(i).addEventListener('click', f); on('b-arvore', () => { view = 'melhorias'; show('arvore'); }); on('f-arvore', () => { if (back === 'fim') { back = 'jogo'; finish(); } else show('jogo'); }); on('b-raizes', () => { if (mode !== 'fim') return; back = 'fim'; view = 'raizes'; show('arvore'); }); on('a-melhorias', () => aba('melhorias')); on('a-raizes', () => aba('raizes')); on('a-papeis', () => aba('papeis')); on('f-papel', () => show('jogo')); on('b-banco', sentar); on('b-terminar', () => { if (sobra()) finish(); }); $('banco').addEventListener('pointerdown', levantar); on('b-foto', () => fotografar(1)); on('f-foto', () => fotografar(0)); on('b-clicar', clicar); $('v-zoom').addEventListener('input', () => { zoom = +$('v-zoom').value; }); on('b-exportar', exportar); on('b-importar', () => $('v-arquivo').click()); $('v-arquivo').addEventListener('change', () => { importar($('v-arquivo').files[0]); $('v-arquivo').value = ''; }); on('b-ajustes', () => show('ajustes')); on('f-ajustes', () => show('jogo')); on('f-comprar', () => buy(sel));
  on('b-tela', () => { const p = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.(); p?.catch?.(() => { $('b-tela').textContent = TX('Tela cheia indisponível aqui'); }); });
  let sure = 0; on('b-zerar', () => { if (!sure) { sure = 1; $('b-zerar').textContent = TX('Apagar tudo mesmo?'); setTimeout(() => { sure = 0; $('b-zerar').textContent = TX('Recomeçar do zero'); }, 4000); return; } G = { ...G, souls: 0, total: 0, season: 0, ciclo: 0, sem: 0, raiz: {}, papeis: [], lv: {}, time: 0, cut: 0, seen: {}, st: { ouro: 0, campos: 0, reacao: 0 }, campo: {}, diario: [], foice: 0, fim: 0, clima: 0, achados: {}, rota: null }; show('jogo'); nextSeason(0); });
  const o = G.opt; for (const [i, k] of [['v-musica', 'm'], ['v-efeitos', 'f'], ['v-giro', 'giro']]) { $(i).value = o[k]; $(i).addEventListener('input', () => { G.opt[k] = +$(i).value; Snd.setVol(G.opt.m, G.opt.f); }); }
  const fone = matchMedia('(pointer:coarse)').matches, MARCA = 'almas-ultra', sinal = v => { try { if (v) localStorage.setItem(MARCA, '1'); else localStorage.removeItem(MARCA); } catch { /* sem armazenamento */ } };
  if (fone) $('v-qual').querySelector('[value="3"]').textContent = TX('Ultra (experimental no celular)');
  const aviso = t => { t = TX(t); $('m-qual').textContent = t; $('m-qual').hidden = !t; };
  let espera = 0, perdeu = false; const cai = () => { clearTimeout(espera); sinal(0); G.opt.qual = $('v-qual').value = '2'; aviso('Este aparelho não abriu o Ultra. Ficou no Alto.'); };
  addEventListener('pagehide', () => { if (!perdeu) sinal(0); }); // fechar a página não é travar
  $('cena').addEventListener('webglcontextlost', () => { if (G.opt.qual !== '3' || perdeu) return; perdeu = true; save(); sinal(1); location.reload(); }); // a placa desistiu: reabre no Alto
  ultraFalhou = () => { cai(); ql(); save(); };
  const ql = () => { // se o Ultra derrubar a página, a marca que ele deixa faz a próxima abertura voltar ao Alto
    const v = G.opt.qual; R.scale = 1; R.leve = false; zeraRitmo(); if (v === '3') sinal(1); const n = R.quality(v === 'auto' ? (fone ? 1 : 2) : +v); if (v === '3') { clearTimeout(espera); if (n === 3) espera = setTimeout(() => sinal(0), fone ? 20000 : 5000); else cai(); }
    if (R.ceuMudou) R.skyNow(raf); };
  let caiu = false; try { caiu = !!localStorage.getItem(MARCA); } catch { /* sem armazenamento */ } if (caiu && o.qual === '3') { o.qual = '2'; aviso('O Ultra não terminou de abrir da última vez, então o jogo voltou ao Alto.'); } sinal(0);
  const vf = () => { $('fps').hidden = !o.fps; }; $('v-fps').checked = !!o.fps; vf(); $('v-fps').addEventListener('change', () => { G.opt.fps = o.fps = $('v-fps').checked ? 1 : 0; vf(); save(); });
  $('v-qual').value = o.qual; $('v-qual').addEventListener('change', async () => { G.opt.qual = $('v-qual').value; aviso(G.opt.qual === '3' ? 'Preparando o Ultra' : ''); await raf(); await raf(); aviso(''); ql(); save(); }); ql();
  on('b-jogar', () => { if (mode !== 'capa') return; Snd.setVol(G.opt.m, G.opt.f); Snd.start(G.season); $('capa').classList.add('sai'); setTimeout(() => { $('capa').hidden = true; }, 1400); if (!alive && G.season === CAPS.length - 1 && !G.fim && !G.pago) { ending = now || .01; adeus = 1; show('jogo'); } else if (!alive && falta()) { show('jogo'); rebrota(); } else if (!alive && pend() && !G.pago) { ending = now || .01; show('jogo'); } else if (!alive) { mode = 'jogo'; finish(); } else { show('jogo'); setTimeout(abertura, 1500); } });
  $('v-idioma').value = IDIOMA; const troca = v => { save(); location.replace(location.pathname + '?lang=' + v); }; $('v-idioma').addEventListener('change', () => troca($('v-idioma').value)); on('b-idioma', () => troca(EN ? 'pt' : 'en')); $('b-idioma').textContent = EN ? 'Português' : 'English'; $('b-idioma').lang = EN ? 'pt-BR' : 'en';
  opiniao(OPINIAO); atualizador(); $('capa-selo').hidden = !recusou;
  document.addEventListener('visibilitychange', () => { save(); Snd.pause(document.hidden); inp.hold = false; }); addEventListener('pagehide', save); setInterval(save, 10000);
}

(async () => {
  const b = $('b-jogar'), bar = b.querySelector('i'), prog = (a, z) => async p => { bar.style.width = (a + (z - a) * p) * 100 + '%'; await raf(); };
  try {
    await raf(); await R.init($('cena'), prog(0, .4)); const s = load(); chegada(); sow(s); luz(1); await R.skyNow(prog(.4, 1));
    buildTree(); for (const r of RAIZES) { const e = r.el = document.createElement('article'); e.innerHTML = svg(r.ic) + '<h3></h3><p></p><strong></strong><button type="button"></button>'; e.querySelector('h3').textContent = r.n; e.querySelector('p').textContent = r.d; e.querySelector('button').addEventListener('click', () => plantar(r)); $('grade').append(e); } shown = G.souls; if (CHAVE) for (const t of [NOS, RAIZES, CAPS, ANOS, FOICES, CLIMAS, PAPEIS, Object.values(ACHADOS), PESOS]) { t.forEach(n => n && Object.freeze(n)); Object.freeze(t); } wire(); b.disabled = false; b.classList.add('forte'); b.querySelector('span').textContent = TX(s ? 'Continuar' : 'Entrar no campo'); last = performance.now(); requestAnimationFrame(loop);
  } catch (e) { console.error(e); b.hidden = true; const m = $('capa-erro'); m.hidden = false; m.textContent = TX(e.message === 'webgl2' ? 'Este navegador não abriu os gráficos 3D (WebGL2). Ative a aceleração de hardware ou tente outro navegador.' : 'O campo não conseguiu abrir neste aparelho. Atualize o navegador ou o driver de vídeo e tente de novo.'); }
})();
