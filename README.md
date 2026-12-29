# Almas do Trigal

Dois jogos 3D calmos de ceifar trigo, feitos para o navegador (WebGL2 e Web Audio, sem bibliotecas).

**Jogar:** https://nadrjmv.github.io/almas-do-trigal/

- `v1/`: Almas do Trigal, um campo e quatro estações
- `v2/`: Almas do Trigal II, cinco capítulos, raízes permanentes, papéis, diário, cinco anos que mudam o campo, tempo diferente em cada campo, achados raros, dois caminhos por campo, segunda safra, uma fazenda que guarda marcas, foices e modo foto
- `baixar/almas-do-trigal.zip`: os dois jogos para rodar sem instalar nada

## Jogar baixado

Baixe o zip em `baixar/`, extraia tudo e abra `index.html` no Chrome, Edge ou Firefox. Funciona sem internet (só as letras mudam para uma fonte do sistema).

## Controles

| | Computador | Celular |
|---|---|---|
| Ceifar | segurar o mouse | segurar o dedo no campo |
| Andar | W A S D | círculo à esquerda |
| Olhar | mouse livre na v2 (Esc solta); na v1, cursor na lateral ou Q e E | arrastar o dedo |
| Melhorias | Tab | botão Melhorias |
| Poderes | 1 e 2 | botões à direita |
| Sentar e mapa (v2) | F e M | botão Sentar no banco |

O progresso fica salvo no navegador de cada aparelho. Na versão 2, dá para levá-lo a outro aparelho em Melhorias, Memórias, Salvar uma cópia.

Na versão 2, a tecla P (ou Ajustes, Modo foto) abre o modo foto.

## Checagens

`node testes/verifica.js` confere salvamento, caminhos e segunda safra da versão 2. `node testes/ritmo.js 1 2 5` mede a duração dos campos com um jogador automático (semente, ano, campos).
