# Almas do Trigal

Um jogo 3D calmo de ceifar trigo, feito para o navegador (WebGL2 e Web Audio, sem bibliotecas).

**Jogar:** https://nadrjmv.github.io/almas-do-trigal/

**Play in English:** https://nadrjmv.github.io/almas-do-trigal/en/ (Souls of the Wheatfield)

- `v2/`: o jogo, com cinco capítulos, raízes permanentes, papéis, diário, cinco anos que mudam o campo, tempo diferente em cada campo, achados raros, dois caminhos por campo, segunda safra, uma fazenda que guarda marcas, foices e modo foto
- `baixar/almas-do-trigal.zip`: o jogo para rodar sem instalar nada

## Jogar baixado

Baixe o zip em `baixar/`, extraia tudo e abra `index.html` no Chrome, Edge ou Firefox. Funciona sem internet (só as letras mudam para uma fonte do sistema).

## Controles

| | Computador | Celular |
|---|---|---|
| Ceifar | segurar o mouse | segurar o dedo no campo |
| Andar | W A S D | círculo à esquerda |
| Olhar | mouse livre (Esc solta) | arrastar o dedo |
| Melhorias | Tab | botão Melhorias |
| Poderes | 1 e 2 | botões à direita |
| Sentar e mapa | F e M | botão Sentar no banco |

O progresso fica salvo no navegador de cada aparelho. Dá para levá-lo a outro aparelho em Melhorias, Memórias, Salvar uma cópia.

A tecla P (ou Ajustes, Modo foto) abre o modo foto.

## Código

O código fica em `fonte/js`. `node testes/versao.js` junta tudo em `v2/jogo.js`, o arquivo que vai ao ar, e cria `v2/teste.html`, uma versão aberta para testar no computador, com progresso separado.

## Checagens

`node testes/verifica.js` confere salvamento, caminhos e segunda safra. `node testes/ritmo.js 1 2 5` mede a duração dos campos com um jogador automático (semente, ano, campos).

`python testes/pacotes.py` monta o zip para baixar e o zip do itch.io (em `divulgacao/`, fora do repositório).

O jogo está em português e inglês: os textos ficam em `fonte/js/idioma.js`. O endereço do botão "O que achou do jogo?" é a constante `OPINIAO`, no começo de `fonte/js/game.js`; vazia, o botão não aparece.
