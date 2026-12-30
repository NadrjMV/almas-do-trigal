# Monta os zips a partir dos arquivos do repositório. Uso, na raiz: python testes/pacotes.py
#   baixar/almas-do-trigal.zip: o jogo, para abrir sem internet
#   divulgacao/itch/souls-of-the-wheatfield-itch.zip: só o jogo, com index.html na raiz, como o itch.io pede
import os, re, zipfile

def arquivos(pasta):
    return sorted(os.path.join(d, f).replace(os.sep, '/') for d, _, fs in os.walk(pasta) for f in fs if f != 'teste.html')

def grava(destino, itens):
    os.makedirs(os.path.dirname(destino), exist_ok=True)
    with zipfile.ZipFile(destino + '.tmp', 'w', zipfile.ZIP_DEFLATED) as z:
        for nome, dados in itens: z.writestr(nome, dados)
    os.replace(destino + '.tmp', destino); print('ok', len(itens), destino)

le = lambda f: open(f, 'rb').read()
casa = le('index.html').decode('utf8').replace('url=v2/"', 'url=v2/index.html"').replace('href="v2/"', 'href="v2/index.html"')
grava('baixar/almas-do-trigal.zip', [('almas-do-trigal/index.html', casa)] + [('almas-do-trigal/' + f, le(f)) for f in ['README.md'] + arquivos('v2') if f != 'v2/versao.json'])
# no itch.io quem atualiza é o próprio site: sem carimbo, o jogo não procura versão nova
def pagina(b): return re.sub(r' data-(versao|quando)="[^"]*"', '', b.decode('utf8')).encode('utf8')
grava('divulgacao/itch/souls-of-the-wheatfield-itch.zip', [(f[3:], pagina(le(f)) if f == 'v2/index.html' else le(f)) for f in arquivos('v2') if f != 'v2/versao.json'])
