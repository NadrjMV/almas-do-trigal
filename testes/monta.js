'use strict';
// Junta fonte/js num arquivo só, fechado: v2/jogo.js, o que vai ao ar. Uso: node testes/monta.js
// E cria v2/teste.html, aberta e com progresso separado, só para este computador (fora do Git e dos zips).
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..'), le = f => fs.readFileSync(path.join(R, f), 'utf8').replace(/\r\n/g, '\n');
const ORDEM = ['idioma', 'shaders', 'audio', 'render', 'game'];
const CHAVE = 'q7Zt-trigo-em-paz-19vK'; // não trocar: o progresso salvo de quem já joga foi selado com ela
const um = (t, a, b) => { if (t.split(a).length !== 2) throw new Error('esperava um só: ' + a); return t.replace(a, () => b); };
const fontes = () => ORDEM.map(a => le(`fonte/js/${a}.js`)).join('\n');
// o que o jogo usa do navegador é guardado ou travado antes de alguém poder trocar pelo console
const TRAVA = `const requestAnimationFrame = window.requestAnimationFrame.bind(window);
for (const o of [Math, JSON, Array.prototype]) for (const k of Object.getOwnPropertyNames(o)) if (typeof o[k] === 'function' && k !== 'constructor') Object.defineProperty(o, k, { writable: false, configurable: false });
for (const o of [Object.prototype, Array.prototype, Math, JSON]) Object.preventExtensions(o);
`;
// nomes trocados por letras, sem comentários nem quebras: dificulta a leitura, não impede
function embaralha(t) {
  let T; try { T = require(path.join(process.env.APPDATA || '', 'npm/node_modules/terser')); } catch { try { T = require('terser'); } catch { throw new Error('falta o terser: npm install -g terser'); } }
  return T.minify_sync(t, { ecma: 2020, compress: { passes: 2 }, mangle: true, format: { comments: false } }).code + '\n';
}
const fechado = () => embaralha(`(() => {\n'use strict';\n${TRAVA}${um(fontes(), "const CHAVE = '';", `const CHAVE = '${CHAVE}';`)}\n})();\n`);
function monta() {
  fs.writeFileSync(path.join(R, 'v2/jogo.js'), fechado());
  const h = le('v2/index.html').replace(/ data-(versao|quando)="[^"]*"/g, '').replace(/<title>[^<]*/, '<title>TESTE, Almas do Trigal').replace(/<script src="jogo\.js[^>]*><\/script>/, () => '<script>\n' + um(fontes(), "SAVE = 'almas-do-trigal-2';", "SAVE = 'almas-teste';") + '\n</script>');
  if (!h.includes("SAVE = 'almas-teste'")) throw new Error('a página não chama jogo.js'); fs.writeFileSync(path.join(R, 'v2/teste.html'), h);
}
module.exports = { monta, fechado, CHAVE }; if (require.main === module) { monta(); console.log('montado'); }
