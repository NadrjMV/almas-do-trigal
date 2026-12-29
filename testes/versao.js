'use strict';
// Carimba a versão 2 com uma identificação tirada do conteúdo dos arquivos. Rodar antes de publicar: node testes/versao.js
const fs = require('fs'), path = require('path'), crypto = require('crypto'), D = path.join(__dirname, '..', 'v2'), le = f => fs.readFileSync(path.join(D, f), 'utf8').replace(/\r\n/g, '\n');
const limpo = h => h.replace(/ data-versao="[^"]*"/, '').replace(/ data-quando="[^"]*"/, '').replace(/((?:href="style\.css|src="js\/\w+\.js))\?v=\w+/g, '$1');
const calcula = () => { const h = crypto.createHash('sha256').update(limpo(le('index.html'))).update(le('style.css')); for (const f of fs.readdirSync(D + '/js').sort()) h.update(f).update(le('js/' + f)); return h.digest('hex').slice(0, 10); };
function carimba() {
  const v = calcula(), atual = JSON.parse(fs.existsSync(D + '/versao.json') ? le('versao.json') : '{}'); if (atual.v === v && le('index.html').includes(`data-versao="${v}"`)) return v;
  const d = new Date(), n = x => String(x).padStart(2, '0'), q = `${n(d.getDate())}/${n(d.getMonth() + 1)} às ${n(d.getHours())}:${n(d.getMinutes())}`;
  fs.writeFileSync(D + '/index.html', limpo(le('index.html')).replace('<html lang="pt-BR">', `<html lang="pt-BR" data-versao="${v}" data-quando="${q}">`).replace(/(href="style\.css|src="js\/\w+\.js)"/g, `$1?v=${v}"`)); fs.writeFileSync(D + '/versao.json', JSON.stringify({ v, q }) + '\n'); return v;
}
module.exports = { calcula }; if (require.main === module) console.log('versão ' + carimba());
