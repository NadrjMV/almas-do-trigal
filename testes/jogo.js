'use strict';
// Carrega o código real da versão 2 no Node, sem tela: só o WebGL, o som e a página são postiços.
const fs = require('fs'), path = require('path'), vm = require('vm');
function postico() { // aceita qualquer chamada ou propriedade e guarda o que for escrito
  const g = Object.create(null); let p; const f = function () { };
  p = new Proxy(f, {
    get(_, k) { if (k === Symbol.toPrimitive) return () => ''; if (k === Symbol.iterator) return function* () { }; if (k in g) return g[k]; if (k === 'then') return undefined; return g[k] = postico(); },
    set(_, k, v) { g[k] = v; return true; }, apply: () => p, construct: () => p, has: () => true
  }); return p;
}
function gl() { // só responde o que init() confere
  const nada = {}; return new Proxy({}, { get(_, k) { if (k === 'getProgramParameter') return (_p, q) => q === 'LINK_STATUS'; if (k === 'getParameter') return () => 4096; if (k === 'getInternalformatParameter') return () => [4]; if (/^[A-Z_0-9]+$/.test(String(k))) return k === 'LINK_STATUS' ? 'LINK_STATUS' : k === 'ACTIVE_UNIFORMS' ? 'ACTIVE_UNIFORMS' : 1; return () => nada; } });
}
async function abrir({ save = null, outros = {}, semente = 1, lingua = 'pt-BR', chave = '', dir = path.join(__dirname, '..', 'fonte') } = {}) {
  let s = semente; const guarda = new Map([...(save ? [['almas-do-trigal-2', save]] : []), ...Object.entries(outros)]), els = new Map();
  const el = i => { if (!els.has(i)) { const e = postico(); e.clientWidth = 640; e.clientHeight = 360; e.width = 640; e.height = 360; if (i === 'cena') e.getContext = () => gl(); if (i === 'mapa') e.getContext = () => new Proxy({}, { get: (_, k) => k === 'createImageData' ? () => ({ data: new Uint8ClampedArray(25600) }) : () => { }, set: () => true }); els.set(i, e); } return els.get(i); };
  const doc = postico(); doc.getElementById = el; doc.createElement = doc.createElementNS = () => postico(); doc.activeElement = null;
  const c = { console, document: doc, localStorage: { getItem: k => guarda.get(k) ?? null, setItem: (k, v) => guarda.set(k, v), removeItem: k => guarda.delete(k) }, matchMedia: () => ({ matches: false }), requestAnimationFrame: f => { if (f.name !== 'loop') setImmediate(f); }, setTimeout: f => { setImmediate(f); return 0; }, clearTimeout() { }, setInterval() { }, addEventListener() { }, performance, atob, btoa, innerWidth: 640, innerHeight: 360, devicePixelRatio: 1, location: { reload() { c.recarregou = true; } }, Blob, URL, File: class { }, navigator: { language: lingua } };
  c.window = c.globalThis = c; vm.createContext(c);
  vm.runInContext('Math.random=(s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296})(' + s + ')', c);
  for (const a of ['idioma', 'shaders', 'render']) vm.runInContext(fs.readFileSync(path.join(dir, 'js', a + '.js'), 'utf8'), c, { filename: a + '.js' });
  c.Snd = new Proxy({}, { get: () => () => { } }); // game.js usa Snd global
  vm.runInContext(fs.readFileSync(path.join(dir, 'js', 'game.js'), 'utf8').replace("const CHAVE = '';", `const CHAVE = '${chave}';`), c, { filename: 'game.js' });
  const roda = t => vm.runInContext(t, c);
  for (let i = 0; i < 20000 && !roda('typeof last==="number"&&last>0'); i++) { if (els.get('capa-erro')?.textContent && typeof els.get('capa-erro').textContent === 'string') throw new Error('o jogo não abriu'); await new Promise(r => setImmediate(r)); }
  return { roda, guarda, el };
}
module.exports = { abrir };
