(() => {
'use strict';
const requestAnimationFrame = window.requestAnimationFrame.bind(window);
for (const o of [Math, JSON, Array.prototype]) for (const k of Object.getOwnPropertyNames(o)) if (typeof o[k] === 'function' && k !== 'constructor') Object.defineProperty(o, k, { writable: false, configurable: false });
for (const o of [Object.prototype, Array.prototype, Math, JSON]) Object.preventExtensions(o);
'use strict';
// Português é o original; o inglês sai deste dicionário. {0}, {1}... são os valores encaixados na frase.
const INGLES = {
  // página
  'Almas do Trigal': 'Souls of the Wheatfield', 'Campo de trigo': 'Wheat field', 'Campo ceifado': 'Field harvested', 'Melhorias': 'Upgrades', 'Ajustes': 'Settings', 'Atualizar': 'Update', 'Mapa do que falta ceifar': 'Map of the wheat still standing',
  'Sentar no banco': 'Sit on the bench', 'Terminar o campo': 'Finish the field', 'Raízes': 'Roots', 'Memórias': 'Memories', 'almas': 'souls', 'sementes': 'seeds', 'Voltar ao campo': 'Back to the field', 'Voltar': 'Back',
  'Diário': 'Journal', 'Papéis': 'Notes', 'Achados': 'Discoveries', 'Foices': 'Scythes', 'Números': 'Numbers', 'Levar para outro aparelho': 'Move to another device', 'Salvar uma cópia': 'Save a copy', 'Abrir uma cópia': 'Open a copy', 'Abrir uma cópia substitui o progresso deste aparelho.': 'Opening a copy replaces the progress on this device.',
  'Música': 'Music', 'Efeitos e vento': 'Effects and wind', 'Velocidade do olhar': 'Look speed', 'Gráficos': 'Graphics', 'Automático': 'Automatic', 'Ultra (placa de vídeo forte)': 'Ultra (strong graphics card)', 'Ultra (experimental no celular)': 'Ultra (experimental on phones)', 'Alto': 'High', 'Médio': 'Medium', 'Baixo': 'Low', 'Mostrar quadros por segundo': 'Show frames per second',
  'Segure o dedo no campo para ceifar e arraste para olhar. Ande com o círculo à esquerda.': 'Hold a finger on the field to reap and drag to look around. Walk with the circle on the left.',
  'Segure o botão do mouse para ceifar. Ande com W A S D e olhe em volta com o mouse. Esc solta o mouse e abre este menu. Tab abre as melhorias, F senta no banco, M esconde o mapa, P abre o modo foto.': 'Hold the mouse button to reap. Walk with W A S D and look around with the mouse. Esc frees the mouse and opens this menu. Tab opens the upgrades, F sits on the bench, M hides the map, P opens photo mode.',
  'Modo foto': 'Photo mode', 'Tela cheia': 'Full screen', 'Recomeçar do zero': 'Start over', 'Continuar': 'Continue', 'Procurar atualização': 'Check for updates', 'Plantar raízes': 'Plant roots', 'Papel encontrado': 'Note found', 'Guardar': 'Keep it',
  'Fique o quanto quiser. Toque ou aperte uma tecla para levantar.': 'Stay as long as you like. Tap or press any key to stand up.', 'Aproximar': 'Zoom', 'Fotografar': 'Take photo', 'Cinco campos, sete papéis e um banco para descansar.': 'Five fields, seven notes and a bench to rest on.', 'Semeando o campo': 'Sowing the field', 'Atualizar o jogo': 'Update the game', 'O que achou do jogo?': 'What did you think of the game?',
  // números e unidades
  '{0} mil': '{0}K', '{0} mi': '{0}M', '{0} bi': '{0}B', '{0} espigas': '{0} stalks', '{0} s por golpe': '{0} s per swing', '{0} m de raio': '{0} m radius', '{0} alma por espiga': '{0} soul per stalk', '{0} almas por espiga': '{0} souls per stalk', '{0} m por segundo': '{0} m per second', '{0} das espigas': '{0} of stalks', '{0} s de duração': 'Lasts {0} s', '{0} de chance': '{0} chance', '{0} de seguir adiante': '{0} chance to spread on', '{0} ratos': '{0} rats', '{0} m por mordida': '{0} m per bite', '{0} corvos': '{0} crows', '{0} m por mergulho': '{0} m per dive', '{0} m, a cada {1} s': '{0} m, every {1} s',
  'Sem segurar o botão': 'No need to hold the button', 'Só enquanto segura': 'Only while you hold', 'Nenhuma': 'None', 'Fechado': 'Locked', 'Ativo': 'Active', 'Seguindo você': 'Following you', 'Caçando sobras': 'Hunting leftovers',
  // melhorias
  'Braçada': 'Armful', 'Mais espigas a cada golpe da foice.': 'More stalks with every swing.', 'Mão leve': 'Light Hand', 'A foice volta mais depressa.': 'The scythe comes back faster.', 'Alcance': 'Reach', 'O círculo da foice cresce.': 'The scythe\u2019s circle grows.', 'Almas densas': 'Dense Souls', 'Cada espiga guarda mais almas.': 'Each stalk holds more souls.', 'Foice viva': 'Living Scythe', 'Ela ceifa sozinha onde você olhar.': 'It reaps on its own wherever you look.',
  'Passo manso': 'Gentle Step', 'Caminhe mais rápido entre as fileiras.': 'Walk faster between the rows.', 'Espigas douradas': 'Golden Stalks', 'Algumas espigas brilham e valem 15 vezes mais.': 'Some stalks glow and are worth 15 times more.', 'Hora dourada': 'Golden Hour', 'Poder: por alguns segundos, tudo vale o triplo.': 'Power: for a few seconds, everything is worth triple.', 'Esporos': 'Spores', 'Reação em cadeia: a espiga que você corta pode infectar as vizinhas.': 'Chain reaction: a stalk you cut can infect its neighbours.', 'Virulência': 'Virulence', 'Chance de uma espiga ceifada soltar esporos.': 'Chance for a reaped stalk to release spores.', 'Nuvem': 'Cloud', 'O veneno alcança mais longe.': 'The poison reaches further.', 'Contágio': 'Contagion', 'Uma nuvem pode dar origem a outra, e a outra.': 'One cloud can start another, and another.',
  'Ratos': 'Rats', 'Correm nos seus calcanhares e roem o que estiver em volta. Só trabalham enquanto você anda.': 'They run at your heels and gnaw whatever is around. They only work while you walk.', 'Ninhada': 'Litter', 'Mais ratos na sua sombra.': 'More rats in your shadow.', 'Dentes': 'Teeth', 'Cada mordida leva um tufo maior.': 'Each bite takes a bigger tuft.', 'Corvos': 'Crows', 'Caçam longe de você: vão atrás das sobras que ficaram isoladas pelo campo.': 'They hunt far from you, chasing the leftovers scattered across the field.', 'Bando': 'Flock', 'Mais corvos no céu.': 'More crows in the sky.', 'Bico largo': 'Wide Beak', 'Cada mergulho leva mais trigo.': 'Each dive takes more wheat.', 'Vendaval': 'Gale', 'Poder: abre um corredor longo na direção em que você olha.': 'Power: opens a long corridor in the direction you look.', 'Fôlego': 'Breath', 'O vendaval vai mais longe e volta antes.': 'The gale goes further and returns sooner.',
  'completo': 'complete', '{0} de {1}': '{0} of {1}', 'Completo': 'Complete', 'Chega no capítulo {0}': 'Arrives in chapter {0}', 'Precisa de {0}': 'Needs {0}', '{0} almas': '{0} souls',
  // capítulos, anos e climas
  'O roçado': 'The Clearing', 'Um pedaço de terra redondo, do tamanho de uma lembrança.': 'A round patch of land, the size of a memory.', 'Foice e esporos': 'Scythe and spores', 'A faixa do rio': 'The River Strip', 'O trigo segue o caminho de um rio que secou.': 'The wheat follows the path of a river that ran dry.', 'Ratos e espigas douradas': 'Rats and golden stalks', 'Os anéis': 'The Rings', 'Alguém plantou em círculos. Alguém andou em círculos.': 'Someone planted in circles. Someone walked in circles.', 'As ilhas': 'The Islands', 'Na névoa, cada moita parece a última.': 'In the mist, every thicket looks like the last.', 'O trigal inteiro': 'The Whole Wheatfield', 'Do moinho à porteira, tudo de uma vez.': 'From the mill to the gate, all at once.', 'Todas as habilidades': 'Every ability',
  'As flores': 'The Flowers', 'flores nascem onde você ceifou, e entre elas o passo fica mais leve': 'flowers grow where you have reaped, and your step is lighter among them', 'Onde a foice passou, alguma coisa resolveu brotar.': 'Where the scythe passed, something decided to bloom.', 'As almas no vento': 'Souls on the Wind', 'almas soltas vagam pelo campo, chegue perto para recolher': 'stray souls wander the field, walk close to gather them', 'Algumas almas não vieram com você. Ainda estão por aí.': 'Some souls did not come with you. They are still out there.', 'As folhas velhas': 'The Old Leaves', 'uma espiga dourada leva as vizinhas com ela': 'a golden stalk takes its neighbours along', 'As árvores envelheceram, e nenhuma parece se importar.': 'The trees have grown old, and none of them seem to mind.', 'O campo se refaz': 'The Field Renews', 'a luz não vai mais embora, e o campo se entrega mais cedo': 'the light no longer leaves, and the field gives in sooner', 'O verde voltou sem pedir licença.': 'The green came back without asking.',
  'Neblina baixa': 'Low fog', 'Só se vê de perto, com mais almas soltas': 'You only see up close, with more stray souls', 'Neblina baixa. Só se vê de perto, e as almas soltas acendem no caminho.': 'Low fog. You only see up close, and stray souls light the way.', 'Trigo molhado': 'Wet wheat', 'Foice mais lenta, almas em dobro': 'Slower scythe, double souls', 'Trigo molhado. A foice pesa mais, e cada alma vale o dobro.': 'Wet wheat. The scythe is heavier, and every soul counts double.', 'Noite de vaga-lumes': 'Firefly night', 'As luzes levam a cantos dourados': 'The lights lead to golden corners', 'Noite de vaga-lumes. Siga as luzes: elas conhecem um canto dourado.': 'Firefly night. Follow the lights: they know a golden corner.', 'Vento forte': 'Strong wind', 'O golpe a favor dele abre um corredor': 'Swinging with it opens a corridor', 'Vento forte. Ceife a favor dele e o golpe vai mais longe.': 'Strong wind. Reap along with it and your swing goes further.',
  // foices
  'Foice de sempre': 'The Usual Scythe', 'Sua desde o começo': 'Yours from the start', 'Ferro antigo': 'Old Iron', 'Ceife 100 mil espigas': 'Reap 100 thousand stalks', 'Madeira e bronze': 'Wood and Bronze', 'Ceife 100 espigas douradas': 'Reap 100 golden stalks', 'Prata lunar': 'Moon Silver', 'Termine Os anéis': 'Finish The Rings', 'Foice das memórias': 'Scythe of Memories', 'Leia os sete papéis e sente no banco no fim do ano': 'Read all seven notes and sit on the bench at the end of the year', 'Foice dos achados': 'Scythe of Discoveries', 'Encontre os cinco achados': 'Find all five discoveries', 'Na sua mão': 'In your hand', 'Usar': 'Use',
  // achados
  'A espiga gigante': 'The Giant Stalk', 'Passou da altura do espantalho.\nNinguém teve coragem de colher antes de você.': 'It outgrew the scarecrow.\nNo one dared to reap it before you.', 'Ela secou em pé, amarrada ao espantalho.': 'It dried standing, tied to the scarecrow.', 'Algo alto brilha no meio do trigo': 'Something tall glows amid the wheat', 'Mais alta que você, brilha de longe': 'Taller than you, it glows from afar',
  'O cervo': 'The Deer', 'Ele veio porque você ficou parado.\nFoi embora sem fazer barulho.': 'It came because you stood still.\nIt left without a sound.', 'De vez em quando ele volta para ver você trabalhar.': 'Now and then it returns to watch you work.', 'Há rastros de cervo na terra': 'There are deer tracks in the soil', 'Foge de quem anda, chega perto de quem espera': 'It flees those who walk and nears those who wait',
  'O celeiro aberto': 'The Open Barn', 'Alguém deixou a lamparina acesa.\nO café ainda estava morno.': 'Someone left the lamp burning.\nThe coffee was still warm.', 'A janela do celeiro ficou acesa.': 'The barn window stayed lit.', 'Alguém acendeu uma luz no celeiro': 'Someone lit a lamp in the barn', 'Uma luz onde sempre houve porta fechada': 'A light where there was always a closed door',
  'O desenho no trigo': 'The Drawing in the Wheat', 'De dentro não se entende.\nDe cima, parece um convite.': 'From inside, it makes no sense.\nFrom above, it looks like an invitation.', 'Alguém repetiu o desenho na parede do celeiro.': 'Someone copied the drawing onto the barn wall.', 'Um desenho que só se vê de cima': 'A drawing you can only see from above', 'Só se enxerga de cima, no mapa': 'Only visible from above, on the map',
  'O piano no campo': 'The Piano in the Field', 'Afinado, no meio do nada.\nA música que toca aqui veio dele.': 'In tune, in the middle of nowhere.\nThe music you hear came from it.', 'Agora ele fica ao lado do celeiro. Chegue perto e ele toca.': 'It now stands beside the barn. Walk close and it plays.', 'Uma música vem de longe': 'Music drifts from far away', 'Um móvel que não devia estar ali': 'A piece of furniture that should not be there',
  // papéis
  'Pregado perto do espantalho': 'Pinned near the scarecrow', 'Vesti nele a sua camisa azul.\nDe longe, no fim da tarde, eu ainda aceno.': 'I dressed him in your blue shirt.\nFrom afar, in the late afternoon, I still wave.', 'Letra apressada': 'Hurried handwriting', 'O rio foi embora numa terça.\nO trigo cresceu assim mesmo, seguindo a curva,\ncomo quem não foi avisado.': 'The river left on a Tuesday.\nThe wheat grew anyway, following the bend,\nas if no one had told it.', 'Na frente do celeiro': 'In front of the barn', 'Quarenta sacas e nenhuma pesa como devia.\nQuando encosto o ouvido, parece gente dormindo.': 'Forty sacks, and none weighs what it should.\nWhen I press my ear to them, it sounds like people sleeping.', 'Papel dobrado muitas vezes': 'A note folded many times', 'Contei os anéis: um por ano.\nParei de contar quando percebi\nque havia mais anéis do que anos.': 'I counted the rings: one for each year.\nI stopped when I realised\nthere were more rings than years.', 'Úmido de névoa': 'Damp with mist', 'Perguntei de quem eram as pegadas.\nServiram direitinho nas minhas botas.': 'I asked whose footprints they were.\nThey fit my boots perfectly.', 'Escrito a lápis': 'Written in pencil', 'Quem planta pede para ficar.\nQuem colhe deixa ir.\nEu só aprendi a primeira parte.': 'Those who plant ask things to stay.\nThose who reap let them go.\nI only learned the first part.', 'O último, sem assinatura': 'The last one, unsigned', 'Se você chegou até aqui com a foice na mão,\nentão eu finalmente aprendi.\nPode soltar.': 'If you have come this far, scythe in hand,\nthen I have finally learned.\nYou can let go.',
  // raízes
  'Bolso cheio': 'Full Pocket', 'Comece cada campo já com almas.': 'Start every field with souls.', '{0} almas no começo': '{0} souls at the start', 'Começa sem almas': 'Starts with no souls', 'Colheita rica': 'Rich Harvest', 'Toda alma vale mais, para sempre.': 'Every soul is worth more, forever.', '+{0}% por espiga': '+{0}% per stalk', 'Nada ainda': 'Nothing yet', 'Mão antiga': 'Old Hand', 'Mais espigas por golpe desde o primeiro.': 'More stalks per swing from the very first.', '+{0} por golpe': '+{0} per swing', 'Pés que lembram': 'Feet That Remember', 'Caminhe mais rápido em qualquer campo.': 'Walk faster in any field.', '+{0}% de velocidade': '+{0}% speed', 'Boa vizinhança': 'Good Neighbours', 'Todas as melhorias custam menos.': 'All upgrades cost less.', '-{0}% no preço': '-{0}% cost', 'Olho de ouro': 'Golden Eye', 'Espigas douradas nascem em todo campo.': 'Golden stalks grow in every field.', 'Esporos de herança': 'Inherited Spores', 'Comece todo campo com os Esporos abertos.': 'Start every field with Spores unlocked.', 'Já nascem abertos': 'Unlocked from the start', 'Precisa comprar a cada campo': 'Must be bought in each field', 'Foice desperta': 'Waking Scythe', 'Comece todo campo com a Foice viva.': 'Start every field with the Living Scythe.', 'Já nasce desperta': 'Awake from the start',
  'Raízes nunca se perdem. Plante agora ou guarde as sementes para depois.': 'Roots are never lost. Plant now or keep the seeds for later.', 'Almas e melhorias ficam neste campo. Sementes e raízes seguem com você. Ao terminar aqui você ganha {0}: {1} pelo campo{2} e {3} pelas {4} melhorias. {5} para mais uma.': 'Souls and upgrades stay in this field. Seeds and roots go with you. Finishing here earns you {0}: {1} for the field{2} and {3} for {4} upgrades. {5} for one more.', ', {0} pelo caminho tranquilo': ', {0} for the quiet path', 'Falta 1 compra': '1 purchase to go', 'Faltam {0} compras': '{0} purchases to go', 'Completa': 'Complete', '{0} sementes': '{0} seeds',
  // durante o campo
  'O trigo rebrotou': 'The wheat grew back', 'A luz voltou com ele, e a cor já é outra.': 'The light came back with it, in a different colour.', 'Última safra deste campo, com mais espigas douradas': 'The last harvest of this field, with more golden stalks', '+{0} almas e {1}': '+{0} souls and {1}', '1 semente': '1 seed',
  'O vento passa e não encontra nada para curvar.': 'The wind passes and finds nothing left to bend.', 'Daqui dá para ver o espantalho. Ele ainda acena.': 'You can see the scarecrow from here. He is still waving.', 'Você acena de volta.': 'You wave back.', 'Pode soltar.': 'You can let go.', 'Ainda há papéis no campo. Ele espera.': 'There are still notes in the field. It can wait.',
  '{0} fps, nitidez {1}%': '{0} fps, resolution {1}%', '{0}% ceifado, {1}': '{0}% reaped, {1}', 'segunda safra': 'second harvest', 'primeira safra': 'first harvest',
  'Segure o botão do mouse para ceifar e arraste para olhar': 'Hold the mouse button to reap and drag to look', 'Clique no campo para olhar em volta com o mouse': 'Click the field to look around with the mouse', 'Não há mais nada a ceifar. O banco sob a árvore espera por você.': 'There is nothing left to reap. The bench under the tree is waiting for you.', 'Segure o dedo na tela para ceifar e arraste para olhar': 'Hold a finger on the screen to reap and drag to look', 'Segure o botão do mouse sobre o trigo para ceifar': 'Hold the mouse button over the wheat to reap', 'Você já tem almas: toque em Melhorias': 'You have souls now: tap Upgrades', 'Você já tem almas: aperte Tab e escolha uma melhoria': 'You have souls now: press Tab and choose an upgrade', 'Ande com o círculo à esquerda': 'Walk with the circle on the left', 'Ande com W A S D e olhe em volta com o mouse': 'Walk with W A S D and look around with the mouse', 'O trigo acabou, mas ainda há algo neste campo': 'The wheat is gone, but something remains in this field', 'As últimas espigas se entregam': 'The last stalks give in', 'Um banco. Dá para sentar e só ouvir.': 'A bench. You can sit and just listen.', 'Os ratos só roem enquanto você anda': 'The rats only gnaw while you walk', 'Tem alguém olhando para você. Tente ficar parado.': 'Someone is watching you. Try standing still.', 'Há algo diferente neste campo': 'Something is different in this field',
  // fim de campo
  'Mais uma volta': 'One more turn', 'O trigal descansa': 'The wheatfield rests', 'Capítulo {0} colhido': 'Chapter {0} reaped', '{0} Se quiser voltar, o ano recomeça e o campo já não será o mesmo.': '{0} If you wish to return, the year begins again, and the field will not be the same.', '{0} espigas em silêncio.': '{0} stalks in silence.', 'Campo terminado': 'Field finished', '{0} melhorias compradas, 1 a cada {1}': '{0} upgrades bought, 1 for every {1}', 'Caminho tranquilo': 'Quiet path', 'Nova foice, em Memórias': 'New scythe, in Memories', 'Sementes para plantar': 'Seeds to plant', 'Capítulo {0}': 'Chapter {0}', 'Ano {0}': 'Year {0}', '{0}: {1}. Por onde você vai?': '{0}: {1}. Which way will you go?', 'Céu aberto': 'Clear sky', 'Um campo como os de antes': 'A field like the ones before', 'Caminho tranquilo, +{0} sementes': 'Quiet path, +{0} seeds', 'Ano {0}: {1}': 'Year {0}: {1}', 'Novo neste campo: {0}': 'New in this field: {0}',
  // memórias
  'Ainda no campo': 'Still in the field', 'Ainda não encontrado': 'Not found yet', '{0}, a primeira no ano {1}': '{0}, first in year {1}', 'Visto uma vez': 'Seen once', 'Visto {0} vezes': 'Seen {0} times', 'Ano {0}, capítulo {1}': 'Year {0}, chapter {1}', 'Espigas': 'Stalks', 'Almas': 'Souls', 'Duração': 'Duration', 'Tempo do dia': 'Weather', 'Achado': 'Discovery', 'Cada campo terminado vira uma página aqui.': 'Every field you finish becomes a page here.', 'Neste campo': 'In this field', 'Espigas ceifadas': 'Stalks reaped', 'Almas recolhidas': 'Souls gathered', 'Tempo': 'Time', 'Desde o começo': 'Since the beginning', 'Maior reação de esporos': 'Largest spore reaction', 'Campos terminados': 'Fields finished', 'Ano atual': 'Current year', 'Tempo no trigal': 'Time in the wheatfield', 'Papel {0} de {1}, mais 1 semente': 'Note {0} of {1}, plus 1 seed',
  // avisos
  'O progresso foi alterado fora do jogo, então voltamos ao último que estava certo.': 'Your progress was changed outside the game, so we went back to the last good one.',
  'Esta cópia foi alterada fora do jogo e não abre. Seu progresso aqui continua igual.': 'This copy was changed outside the game and will not open. Your progress here is unchanged.',
  'Este navegador não deixa salvar, então não há o que copiar.': 'This browser does not allow saving, so there is nothing to copy.', 'Cópia criada. Abra este mesmo menu no outro aparelho e escolha o arquivo.': 'Copy created. Open this same menu on the other device and choose the file.', 'Este arquivo não é uma cópia do Almas do Trigal. Nada foi alterado.': 'This file is not a copy of this game. Nothing was changed.', 'Foto salva nos downloads': 'Photo saved to your downloads', 'Tela cheia indisponível aqui': 'Full screen is not available here', 'Apagar tudo mesmo?': 'Really erase everything?',
  'Ultra a {0} quadros por segundo, com {1}% da resolução': 'Ultra at {0} frames per second, at {1}% resolution', 'Este aparelho não abriu o Ultra. Ficou no Alto.': 'This device could not open Ultra. It stayed on High.', 'O Ultra não terminou de abrir da última vez, então o jogo voltou ao Alto.': 'Ultra did not finish opening last time, so the game went back to High.', 'Preparando o Ultra': 'Preparing Ultra', 'Entrar no campo': 'Enter the field',
  'Este navegador não abriu os gráficos 3D (WebGL2). Ative a aceleração de hardware ou tente outro navegador.': 'This browser could not open 3D graphics (WebGL2). Turn on hardware acceleration or try another browser.', 'O campo não conseguiu abrir neste aparelho. Atualize o navegador ou o driver de vídeo e tente de novo.': 'The field could not open on this device. Update your browser or graphics driver and try again.',
  'Procurando': 'Checking', 'Sem conexão com o site. Tente de novo daqui a pouco.': 'Could not reach the site. Try again in a moment.', 'Atualizar agora': 'Update now', 'Saiu uma versão nova. Seu progresso continua.': 'A new version is out. Your progress stays.', 'Você já está na mais nova, de {0}': 'You already have the newest one, from {0}', 'Versão de {0}': 'Version from {0}', 'Atualizando': 'Updating', 'A versão nova ainda está chegando ao site. Tente de novo em um minuto.': 'The new version is still reaching the site. Try again in a minute.', 'A atualização não baixou. Verifique a internet e tente de novo.': 'The update did not download. Check your connection and try again.', 'Jogo atualizado. Seu progresso está aqui.': 'Game updated. Your progress is here.'
};
// ordem: o que veio no endereço (?lang=en), o que a pessoa escolheu, o idioma do navegador
const IDIOMA = (() => {
  const ok = v => v === 'pt' || v === 'en'; let v = null;
  try { const u = new URL(location.href), p = u.searchParams.get('lang'); if (ok(p)) { v = p; try { localStorage.setItem('almas-idioma', p); u.searchParams.delete('lang'); history.replaceState(null, '', u.pathname + u.search + u.hash); } catch { /* sem armazenamento: o endereço segue dizendo o idioma */ } } } catch { /* endereço ilegível */ }
  if (!v) try { const g = localStorage.getItem('almas-idioma'); if (ok(g)) v = g; } catch { /* sem armazenamento */ }
  return v || (/^pt\b/i.test(navigator.language || 'pt') ? 'pt' : 'en');
})();
const EN = IDIOMA === 'en', LOCAL = EN ? 'en-US' : 'pt-BR', faltas = new Set();
function TX(s, ...v) { let r = s; if (EN && s) { r = Object.hasOwn(INGLES, s) ? INGLES[s] : (faltas.add(s), s); } return v.length ? r.replace(/\{(\d)\}/g, (_, i) => v[i]) : r; }
function verte(o) { // traduz os textos de uma tabela do jogo, sem mexer em números, desenhos e funções
  if (!EN || !o) return o; for (const k of ['n', 'd', 't', 'p', 'b', 'm', 'r', 'novo', 'como', 'sinal', 'dica']) if (typeof o[k] === 'string') o[k] = TX(o[k]); return o;
}
if (EN) {
  document.documentElement.lang = 'en'; document.title = TX('Almas do Trigal');
  for (const e of document.querySelectorAll('body *')) {
    if (e.dataset.pronto !== undefined || e.tagName === 'SCRIPT' || e.tagName === 'KBD') continue; const a = e.getAttribute('aria-label'); if (a) e.setAttribute('aria-label', TX(a));
    for (const n of e.childNodes) if (n.nodeType === 3 && /[a-zà-ú]/i.test(n.data)) { const s = n.data.trim(); n.data = n.data.replace(s, () => TX(s)); }
  }
}

'use strict';
// Todos os shaders do jogo (WebGL2, sem biblioteca).
const SH = {};

// Altura do terreno: a mesma conta existe em JS (hgt, em render.js). Mude as duas juntas.
SH.common = `#version 300 es
precision highp float; precision highp int; precision highp sampler2DShadow; precision highp sampler3D;
uniform mat4 uVP, uSM; uniform vec3 uEye, uSun, uSunC, uAmb, uFog; uniform float uT, uFogD;
uniform sampler2DShadow uShadow;
float hgt(vec2 p){
  float r=length(p), k=smoothstep(80.,230.,r);
  float b=.35*sin(p.x*.045+.6)*cos(p.y*.052)+.15*sin(p.x*.11+p.y*.07);
  return b+k*(12.*(.5+.5*sin(p.x*.013+1.3)*cos(p.y*.017-.4))+7.*(.5+.5*sin(p.x*.031+p.y*.023)));
}
float cloudSh(vec2 p){
  p=p*.028-vec2(uT*.035,uT*.012);
  float n=sin(p.x*1.7+sin(p.y*1.3))*cos(p.y*1.9+sin(p.x*.8)*1.4)+.5*sin(p.x*3.1-p.y*2.3);
  return mix(.5,1.,smoothstep(-.75,.25,n));
}
#ifdef ULTRA
// Ultra: mapa de perto (com o trigo dentro) por cima do mapa do cenário, os dois com borda macia
uniform mat4 uSN; uniform sampler2DShadow uShN;
#ifdef CEL
float macia(sampler2DShadow t, vec3 s, float r){ r*=.7; return .25*(texture(t,vec3(s.xy+vec2(r,r),s.z))+texture(t,vec3(s.xy+vec2(-r,r),s.z))+texture(t,vec3(s.xy+vec2(r,-r),s.z))+texture(t,vec3(s.xy-vec2(r,r),s.z))); }
#else
float macia(sampler2DShadow t, vec3 s, float r){ float a=0.; for(int i=-1;i<=1;i++) for(int j=-1;j<=1;j++) a+=texture(t,vec3(s.xy+vec2(i,j)*r,s.z)); return a/9.; }
#endif
float sombra1(vec3 w){ // uma leitura só, para os raios de sol
  vec3 q=(uSN*vec4(w,1.)).xyz*.5+.5; if(max(abs(q.x-.5),abs(q.y-.5))<.47&&q.z>0.&&q.z<1.) return texture(uShN,vec3(q.xy,q.z-.0004));
  vec3 s=(uSM*vec4(w,1.)).xyz*.5+.5; return max(abs(s.x-.5),abs(s.y-.5))<.5?texture(uShadow,vec3(s.xy,s.z-.0012)):1.;
}
float shadowAt(vec3 w){
  vec3 s=(uSM*vec4(w,1.)).xyz*.5+.5, q=(uSN*vec4(w,1.)).xyz*.5+.5; float k=smoothstep(.5,.44,max(abs(q.x-.5),abs(q.y-.5)))*step(0.,q.z)*step(q.z,1.), a=1.;
  if(k<1.&&all(greaterThan(s,vec3(0.)))&&all(lessThan(s,vec3(1.)))) a=macia(uShadow,vec3(s.xy,s.z-.0012),.00030);
  return k>0.?mix(a,macia(uShN,vec3(q.xy,q.z-.0004),.00042),k):a;
}
#else
float shadowAt(vec3 w){
  vec3 s=(uSM*vec4(w,1.)).xyz*.5+.5;
  if(any(lessThan(s,vec3(0.)))||any(greaterThan(s,vec3(1.)))) return 1.;
  return texture(uShadow,vec3(s.xy,s.z-.0025));
}
#endif
vec3 fogged(vec3 c, vec3 w){
  vec3 v=w-uEye; float d=length(v); v/=d;
  float f=1.-exp(-pow(d*uFogD,1.35));
  float g=pow(max(dot(v,uSun),0.),6.);
  return mix(c, uFog+uSunC*g*.10, f);
}
`;

SH.wheatV = SH.common + `
layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec2 aM;
layout(location=3) in vec4 iA; layout(location=4) in vec2 iS;
uniform vec4 uAim, uCanto; uniform float uGold, uGrow, uFar, uFlor, uRaj; uniform vec3 uW1,uW2,uW3,uStem,uGr,uSoil;
out vec3 vC; out vec3 vN; out vec3 vW; out vec3 vK;
#ifdef ULTRA
out vec3 vC0;
#endif
vec3 ilu(vec3 c0,float sh,float k,float ao,vec3 amb,float ny,float rot,float toco,float rs){ // cor final para uma quantidade de sol
  vec3 lit=uSunC*sh*k, c=c0*(lit+amb)*ao, ink=vec3(.030,.018,.030)*(1.+2.*max(ny,0.)), mid=uW1*vec3(.62,.22,.30)*(lit*.5+amb)*ao;
  c=mix(mix(c,mid,smoothstep(0.,.35,rot)),ink*(lit+amb)*1.6,smoothstep(.3,1.,rot));
  return mix(c,uSoil*rs*(uSunC*sh*.55+uAmb),toco*.92);
}
void main(){
  float rnd=iA.z, h=iA.w, dead=iS.y, age=dead>.5?max(0.,uT-iS.x):0.;
  bool grass=dead>2.5; if(grass){dead=0.;age=0.;} bool alive=dead<.5||age<=0.;
  bool flor=dead>.5&&age>4.&&fract(rnd*91.7)<uFlor; float fl=flor?smoothstep(4.,11.,age-fract(rnd*37.)*1.5)*smoothstep(0.,.03,uFlor-fract(rnd*91.7)):0.; if(flor){dead=0.;alive=true;}
  if(uFar>.5&&!alive&&age>1.3){gl_Position=vec4(2.,2.,2.,0.);return;}
  vec3 p=aP, n=aN; float part=aM.x; if(grass){ if(part<.5||part>1.5||uFar>.5){gl_Position=vec4(2.,2.,2.,0.);return;} p.xz*=1.35; p.y*=.85; }
  if(flor&&part>1.5){p.y=.74+(p.y-.74)*.28;p.xz*=1.9;}
  float toco=alive||flor?0.:smoothstep(.8,1.2,age)*smoothstep(7.,24.,distance(iA.xy,uEye.xz)); if(toco>0.){ p.xz*=1.+1.6*toco; p.y*=1.-.75*toco; } // de longe o toco engrossa, abaixa e some na terra, para não cintilar
  float yaw=rnd*233.; float c=cos(yaw), s=sin(yaw);
  p.xz=mat2(c,s,-s,c)*p.xz; n.xz=mat2(c,s,-s,c)*n.xz;
  float dR=distance(iA.xy,uEye.xz);
  float grow=smoothstep(0.,1.,(uT-uGrow)*.55-dR*.022); grow=mix(.02,1.,grow);
  float rot=0.;
  if(dead>1.5) rot=smoothstep(0.,1.5,age);
  if(part>1.5) p.xz*=1.-.62*rot;
  // curvatura do caule: caimento natural + vento + murchar
  float g1=sin(dot(iA.xy,vec2(.19,.11))-uT*1.25+sin(iA.y*.13)*1.5);
  float g2=sin(dot(iA.xy,vec2(.9,.55))-uT*2.6+rnd*3.);
  vec2 wd=normalize(vec2(.86,.5));
  float ra=rnd*611.; vec2 rd=vec2(cos(ra),sin(ra));
  vec2 bv=rd*(.16+.34*fract(rnd*57.))+wd*(.2+.24*g1+.07*g2)*(1.-rot);
  bv+=wd*uRaj*(.55+.35*g1)*(1.-rot);
  bv+=rd*rot*(2.0+1.3*fract(rnd*131.));
  vec2 away=iA.xy-uEye.xz; float ad=length(away);
  bv+=away/max(ad,.01)*smoothstep(1.15,.25,ad)*1.7*(1.-rot)*step(h,2.);
  float k=max(length(bv),.001); vec2 d=bv/k; vec2 q=vec2(-d.y,d.x);
  float a=k*p.y, ca=cos(a), sa=sin(a);
  float l=dot(p.xz,d), m=dot(p.xz,q);
  float along=(1.-ca)/k+l*ca, up=sa/k-l*sa;
  vec3 o=vec3(d.x*along+q.x*m, up, d.y*along+q.y*m);
  float nl=dot(n.xz,d), nm=dot(n.xz,q);
  n=vec3(d.x*(nl*ca+n.y*sa)+q.x*nm, n.y*ca-nl*sa, d.y*(nl*ca+n.y*sa)+q.y*nm);
  o*=h*(1.-.22*rot)*vec3(mix(.4,1.,grow),grow,mix(.4,1.,grow));
  if(h>2.) o.xz*=1.7;
  if(flor) o*=.55*fl;
  float glow=0.;
  if(dead>.5&&dead<1.5&&age>0.&&aP.y>.13){
    float fa=1.45*smoothstep(0.,.5,age), sh=1.-smoothstep(.42,.95,age);
    vec3 pv=vec3(0.,.13*h,0.); vec3 r=o-pv; float cf=cos(fa),sf=sin(fa);
    float al=dot(r.xz,rd), pe=dot(r.xz,vec2(-rd.y,rd.x));
    r=vec3(rd.x*(al*cf+r.y*sf)+-rd.y*pe, r.y*cf-al*sf, rd.y*(al*cf+r.y*sf)+rd.x*pe);
    o=pv+r*sh+vec3(rd.x,.55,rd.y)*sin(min(age*3.2,3.14))*.12*sh;
    glow=smoothstep(.25,.75,age)*(1.-smoothstep(.95,1.4,age)); // apaga junto com a espiga, senão a ponta do toco cintila
  }
  vec3 w=vec3(iA.x,hgt(iA.xy)-.02,iA.y)+o;
#ifdef DEPTH
  vC=vec3(0.); vN=n; vW=w; vK=vec3(0.); gl_Position=uVP*vec4(w,1.);
#else
  float v=aM.y, hy=clamp(o.y/max(h,.01),0.,1.1);
  vec3 col=part>1.5? mix(uW1,mix(uW2,uW3,v*v),smoothstep(0.,.75,v)) : mix(uStem*.55,uStem,v);
  if(part<.5) col=mix(col,uW2*.8,smoothstep(.45,1.,v));
  if(flor&&part>1.5){float q=fract(rnd*313.); col=(q<.42?vec3(.58,.34,.80):q<.78?vec3(.95,.89,.76):vec3(.86,.17,.11))*(.62+.38*v);}
  if(flor&&part<1.5) col=uGr*(.6+.7*v);
  if(grass) col=mix(uGr*.5,uGr*1.35,v);
  col*=.86+.28*fract(rnd*17.3);
  col=mix(col,col*vec3(1.08,.86,.72),fract(rnd*7.7)*.5);
#ifdef ULTRA
  float sh=cloudSh(iA.xy);
#else
  float sh=min(shadowAt(w+vec3(0.,.3,0.)),1.)*cloudSh(iA.xy);
#endif
  float ao=mix(.26,1.,smoothstep(.12,.85,hy));
  if(flor) ao=.9;
  vec3 V=normalize(w-uEye);
  float nl2=max(dot(n,uSun)*.62+.38,0.);
  float back=pow(max(dot(V,uSun),0.),4.);
  float wave=.9+.16*g1;
  float k0=(nl2*.72+back*(part>1.5?.62:.35))*wave;
  vec3 amb=uAmb*(.62+.38*n.y);
  vec3 em=vec3(0.);
  if(alive&&!flor&&part>1.5){
    float ins=smoothstep(uAim.z,uAim.z*.72,distance(iA.xy,uAim.xy))*uAim.w;
    em+=uW3*ins*(.16+.30*v);
    if(h>2.) em+=vec3(1.5,1.,.30)*(.42+.14*sin(uT*1.6))*(.3+v);
    if(distance(iA.xy,uCanto.xy)<uCanto.z){col*=vec3(1.,.62,.22);em+=vec3(.95,.46,.05)*(.42+.20*sin(uT*2.+rnd*900.))*(.4+v);}
    else if(rnd<uGold) em+=vec3(1.9,1.25,.35)*(.55+.35*sin(uT*2.4+rnd*9000.))*(.4+v);
  }
  if(!alive&&dead<1.5) em+=vec3(.20,.70,.60)*glow*.8*(.35+.65*v);
  if(rot>0.) em+=vec3(.20,.045,.16)*rot*(1.-rot)*1.3;
  float rs=.55+.35*fract(rnd*17.3); vC=ilu(col,sh,k0,ao,amb,n.y,rot,toco,rs)+em; vN=n; vW=w; vK=vec3(part,v,sh*(1.-rot)*(1.-toco));
#ifdef ULTRA
  vC0=ilu(col,0.,k0,ao,amb*1.12,n.y,rot,toco,rs)+em;
#endif
  gl_Position=uVP*vec4(w,1.);
#endif
}`;
SH.wheatF = SH.common + `
in vec3 vC; in vec3 vN; in vec3 vW; in vec3 vK; out vec4 o;

#ifdef ULTRA
in vec3 vC0;
void main(){ vec3 n=normalize(vN), V=normalize(uEye-vW); float sh=shadowAt(vW+n*.012), s=pow(max(dot(n,normalize(V+uSun)),0.),22.)*step(1.5,vK.x);
  o=vec4(max(fogged(mix(vC0,vC*1.10,mix(.16,1.,sh))+uSunC*s*.10*sh*vK.z,vW),0.),1.); }
#else
void main(){ o=vec4(max(fogged(vC,vW),0.),1.); }
#endif
`;

// grama em 3D (só no Ultra): uma grade de folhas que acompanha a câmera
SH.grassV = SH.common + `
layout(location=0) in vec2 aP; uniform sampler2D uField, uNoise; uniform vec3 uG1,uG2,uF; uniform float uHalf,uRaj; uniform vec2 uBase; out vec3 vA; out vec3 vW; out vec2 vK;
float h1(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
void main(){
  const int N=400; const float S=.115; vec2 c=uBase+vec2(gl_InstanceID%25,gl_InstanceID/25); vec2 m=mod(c,4096.); float a=h1(m), b=h1(m+17.3), e=h1(m+41.7);
  vec2 p=(c+vec2(a,b))*S, d=p-uEye.xz; float r=length(d); vec2 q=abs(p)-uHalf; bool dentro=max(q.x,q.y)<.25;
  float big=textureLod(uNoise,p*.021,0.).r, med=textureLod(uNoise,p*.13,0.).r, lim=float(N/2)*S;
  if(r>lim||(r>1.5&&dot(d/r,normalize(uF.xz+1e-4))<.1)||(dentro&&textureLod(uField,p/(uHalf*2.)+.5,0.).b<.62)){ gl_Position=vec4(2.,2.,2.,0.); return; }
  float h=(.10+.17*e+.20*smoothstep(.45,.8,med))*smoothstep(lim,lim*.55,r), v=aP.y, an=a*6.2832; vec2 s=vec2(cos(an),sin(an)), l=vec2(-s.y,s.x);
  float g=sin(dot(p,vec2(.19,.11))-uT*1.25+sin(p.y*.13)*1.5), k=v*v*h*(.35+.5*b); vec2 o=l*k+vec2(.86,.5)*v*v*h*(.22+.30*g+.8*uRaj);
  vec3 w=vec3(p.x+s.x*aP.x*(.006+.006*e+r*.0005)+o.x,hgt(p)-.01+v*h*(1.-.25*b),p.y+s.y*aP.x*(.006+.006*e+r*.0005)+o.y);
  vA=mix(uG1,uG2,smoothstep(.25,.75,big*.65+med*.35))*(.55+.75*v)*(.82+.4*e); vA=mix(vA,vA*vec3(1.45,1.12,.55),step(.86,b)*v); vW=w; vK=vec2(v,.35+.65*v); gl_Position=uVP*vec4(w,1.);
}`;
SH.grassF = SH.common + `
in vec3 vA; in vec3 vW; in vec2 vK; out vec4 o; uniform vec4 uAim;
void main(){ vec3 V=normalize(vW-uEye); float sh=shadowAt(vW)*cloudSh(vW.xz), b=pow(max(dot(V,uSun),0.),3.); vec3 c=vA*(uSunC*sh*(max(uSun.y,0.)*1.25+.12+b*.55*vK.x)+uAmb*.95)*vK.y; c+=vec3(.35,.95,.85)*uAim.w*.22*smoothstep(.09,.0,abs(distance(vW.xz,uAim.xy)-uAim.z)); o=vec4(fogged(c,vW),1.); }`;

// Ultra: oclusão ambiente (alfa) e raios de sol que atravessam a poeira (cor), em meia resolução
SH.auxF = SH.common + `
#ifdef CEL
const int NA=8, N=14;
#else
const int NA=14, N=28;
#endif
in vec2 vU; out vec4 o; uniform highp sampler2D uD; uniform vec3 uF,uR,uU; uniform vec2 uTan; uniform float uFeixe;
float zl(vec2 u){ float d=textureLod(uD,u,0.).r*2.-1.; return 2.*.06*900./(900.06-d*899.94); }
vec3 raio(vec2 u){ vec2 n=u*2.-1.; return uF+uR*n.x*uTan.x+uU*n.y*uTan.y; }
void main(){
  float z=zl(vU), j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); vec3 rd=raio(vU), p=rd*z; float ao=1.;
  if(z<70.){ vec2 e=1.5/vec2(textureSize(uD,0)); vec3 px=raio(vU+vec2(e.x,0.))*zl(vU+vec2(e.x,0.))-p, nx=p-raio(vU-vec2(e.x,0.))*zl(vU-vec2(e.x,0.)), py=raio(vU+vec2(0.,e.y))*zl(vU+vec2(0.,e.y))-p, ny=p-raio(vU-vec2(0.,e.y))*zl(vU-vec2(0.,e.y));
    vec3 n=normalize(cross(dot(px,px)<dot(nx,nx)?px:nx,dot(py,py)<dot(ny,ny)?py:ny)); float R=.75, a=0.; vec2 k=min(R/(z*uTan)*.5,vec2(.12));
    for(int i=0;i<NA;i++){ float f=(float(i)+.5+j*.5)/(float(NA)+.5), t=float(i)*2.39996+j*6.2832; vec2 u=vU+vec2(cos(t),sin(t))*k*f; vec3 v=raio(u)*zl(u)-p; float l=dot(v,v); a+=max(dot(v,n)-.03-z*.0015,0.)/(l+.03)*smoothstep(R*R*2.,R*R*.3,l); }
    ao=mix(clamp(1.-a*2.38/float(NA),.32,1.),1.,smoothstep(35.,70.,z)); }
  ao=mix(1.,ao,exp(-pow(z*length(rd)*uFogD,1.35)*1.5)); // a neblina cobre a oclusão junto com o objeto
  float L=length(rd), fim=min(z*L,75.); vec3 d=rd/L; float c=max(dot(d,uSun),0.), s=0.;
  for(int i=0;i<N;i++){ float t=(float(i)+j)/float(N); t*=t; vec3 w=uEye+d*fim*t; s+=sombra1(w)*cloudSh(w.xz-uSun.xz/max(uSun.y,.1)*w.y)*exp(-max(w.y-uEye.y,0.)*.05)*2.*(float(i)+j)/float(N); }
  s*=fim/float(N); o=vec4(uSunC*s*uFeixe*(.02+pow(c,5.)*.30+pow(c,28.)*.65),ao);
}`;
SH.blurF = `#version 300 es
precision highp float; in vec2 vU; out vec4 o; uniform sampler2D uS; uniform highp sampler2D uD; uniform vec2 uPx;
float zl(vec2 u){ float d=textureLod(uD,u,0.).r*2.-1.; return 2.*.06*900./(900.06-d*899.94); }
void main(){ float z=zl(vU), W=0.; vec4 a=vec4(0.); for(int i=-3;i<=3;i++){ vec2 u=vU+uPx*float(i); float g=exp(-float(i*i)*.12), k=g*exp(-abs(zl(u)-z)/(z*.04+.05)); vec4 t=textureLod(uS,u,0.); a+=vec4(t.rgb*max(k,g*.15),t.a*max(k,g*.02)); W+=max(k,g*.02); }
  float G=0.; for(int i=-3;i<=3;i++){ vec2 u=vU+uPx*float(i); float g=exp(-float(i*i)*.12); G+=max(g*exp(-abs(zl(u)-z)/(z*.04+.05)),g*.15); } o=vec4(a.rgb/G,a.a/W); }`;
SH.copyF = `#version 300 es
precision highp float; in vec2 vU; out vec4 o; uniform sampler2D uS; void main(){ o=texture(uS,vU); }`;

SH.groundV = SH.common + `
layout(location=0) in vec2 aP; out vec3 vW;
void main(){ vW=vec3(aP.x,hgt(aP),aP.y); gl_Position=uVP*vec4(vW,1.); }`;
SH.groundF = SH.common + `
in vec3 vW; out vec4 o;
uniform sampler2D uField, uNoise; uniform vec3 uSoil,uG1,uG2,uW2; uniform vec4 uAim; uniform float uHalf;
void main(){
  vec2 p=vW.xz; float e=.35;
  vec3 n=normalize(vec3(hgt(p-vec2(e,0.))-hgt(p+vec2(e,0.)),2.*e,hgt(p-vec2(0.,e))-hgt(p+vec2(0.,e))));
#ifdef ULTRA
  { float D=distance(p,uEye.xz), k=smoothstep(26.,4.,D); vec2 g=vec2(texture(uNoise,p*.71+vec2(.012,0.)).r-texture(uNoise,p*.71-vec2(.012,0.)).r,texture(uNoise,p*.71+vec2(0.,.012)).r-texture(uNoise,p*.71-vec2(0.,.012)).r)+.6*vec2(texture(uNoise,p*2.3+vec2(.012,0.)).r-texture(uNoise,p*2.3-vec2(.012,0.)).r,texture(uNoise,p*2.3+vec2(0.,.012)).r-texture(uNoise,p*2.3-vec2(0.,.012)).r); n=normalize(n-vec3(g.x,0.,g.y)*k*.75); }
#endif
  float n1=texture(uNoise,p*.021).r, n2=texture(uNoise,p*.13).r, n3=texture(uNoise,p*.71).r;
  float d=distance(p,uEye.xz);
  vec2 q=abs(p)-uHalf; float ed=max(q.x,q.y)+(n2-.5)*2.4;
  float fld=smoothstep(.8,-.6,ed);
  vec3 f=texture(uField,p/(uHalf*2.)+.5).rgb; fld*=1.-smoothstep(.35,.65,f.b+(n3-.5)*.5); f*=fld;
  // terra lavrada
  vec3 soil=uSoil*(.72+.55*n2)*(.84+.32*n3);
  float peb=smoothstep(.80,.86,texture(uNoise,p*.37+.3).r)*smoothstep(30.,8.,d); soil*=1.-.45*peb;
  soil=mix(soil,soil*vec3(.36,.27,.34),f.g*.85);
#ifdef ULTRA
  float occ=mix(1.,mix(.72,.34,smoothstep(12.,28.,d)),smoothstep(.05,.95,f.r)); // de perto a sombra é de verdade
#else
  float occ=mix(1.,.34,smoothstep(.05,.95,f.r));
#endif
  // capim
  vec3 gr=mix(uG1,uG2,smoothstep(.25,.75,n1*.65+n2*.35))*(.80+.4*mix(n3,.5,smoothstep(10.,70.,d)));
  float stripe=smoothstep(.45,.55,texture(uNoise,p*.0042+.37).r); gr=mix(gr,mix(gr,uW2*.62,.55),stripe*smoothstep(95.,130.,length(p)));
  vec3 alb=mix(gr,soil,fld);
  float sh=shadowAt(vW)*cloudSh(p);
  float nl=max(dot(n,uSun),0.)*1.15+.10;
  vec3 c=alb*(uSunC*nl*sh+uAmb*(.7+.3*n.y))*mix(1.,occ,fld);
  float ring=abs(distance(p,uAim.xy)-uAim.z);
  c+=vec3(.35,.95,.85)*uAim.w*.16*smoothstep(.07,.0,ring)*(1.-f.r*.5);
  o=vec4(fogged(c,vW),1.);
}`;

SH.meshV = SH.common + `
layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec4 aC;
uniform mat4 uM; out vec3 vW,vN,vL,vLN; out vec4 vC;
void main(){ vec4 w=uM*vec4(aP,1.);
#ifdef ULTRA
  if(aC.a>2.5&&aC.a<3.5) w.xyz+=vec3(.86,.25,.5)*(sin(uT*1.3+w.x*.35+w.z*.2)*.045+sin(uT*3.1+dot(w.xyz,vec3(2.1,1.7,2.6)))*.016*step(3.1,aC.a));
#endif
  vW=w.xyz; vN=mat3(uM)*aN; vL=aP; vLN=aN; vC=aC; gl_Position=uVP*w; }`;
SH.meshF = SH.common + `
in vec3 vW,vN,vL,vLN; in vec4 vC; out vec4 o; uniform float uNoSh, uBri; uniform vec3 uTree, uLam, uCabo;
void main(){
  vec3 n=normalize(vN), a=vC.rgb; float m=vC.a;
  if(m>.5&&m<1.5){ // tábuas
    float u=(abs(vLN.x)>abs(vLN.z)?vL.z:vL.x)*2.6; float id=floor(u), f=fract(u);
    a*=.78+.36*fract(sin(id*41.7)*937.); a*=mix(.42,1.,smoothstep(0.,.07,f)*smoothstep(1.,.95,f));
    a*=.93+.10*sin(vL.y*19.+id*4.);
  } else if(m>1.5&&m<2.5){ // telhas
    float r=vL.y*2.6, id=floor(r); a*=.80+.26*fract(r); float u=fract((vL.z+vL.x)*1.6+id*.5); a*=mix(.72,1.,smoothstep(0.,.08,u));
  } else if(m>2.5&&m<3.5) { // copa: folhas em manchas e um mínimo de luz por baixo
    vec3 q=floor(vL*6.5+.9*sin(vL.zxy*3.1)); float fo=fract(sin(dot(q,vec3(12.9,78.2,37.7)))*43758.5);
    a*=uTree*(.80+.26*n.y)*(m>3.1?1.:.89+.22*fo); }
  float sh=uNoSh>.5?1.:shadowAt(vW+n*.12)*cloudSh(vW.xz);
  float nl=max(dot(n,uSun)*.85+.15,0.); vec3 V=normalize(uEye-vW);
  float rim=pow(1.-max(dot(n,V),0.),3.)*max(dot(-V,uSun),0.);
  vec3 c=a*(uSunC*nl*sh+uAmb*(.75+.25*n.y))+uSunC*rim*.18*sh*a; if(uNoSh>.5&&m>3.5) c=mix(c,vec3(dot(c,vec3(.33))),.55)*(.55+.45*smoothstep(-1.1,0.,vL.x));
  if(m>2.5&&m<3.5) c+=a*(uSunC*pow(max(dot(-V,uSun),0.),2.)*.30+uAmb*.45); // luz atravessando as folhas
  if(m>3.5&&m<4.5){ vec3 hv=normalize(V+uSun); c+=uSunC*pow(max(dot(n,hv),0.),28.)*.7; }
  if(uNoSh>.5) c=m>3.5?c*uLam+uLam*uBri:c*uCabo;
  if(m>4.5) c=a;
  o=vec4(uNoSh>.5?c:fogged(c,vW),1.);
}`;
SH.depthV = `#version 300 es
precision highp float; layout(location=0) in vec3 aP; uniform mat4 uSM,uM; void main(){ gl_Position=uSM*uM*vec4(aP,1.); }`;
SH.depthF = `#version 300 es
precision mediump float; void main(){}`;

SH.birdV = SH.common + `
layout(location=0) in vec3 aP; layout(location=1) in float aW; layout(location=3) in vec4 iA; layout(location=4) in vec4 iB;
out vec3 vW; out float vS;
void main(){
  vec3 p=aP; float w=abs(aW), f=iB.x; // f = ângulo da asa
  p.y+=sin(f)*w*.55+sin(f-.9)*max(w-.5,0.)*.5; p.x*=1.-abs(sin(f))*.18*w;
  float cb=cos(iB.y), sb=sin(iB.y); p.xy=mat2(cb,sb,-sb,cb)*p.xy;
  float cp=cos(iB.w), sp=sin(iB.w); p.yz=mat2(cp,sp,-sp,cp)*p.yz;
  float c=cos(iA.w), s=sin(iA.w); p.xz=mat2(c,-s,s,c)*p.xz;
  vW=iA.xyz+p*iB.z; vS=w; gl_Position=uVP*vec4(vW,1.);
}`;
SH.birdF = SH.common + `
in vec3 vW; in float vS; out vec4 o; uniform vec3 uFur;
void main(){ vec3 n=normalize(cross(dFdx(vW),dFdy(vW))); if(dot(n,uEye-vW)<0.) n=-n; vec3 c=vec3(.020,.017,.026)+uAmb*.02+uSunC*.012*vS+uFur*(uAmb*(.6+.4*n.y)+uSunC*max(dot(n,uSun)*.8+.2,0.)); o=vec4(fogged(c,vW),1.); }`;

// partículas: xyz tamanho | rgb alfa (alfa 0 = aditivo puro)
SH.partV = SH.common + `
layout(location=0) in vec2 aP; layout(location=3) in vec4 iA; layout(location=4) in vec4 iB; layout(location=5) in float iK;
uniform vec3 uR,uU; out vec2 vP; out vec4 vC; out float vK;
void main(){ vec2 e=vec2(1.); if(iK>5.5) e.x=.25+.75*abs(sin(uT*13.+iA.w*900.)); else if(iK>3.5&&iK<4.5) e=vec2(.035,1.);
  vec3 w=iA.xyz+(uR*aP.x*e.x+uU*aP.y*e.y)*iA.w; vP=aP; vC=iB; vK=iK>5.5?3.:iK>4.5?0.:iK>2.5?2.:iK; gl_Position=uVP*vec4(w,1.); }`;
SH.partF = `#version 300 es
precision highp float; in vec2 vP; in vec4 vC; in float vK; out vec4 o;
void main(){
  float r=length(vP); if(r>1.) discard; float a;
  if(vK<.5) a=exp(-r*r*5.)*.55+smoothstep(.30,.0,r)*1.5; // alma, vaga-lume
  else if(vK<1.5) a=pow(1.-r,1.4)*(.75+.25*sin(vP.x*5.+vP.y*4.)); // esporo
  else if(vK<2.5) a=smoothstep(1.,.6,abs(vP.x)*2.2+abs(vP.y)); // palha
  else { vec2 q=vec2(abs(vP.x),vP.y); a=max(smoothstep(1.,.8,length((q-vec2(.47,.30))/vec2(.46,.50))),smoothstep(1.,.8,length((q-vec2(.36,-.42))/vec2(.34,.38)))); } // borboleta
  a*=1.-smoothstep(.85,1.,r);
  o=vec4(vC.rgb*a,vC.a*a);
}`;
// poeira dourada / vaga-lumes flutuando ao redor da câmera
SH.moteV = SH.common + `
layout(location=0) in vec2 aP; uniform vec3 uR,uU,uMote; uniform float uFly; out vec2 vP; out vec4 vC; out float vK;
float h1(float n){return fract(sin(n)*43758.5453);}
void main(){
  float i=float(gl_InstanceID); vec3 b=vec3(h1(i+.1),h1(i+7.3),h1(i+3.7)); vec3 S=vec3(36.,4.5,36.);
  vec3 p=b*S+vec3(uT*.35+sin(uT*.5+i)*.8,sin(uT*.4+i*1.7)*.5,uT*.2+cos(uT*.43+i*2.)*.8);
  p.xz=mod(p.xz-uEye.xz,S.xz)-S.xz*.5+uEye.xz; p.y=hgt(p.xz)+.6+b.y*4.;
  float d=distance(p,uEye); float tw=mix(.6+.4*sin(uT*1.3+i),pow(max(sin(uT*.9+i*2.4),0.),3.)*3.,uFly);
  float sz=mix(.018,.05,uFly)*(.6+b.x);
  vP=aP; vK=0.; vC=vec4(uMote*tw*smoothstep(18.,9.,d)*smoothstep(.6,2.,d),0.);
  gl_Position=uVP*vec4(p+(uR*aP.x+uU*aP.y)*sz,1.);
}`;
SH.waveV = SH.common + `
layout(location=0) in vec2 aP; uniform vec4 uWv; uniform vec2 uWd; out vec2 vP; out vec3 vW;
void main(){ float a=uWd.x+aP.x*uWd.y; vec2 p=uWv.xy+vec2(sin(a),-cos(a))*(uWv.z-(1.-aP.y)*2.4*(1.-aP.x*aP.x*.5));
  vP=aP; vW=vec3(p.x,hgt(p)+.35+aP.y*1.0+.12*sin(aP.x*40.+uT*9.),p.y); gl_Position=uVP*vec4(vW,1.); }`;
SH.waveF = `#version 300 es
precision highp float; in vec2 vP; uniform vec4 uWv; uniform float uT; out vec4 o;
void main(){ float s=.5+.5*sin(vP.x*46.+vP.y*7.-uT*5.), y=clamp(vP.y,0.,1.); float a=pow(y,2.5)*smoothstep(1.,.45,abs(vP.x))*(.35+.65*s)*uWv.w;
  a+=smoothstep(.86,1.,y)*smoothstep(1.,.5,abs(vP.x))*uWv.w*.35; o=vec4(max(vec3(.40,.85,.72)*a*.40,0.),clamp(a*.06,0.,1.)); }`;

SH.quadV = `#version 300 es
precision highp float; out vec2 vU; void main(){ vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.); vU=p*.5+.5; gl_Position=vec4(p,0.,1.); }`;

// Panorama do céu: nuvens volumétricas calculadas em faixas, poucas por quadro.
SH.bakeF = `#version 300 es
precision highp float; precision highp sampler3D; in vec2 vU; out vec4 o;
uniform sampler3D uN; uniform vec3 uSun,uZen,uHor,uGlow,uCl,uCs; uniform float uCT,uCov,uNight;
float nz(vec3 p){return texture(uN,p).r;}
float dens(vec3 p,bool fine){
  float h=(p.y-1.)/2.4; if(h<0.||h>1.) return 0.;
  vec3 q=p+vec3(uCT,0.,uCT*.35);
  float cov=nz(vec3(q.xz*.021,.37).xzy);
  float n=nz(q*.085)*.62+nz(q*.23+.4)*.26;
  n+=fine?nz(q*.62)*.085+nz(q*1.7)*.035:.06;
  float th=uCov-(cov-.70)*.55+h*h*.24+.03*h;
  return clamp((n-th)*5.5,0.,1.)*smoothstep(0.,.07,h);
}
float h21(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){
  float az=(vU.x-.5)*6.2831853, el=pow(vU.y,1.6)*1.5707963;
  vec3 d=vec3(sin(az)*cos(el),sin(el),-cos(az)*cos(el));
  float s=max(dot(d,uSun),0.);
  vec3 sky=mix(uHor,mix(uZen*vec3(2.,1.75,1.45),uZen,smoothstep(.1,.8,d.y)),1.-exp(-d.y*7.5));
  float lowS=exp(-d.y*5.);
  sky+=uGlow*(pow(s,6.)*.10+pow(s,40.)*.35+lowS*pow(s,3.)*.16);
  if(uNight>.01){ vec2 g=vec2(az*90.*cos(el),el*90.), c=floor(g); float r=h21(c); vec2 off=vec2(h21(c+3.1),h21(c+9.7))*.6+.2;
    float st=smoothstep(.13,.0,distance(fract(g),off))*step(.90,r)*(.4+r*8.*fract(r*77.)); sky+=vec3(.8,.9,1.)*st*uNight*smoothstep(.03,.3,d.y)*.32; }
  float y=max(d.y,.012), t0=1./y, t1=min(3.4/y,t0+16.);
  vec3 acc=vec3(0.); float T=1.;
  if(t0<46.){
    const int N=72; float dt=(t1-t0)/float(N), t=t0+dt*(.25+.5*h21(gl_FragCoord.xy));
    float ph=.55+.9*pow(s,10.)+.45*s*s;
    for(int i=0;i<N;i++){ vec3 p=d*t; float r=dens(p,true);
      if(r>.002){ float L=0.; for(int j=1;j<=5;j++) L+=dens(p+uSun*float(j)*float(j)*.045,false)*float(j)*.09;
        float hh=(p.y-1.)/2.4; float li=exp(-L*5.)*.85+exp(-L*1.3)*.28; float ds=r*dt*5.5;
        vec3 c=uCl*li*li*1.25*ph*(1.-.45*exp(-r*7.))+uCs*(.55+.75*hh);
        float a=1.-exp(-ds); acc+=T*a*mix(c,uHor+uGlow*.05,1.-exp(-t*.045)); T*=1.-a; if(T<.02) break; }
      t+=dt; }
    float ff=smoothstep(46.,24.,t0); acc*=ff; T=mix(1.,T,ff);
  }
  // cirros finos no alto
  vec2 cp=d.xz/max(d.y+.08,.08); float ci=nz(vec3(cp.x*.045+uCT*.01,cp.y*.16,.2))*.6+nz(vec3(cp*vec2(.13,.5),.7))*.4;
  sky=mix(sky,uCl*.75+uCs*.4,smoothstep(.74,.95,ci)*.40*smoothstep(.05,.4,d.y));
  o=vec4(sky*T+acc,1.);
}`;
SH.skyV = `#version 300 es
precision highp float; out vec2 vN; void main(){ vN=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.); gl_Position=vec4(vN,.99999,1.); }`;
SH.skyF = `#version 300 es
precision highp float; in vec2 vN; out vec4 o; uniform sampler2D uA,uB; uniform float uMix,uNight,uEcl,uNev; uniform vec3 uF,uR,uU,uSun,uSunC,uFog; uniform vec2 uTan;
void main(){
  vec3 d=normalize(uF+uR*vN.x*uTan.x+uU*vN.y*uTan.y); float el=max(asin(clamp(d.y,-1.,1.)),0.);
  vec2 u=vec2(atan(d.x,-d.z)/6.2831853+.5,pow(el/1.5707963,.625));
  vec3 c=mix(textureLod(uA,u,0.).rgb,textureLod(uB,u,0.).rgb,uMix);
  float s=dot(d,uSun); float vis=1.-smoothstep(.55,1.3,dot(c,vec3(.33)))*.6;
  float disc=mix(smoothstep(.99935,.99965,s),smoothstep(.99915,.99930,s),uNight);
  if(uNight>.5){ vec3 r=normalize(cross(uSun,vec3(0.,1.,0.))); vec2 m=vec2(dot(d,r),d.y-uSun.y)*40.; disc*=.72+.28*sin(m.x*3.+sin(m.y*4.)*1.5); }
  c+=mix(uSunC*5.,vec3(1.5,1.6,1.7),uNight)*disc*vis*(1.-uEcl);
  if(uEcl>.01){ float a=acos(clamp(s,-1.,1.)); vec3 r=normalize(cross(uSun,vec3(0.,1.,0.))), k=cross(r,uSun); float th=atan(dot(d,k),dot(d,r)); float ray=.75+.25*sin(th*7.+1.)*sin(th*3.); c+=uSunC*uEcl*step(.055,a)*(exp(-(a-.055)*42.)*2.4+exp(-(a-.055)*9.)*.35*ray); c=mix(c,vec3(.006,.004,.006),smoothstep(.0575,.055,a)*uEcl); }
  c=mix(c,uFog,uNev*exp(-max(d.y,0.)*2.6));
  c=mix(c,uFog,smoothstep(.02,-.03,d.y)); o=vec4(c,1.);
}`;

SH.downF = `#version 300 es
precision highp float; in vec2 vU; out vec4 o; uniform sampler2D uS; uniform vec2 uPx; uniform float uTh;
void main(){ vec3 c=vec3(0.); for(int i=0;i<4;i++){ vec2 k=vec2(i&1,i>>1)*2.-1.; c+=min(texture(uS,vU+k*uPx).rgb,vec3(12.)); } c*=.25;
  if(uTh>0.){ float l=max(c.r,max(c.g,c.b)); c*=smoothstep(uTh,uTh*2.4,l); } o=vec4(c,1.); }`;
SH.upF = `#version 300 es
precision highp float; in vec2 vU; out vec4 o; uniform sampler2D uS; uniform vec2 uPx; uniform float uGain;
void main(){ vec3 c=texture(uS,vU).rgb*4.; for(int i=0;i<4;i++){ vec2 k=vec2(i&1,i>>1)*2.-1.; c+=texture(uS,vU+k*uPx).rgb; vec2 a=i<2?vec2(k.x,0.):vec2(0.,k.x); c+=texture(uS,vU+a*uPx*1.4).rgb*2.; }
  o=vec4(c/16.*uGain,1.); }`;
SH.compF = `#version 300 es
precision highp float; in vec2 vU; out vec4 o; uniform sampler2D uS,uB; uniform vec3 uSunS,uTint; uniform float uT,uExp,uDim,uAsp,uHour;
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){
  vec3 c=texture(uS,vU).rgb+texture(uB,vU).rgb*.24;
  if(uSunS.z>0.){ vec3 r=vec3(0.); vec2 st=(uSunS.xy-vU)/14.; float j=h(gl_FragCoord.xy); for(int i=0;i<12;i++) r+=min(texture(uB,vU+st*(float(i)+j)).rgb,vec3(2.))*(1.-float(i)/12.);
    c+=r*.011*uSunS.z; }
  c*=uExp; c=mix(c,c*vec3(1.22,1.06,.74)+vec3(.03,.015,0.),uHour);
  c=aces(c); float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,1.10);
  c=mix(c*uTint,c,smoothstep(.0,.55,l));
  vec2 q=(vU-.5)*vec2(min(uAsp,1.6)/1.6,1.); c*=1.-smoothstep(.30,.95,length(q))*.62;
  c=pow(c,vec3(1./2.2)); c+=(h(gl_FragCoord.xy+fract(uT)*91.)-.5)*.018; o=vec4(c*uDim,1.);
}`;

'use strict';
// Trilha generativa e efeitos: tudo sintetizado aqui, nenhum arquivo de som.
// É uma valsa lenta com seções escritas à mão (A, A', B, C), tocada por piano de feltro, harpa, flauta e cordas.
const Snd = (() => {
  let ac, out, music, fx, verb, amb, timer, noiseBuf;
  let nextBar = 0, bar = 0, step = 0, chord = null, season = 0, on = false, mood = 0;
  const vol = { music: .8, fx: .8 };
  const mtof = m => 440 * 2 ** ((m - 69) / 12);
  const rnd = (a, b) => a + Math.random() * (b - a);
  const KEY = [0, -3, -5, 2, -2], BPM = [84, 77, 69, 88, 64];

  // baixo, vozes
  const C = {
    D: [38, [50, 57, 62, 66]], Ac: [37, [52, 57, 61, 64]], Bm: [35, [50, 54, 59, 62]], G: [43, [50, 55, 59, 62]],
    Em: [40, [52, 55, 59, 62]], Fs: [42, [49, 54, 57, 61]], A: [45, [52, 57, 61, 64]], GM: [43, [54, 59, 62, 66]],
    Df: [42, [50, 57, 62, 66]], As: [45, [52, 57, 62, 64]]
  };
  // cada compasso: lista de [nota, tempos]; 0 = pausa
  const S = {
    I: { c: ['D', 'GM', 'D', 'GM', 'Bm', 'GM', 'Em', 'As'], m: [] },
    A: { c: ['D', 'Ac', 'Bm', 'G', 'D', 'Em', 'GM', 'A'],
      m: [[[66, 2], [69, 1]], [[64, 1], [66, 1], [64, 1]], [[62, 2], [66, 1]], [[71, 3]], [[69, 2], [66, 1]], [[67, 1], [66, 1], [64, 1]], [[62, 2], [64, 1]], [[64, 3]]] },
    A2: { c: ['D', 'Ac', 'Bm', 'G', 'Df', 'G', 'A', 'D'],
      m: [[[66, 1.5], [67, .5], [69, 1]], [[73, 2], [71, 1]], [[69, 1], [66, 2]], [[67, 1], [71, 2]], [[69, 1.5], [67, .5], [66, 1]], [[67, 1], [66, 1], [62, 1]], [[64, 2], [61, 1]], [[62, 3]]] },
    B: { c: ['Bm', 'Fs', 'G', 'D', 'Bm', 'Fs', 'Em', 'A'],
      m: [[[74, 2], [73, 1]], [[69, 2], [73, 1]], [[71, 1], [69, 1], [67, 1]], [[66, 2], [69, 1]], [[74, 2], [76, 1]], [[73, 2], [69, 1]], [[71, 1], [67, 1], [64, 1]], [[69, 3]]] },
    C: { c: ['GM', 'Df', 'Em', 'Bm', 'GM', 'D', 'As', 'A'],
      m: [[[78, 3]], [[76, 1], [74, 2]], [[71, 2], [74, 1]], [[73, 1], [71, 1], [66, 1]], [[74, 3]], [[69, 2], [66, 1]], [[69, 3]], [[64, 2], [0, 1]]] }
  };
  // seção, instrumento da melodia, arpejo, cordas (0..1), contracanto
  const FORM = [['I', '', 'harp', .5], ['A', 'piano', 'harp', .5], ['A2', 'piano', 'harp', .8], ['B', 'flute', 'harp', 1], ['A2', 'piano', 'piano', .7],
    ['I', '', 'piano', .6], ['C', 'flute', 'harp', 1], ['B', 'piano', 'harp', 1, 1], ['A2', 'harp', 'piano', .8], ['C', 'piano', '', .9], ['A', 'flute', 'harp', .9], ['A2', 'piano', 'harp', .8, 1]];

  // ---- instrumentos pré-calculados por nota ----
  const cache = {};
  function piano(m) {
    const k = 'p' + m; if (cache[k]) return cache[k];
    const sr = ac.sampleRate, f = mtof(m), len = sr * 4.5 | 0, b = ac.createBuffer(1, len, sr), d = b.getChannelData(0);
    for (let h = 1; h <= 8; h++) for (const det of [-.35, .35]) {
      const fh = h * f * Math.sqrt(1 + .0004 * h * h) + det * (.5 + h * .1); if (fh > 9000) continue;
      const w = 2 * Math.PI * fh / sr, amp = .5 / h ** 1.75 * (h === 2 ? .75 : 1), tau = sr * 2.1 / (1 + .55 * h) * (300 / f) ** .35;
      const c = 2 * Math.cos(w), dec = Math.exp(-1 / tau); let y1 = 0, y2 = -Math.sin(w), e = amp;
      for (let i = 0; i < len; i++) { const y = c * y1 - y2; y2 = y1; y1 = y; d[i] += y * e; e *= dec; }
    }
    const at = sr * .009; let lp = 0;
    for (let i = 0; i < sr * .03; i++) { lp += ((Math.random() * 2 - 1) - lp) * .06; d[i] += lp * .35 * (1 - i / (sr * .03)); }
    for (let i = 0; i < at; i++) d[i] *= i / at;
    for (let i = 0; i < 4000; i++) d[len - 1 - i] *= i / 4000;
    return cache[k] = { b, r: 1 };
  }
  function harp(m) {
    const k = 'h' + m; if (cache[k]) return cache[k];
    const sr = ac.sampleRate, f = mtof(m), N = Math.max(2, Math.round(sr / f - .5)), len = sr * 3.2 | 0, b = ac.createBuffer(1, len, sr), d = b.getChannelData(0);
    const l = new Float32Array(N); let p = 0; const soft = .28;
    for (let i = 0; i < N; i++) { p += ((Math.random() * 2 - 1) - p) * soft; l[i] = p; }
    let avg = 0; for (const x of l) avg += x / N; let mx = 0; for (let i = 0; i < N; i++) { l[i] -= avg; mx = Math.max(mx, Math.abs(l[i])); }
    const g = .9985 ** (220 / f) ; let i0 = 0;
    for (let i = 0; i < len; i++) { const j = (i0 + 1) % N, v = l[i0]; d[i] = v / mx * .6; l[i0] = g * .5 * (v + l[j]); i0 = j; }
    for (let i = 0; i < 90; i++) d[i] *= i / 90;
    for (let i = 0; i < 4000; i++) d[len - 1 - i] *= i / 4000;
    return cache[k] = { b, r: f * (N + .5) / sr };
  }
  function hit(kind, m, t, v, pan = 0, dest = music, wet = .35) {
    const s = (kind === 'harp' ? harp : piano)(m), n = ac.createBufferSource(), g = ac.createGain(), p = ac.createStereoPanner(), w = ac.createGain();
    n.buffer = s.b; n.playbackRate.value = s.r; g.gain.value = v; p.pan.value = pan; w.gain.value = wet;
    n.connect(g).connect(p); p.connect(dest); p.connect(w).connect(dest === music ? verb : amb.fxVerb); n.start(Math.max(t, ac.currentTime));
    n.onended = () => { p.disconnect(); w.disconnect(); };
  }
  function flute(m, t, dur, v) {
    const f = mtof(m), g = ac.createGain(), o = ac.createOscillator(), o2 = ac.createOscillator(), g2 = ac.createGain(), vb = ac.createOscillator(), vg = ac.createGain(), w = ac.createGain();
    o.frequency.setValueAtTime(f * .985, t); o.frequency.exponentialRampToValueAtTime(f, t + .09); o2.frequency.value = f * 2; g2.gain.value = .13;
    vb.frequency.value = 4.9; vg.gain.setValueAtTime(0, t); vg.gain.linearRampToValueAtTime(f * .0055, t + Math.min(.7, dur)); vb.connect(vg); vg.connect(o.frequency); vg.connect(o2.frequency);
    const n = ac.createBufferSource(), bp = ac.createBiquadFilter(), ng = ac.createGain(); n.buffer = noiseBuf; n.loop = true; bp.type = 'bandpass'; bp.frequency.value = f * 1.5; bp.Q.value = 2.5; ng.gain.value = .05;
    n.connect(bp).connect(ng).connect(g); o.connect(g); o2.connect(g2).connect(g);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .13); g.gain.linearRampToValueAtTime(v * .8, t + dur * .8); g.gain.linearRampToValueAtTime(0, t + dur + .22);
    w.gain.value = .75; g.connect(music); g.connect(w).connect(verb);
    for (const x of [o, o2, vb, n]) { x.start(t); x.stop(t + dur + .3); } o.onended = () => { g.disconnect(); w.disconnect(); };
  }
  function strings(notes, t, dur, v) {
    const g = ac.createGain(), lp = ac.createBiquadFilter(), w = ac.createGain(); lp.type = 'lowpass'; lp.Q.value = .3;
    const br = [820, 640, 520, 950, 480][season] * (1 - .45 * mood); lp.frequency.setValueAtTime(br * .55, t); lp.frequency.linearRampToValueAtTime(br, t + dur * .5); lp.frequency.linearRampToValueAtTime(br * .5, t + dur + 1);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 1.1); g.gain.setValueAtTime(v, t + dur - .2); g.gain.linearRampToValueAtTime(0, t + dur + 1.3);
    lp.connect(g); w.gain.value = .8; g.connect(music); g.connect(w).connect(verb);
    let last; for (const m of notes) for (const d of [-6, 5]) { const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = mtof(m); o.detune.value = d + rnd(-2, 2); o.connect(lp); o.start(t); o.stop(t + dur + 1.4); last = o; }
    last.onended = () => { g.disconnect(); w.disconnect(); };
  }
  function bass(m, t, dur, v) {
    const o = ac.createOscillator(), o2 = ac.createOscillator(), h = ac.createGain(), g = ac.createGain(); o.frequency.value = mtof(m); o2.frequency.value = mtof(m) * 2; h.gain.value = .22;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .05); g.gain.exponentialRampToValueAtTime(v * .25, t + dur); g.gain.linearRampToValueAtTime(0, t + dur + .15);
    o.connect(g); o2.connect(h).connect(g); g.connect(music); o.start(t); o2.start(t); o.stop(t + dur + .2); o2.stop(t + dur + .2); o.onended = () => g.disconnect();
  }

  function scheduleBar() {
    const [sec, lead, arp, str, counter] = FORM[step], s = S[sec], tr = KEY[season], q = 60 / BPM[season] * (1 + .14 * mood) * (bar === 7 ? 1.045 : 1), t = nextBar;
    const [b, v] = C[s.c[bar]]; chord = { v, tr, at: t }; if (mood > .45 && bar % 2 === 0) bass(b + tr - 12, t, q * 5.6, .13 * mood); // o campo escurece, o grave cresce
    bass(b + tr, t, q * 2.8, .16);
    if (bar % 2 === 0 || s.c[bar] !== s.c[bar - 1]) strings(v.map((x, i) => x + tr + (i === 0 && str > .7 ? 12 : 0)), t, q * 3, .017 * str + .006);
    if (arp) {
      const pat = [[0, 1, 2, 3, 2, 1], [0, 2, 3, 2, 1, 2], [0, 1, 3, 1, 2, 1]][(bar + step) % 3];
      pat.forEach((k, i) => { if (i && Math.random() < .09 + .34 * mood) return; hit(arp, v[k] + tr + (arp === 'harp' ? 12 : 0), t + i * q / 2 + rnd(0, .016), (arp === 'harp' ? .17 : .12) * (i ? .72 : 1) * rnd(.82, 1.08), arp === 'harp' ? -.3 + i * .06 : .15, music, .5); });
    }
    if (lead && s.m[bar]) {
      let at = t; for (const [n, d] of s.m[bar]) {
        if (n) {
          if (lead === 'flute') flute(n + tr, at, d * q, .075);
          else { hit(lead, n + tr, at + rnd(0, .012), (lead === 'piano' ? .34 : .36) * rnd(.88, 1.05), .08); if (lead === 'piano' && d >= 2) hit('piano', n + tr - 12, at + .01, .10, -.1); }
        } at += d * q;
      }
    }
    if (counter && bar % 2) flute(v[2] + tr + 12, t + q, q * 1.8, .032);
    if (!lead && bar % 2) hit('piano', v[3] + tr + 12, t + q * 2, .13, .3, music, .8);
    nextBar += q * 3; if (++bar === 8) { bar = 0; step = step + 1 === FORM.length ? 1 : step + 1; }
  }

  function impulse(sec, dk) {
    const sr = ac.sampleRate, n = sr * sec | 0, b = ac.createBuffer(2, n, sr);
    for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let l = 0; for (let i = 0; i < n; i++) { const t = i / n; l += ((Math.random() * 2 - 1) - l) * (.55 * (1 - t) ** 2 + .05); d[i] = l * Math.exp(-t * dk) * Math.min(1, i / (sr * .012)); } }
    return b;
  }

  function init() {
    if (ac) return; const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; ac = new AC(); build();
  }
  function build() {
    const comp = ac.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 3; comp.attack.value = .02; comp.release.value = .3;
    out = ac.createGain(); out.gain.value = 1.15; out.connect(comp).connect(ac.destination);
    music = ac.createGain(); fx = ac.createGain(); music.connect(out); fx.connect(out);
    const mv = ac.createGain(); verb = ac.createConvolver(); verb.buffer = impulse(3.8, 5.5); verb.connect(mv).connect(music); mv.gain.value = .9;
    const fv = ac.createConvolver(); fv.buffer = impulse(2.2, 5); const fg = ac.createGain(); fg.gain.value = .8; fv.connect(fg).connect(fx);
    noiseBuf = ac.createBuffer(1, ac.sampleRate * 3, ac.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    // vento no trigal
    const w = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(), lf = ac.createGain();
    w.buffer = noiseBuf; w.loop = true; f.type = 'bandpass'; f.frequency.value = 480; f.Q.value = .5; g.gain.value = .022; l.frequency.value = .085; lg.gain.value = .011; lf.gain.value = 190;
    l.connect(lg).connect(g.gain); l.connect(lf).connect(f.frequency); w.connect(f).connect(g).connect(fx); w.start(); l.start();
    const ch = ac.createBufferSource(), hp = ac.createBiquadFilter(), cg = ac.createGain(); ch.buffer = noiseBuf; ch.loop = true; hp.type = 'highpass'; hp.frequency.value = 2600; cg.gain.value = 0; ch.connect(hp).connect(cg).connect(fx); ch.start();
    amb = { chuva: cg, fxVerb: fv, next: ac.currentTime + 4 }; setVol(vol.music, vol.fx);
  }
  function nature(t) { // passarinhos de dia, grilos à noite
    const night = season === 2 || season === 4 || mood > .8, pan = ac.createStereoPanner(), g = ac.createGain(); pan.pan.value = rnd(-.8, .8); g.gain.value = 1; g.connect(pan); pan.connect(fx); pan.connect(amb.fxVerb);
    const n = night ? 9 : 2 + (Math.random() * 4 | 0), f0 = night ? 4100 : rnd(2300, 3400); let o;
    for (let i = 0; i < n; i++) { o = ac.createOscillator(); const e = ac.createGain(), a = t + i * (night ? .062 : rnd(.13, .17)), v = night ? .006 : .010;
      o.frequency.setValueAtTime(f0 * (night ? 1 : rnd(.92, 1.15)), a); if (!night) o.frequency.exponentialRampToValueAtTime(f0 * rnd(.8, 1.25), a + .09);
      e.gain.setValueAtTime(0, a); e.gain.linearRampToValueAtTime(v, a + .015); e.gain.linearRampToValueAtTime(0, a + (night ? .045 : .10)); o.connect(e).connect(g); o.start(a); o.stop(a + .12); }
    o.onended = () => { g.disconnect(); pan.disconnect(); };
  }
  function tick() { if (!on || ac.state !== 'running') return; if (nextBar < ac.currentTime) nextBar = ac.currentTime + .12; while (nextBar < ac.currentTime + 1.2) scheduleBar();
    if (ac.currentTime > amb.next) { nature(ac.currentTime + .05); amb.next = ac.currentTime + (season === 2 ? rnd(1.2, 3.5) : rnd(6, 14)); } }

  function setVol(m, f) { vol.music = m; vol.fx = f; if (ac) { music.gain.setTargetAtTime(m * m * 1.3, ac.currentTime, .08); fx.gain.setTargetAtTime(f * f * 1.3, ac.currentTime, .08); } }
  function start(s) { init(); if (!ac) return; season = s; ac.resume(); on = true; nextBar = ac.currentTime + .4; clearInterval(timer); timer = setInterval(tick, 120); tick(); }

  // ---- efeitos: sempre afinados com o acorde que está tocando ----
  const last = {};
  const gate = (k, s) => { if (!ac || ac.state !== 'running' || ac.currentTime - (last[k] || -9) < s) return true; last[k] = ac.currentTime; };
  const tone = (oct = 12) => { const c = chord || { v: C.D[1], tr: 0 }; return c.v[Math.random() * 4 | 0] + c.tr + oct; };
  function swish(f0, f1, dur, v, pan = 0) {
    const t = ac.currentTime, n = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), p = ac.createStereoPanner(); n.buffer = noiseBuf; f.type = 'bandpass'; f.Q.value = .9; p.pan.value = pan;
    f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + dur * .25); g.gain.exponentialRampToValueAtTime(.0005, t + dur);
    n.connect(f).connect(g).connect(p).connect(fx); n.start(t, Math.random() * 2); n.stop(t + dur); n.onended = () => p.disconnect();
  }
  return {
    start, setVol, vol,
    season(s) { season = s; step = 0; bar = 0; mood = 0; },
    mood(m) { mood = m; },
    chuva(v) { if (ac && amb) amb.chuva.gain.setTargetAtTime(v * .022, ac.currentTime, 2.2); },
    rajada() { if (gate('r', 2)) return; swish(190, 620, 4.5, .20); },
    page() { if (gate('p', .3)) return; swish(2600, 900, .3, .06); const c = chord || { v: C.D[1], tr: 0 }; [3, 2, 1].forEach((k, i) => hit('piano', c.v[k] + c.tr + 12, ac.currentTime + .1 + i * .16, .16, 0, fx, 1)); },
    piano() { if (gate('pi', 4)) return; const c = chord || { v: C.D[1], tr: 0 }; [[0, 0], [2, .32], [3, .64], [1, 1.15], [2, 1.47], [3, 1.95], [2, 2.6], [0, 3.1]].forEach(([k, t], i) => hit('piano', c.v[k] + c.tr + 12, ac.currentTime + .1 + t, .24 - i * .012, 0, fx, 1.1)); },
    nibble() { if (gate('n', .5)) return; swish(3200, 2200, .06, .028, rnd(-.6, .6)); },
    pause(p) { if (ac) p ? ac.suspend() : ac.resume(); },
    cut(n) { if (gate('c', .09)) return; swish(1500, 3800, .24, .10, rnd(-.25, .25)); if (n && !gate('cn', .17)) hit('harp', tone(12), ac.currentTime + .03, .15 + Math.min(.10, n * .003), rnd(-.4, .4), fx, .7); },
    spore() { if (gate('s', .22)) return; swish(420, 170, .7, .13, rnd(-.4, .4)); hit('piano', tone(0), ac.currentTime + .05, .10, rnd(-.5, .5), fx, .9); },
    crow() { if (gate('k', .45)) return; swish(900, 500, .16, .05, rnd(-.7, .7)); },
    gold() { if (gate('g', .12)) return; const c = chord || { v: C.D[1], tr: 0 }; [0, 2, 3].forEach((k, i) => hit('harp', c.v[k] + c.tr + 24, ac.currentTime + i * .07, .17, .2, fx, 1)); },
    buy() { if (gate('b', .03)) return; const c = chord || { v: C.D[1], tr: 0 }; [1, 2, 3].forEach((k, i) => hit('piano', c.v[k] + c.tr + 12, ac.currentTime + i * .075, .20, 0, fx, .9)); },
    wind() { if (gate('w', .2)) return; swish(260, 1700, 1.9, .34); },
    bell() { if (gate('l', .2)) return; const c = chord || { v: C.D[1], tr: 0 }; c.v.forEach((n, i) => { hit('piano', n + c.tr + 12, ac.currentTime + i * .11, .22, 0, fx, 1); hit('harp', n + c.tr + 24, ac.currentTime + .4 + i * .11, .14, 0, fx, 1); }); },
    // grava alguns segundos fora do tempo real, para medir volume e clipping
    async probe(sec = 40, s = 0) {
      const keep = [ac, out, music, fx, verb, amb, noiseBuf, nextBar, bar, step, season, chord]; const c0 = { ...cache }; for (const k in cache) delete cache[k];
      ac = new OfflineAudioContext(2, 44100 * sec, 44100); build(); season = s; bar = step = 0; nextBar = .1; while (nextBar < sec - 1) scheduleBar();
      const p = ac.startRendering(); [ac, out, music, fx, verb, amb, noiseBuf, nextBar, bar, step, season, chord] = keep; for (const k in cache) delete cache[k]; Object.assign(cache, c0); return p;
    }
  };
})();

'use strict';
// Motor de desenho: campo com ~95 mil espigas instanciadas, céu volumétrico pré-calculado, sombras e brilho.
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), lerp = (a, b, t) => a + (b - a) * t;
const sstep = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
function hgt(x, z) { // espelho da função em SH.common
  const k = sstep(80, 230, Math.hypot(x, z)), b = .35 * Math.sin(x * .045 + .6) * Math.cos(z * .052) + .15 * Math.sin(x * .11 + z * .07);
  return b + k * (12 * (.5 + .5 * Math.sin(x * .013 + 1.3) * Math.cos(z * .017 - .4)) + 7 * (.5 + .5 * Math.sin(x * .031 + z * .023)));
}
function rng(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const V = {
  norm: a => { const l = Math.hypot(...a) || 1; return a.map(x => x / l); }, cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
};
const M = {
  mul(a, b) { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o; },
  persp(f, as, n, fr) { const t = 1 / Math.tan(f / 2); return new Float32Array([t / as, 0, 0, 0, 0, t, 0, 0, 0, 0, (fr + n) / (n - fr), -1, 0, 0, 2 * fr * n / (n - fr), 0]); },
  ortho(s, n, f) { return new Float32Array([1 / s, 0, 0, 0, 0, 1 / s, 0, 0, 0, 0, -2 / (f - n), 0, 0, 0, -(f + n) / (f - n), 1]); },
  view(e, r, u, f) { return new Float32Array([r[0], u[0], -f[0], 0, r[1], u[1], -f[1], 0, r[2], u[2], -f[2], 0, -V.dot(r, e), -V.dot(u, e), V.dot(f, e), 1]); },
  tr: (x, y, z) => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]),
  rx: a => { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]); },
  ry: a => { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]); },
  rz: a => { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]); }
};

// Quatro estações: cores em luz linear.
const SEASONS = [
  { name: 'Tarde dourada', sun: [-.62, .36, -.70], sunC: [2.55, 1.72, .86], amb: [.40, .47, .62], fog: [.62, .40, .25], fogD: .0030, zen: [.012, .115, .36], hor: [.72, .42, .25], glow: [2.2, 1.0, .32], cl: [1.75, 1.18, .72], cs: [.17, .165, .25], cov: .765,
    w1: [.46, .17, .025], w2: [.80, .42, .050], w3: [1, .68, .17], stem: [.40, .42, .10], soil: [.30, .165, .085], g1: [.10, .19, .045], g2: [.20, .27, .06], tree: [.10, .17, .05], mote: [1, .75, .35], tint: [.92, .92, 1.12], night: 0, ecl: 0, exp: .80 },
  { name: 'Crepúsculo rubro', sun: [-.80, .17, -.57], sunC: [2.7, 1.12, .52], amb: [.42, .33, .50], fog: [.62, .24, .18], fogD: .0045, zen: [.055, .05, .23], hor: [.90, .27, .15], glow: [2.4, .75, .28], cl: [1.9, .68, .40], cs: [.18, .09, .20], cov: .735,
    w1: [.50, .12, .035], w2: [.88, .34, .07], w3: [1, .62, .26], stem: [.36, .28, .09], soil: [.27, .12, .08], g1: [.11, .12, .05], g2: [.21, .17, .06], tree: [.17, .08, .05], mote: [1, .5, .25], tint: [1.05, .90, 1.05], night: .12, ecl: 0, exp: .82 },
  { name: 'Lua cheia', sun: [-.38, .42, -.82], sunC: [.62, .84, 1.22], amb: [.13, .19, .34], fog: [.085, .15, .25], fogD: .0060, zen: [.007, .018, .060], hor: [.075, .14, .25], glow: [.20, .32, .46], cl: [.50, .64, .84], cs: [.022, .036, .075], cov: .785,
    w1: [.27, .26, .27], w2: [.62, .62, .52], w3: [.92, .94, .84], stem: [.22, .32, .24], soil: [.13, .125, .15], g1: [.06, .13, .11], g2: [.10, .19, .14], tree: [.06, .11, .10], mote: [.85, 1.25, .45], tint: [.88, .96, 1.12], night: 1, ecl: 0, exp: 1.12 },
  { name: 'Manhã de névoa', sun: [-.50, .27, -.82], sunC: [2.3, 1.62, 1.24], amb: [.52, .54, .64], fog: [.90, .72, .66], fogD: .0090, zen: [.10, .24, .47], hor: [.86, .56, .44], glow: [1.7, 1.0, .66], cl: [1.6, 1.18, 1.0], cs: [.32, .28, .36], cov: .79,
    w1: [.54, .31, .15], w2: [.90, .66, .32], w3: [1, .90, .64], stem: [.40, .48, .20], soil: [.32, .21, .15], g1: [.13, .24, .10], g2: [.25, .33, .14], tree: [.13, .20, .10], mote: [1, .85, .65], tint: [1.03, .97, 1.0], night: 0, ecl: 0, exp: .76 },
  { name: 'Eclipse', sun: [-.34, .30, -.89], sunC: [1.75, .74, .36], amb: [.25, .19, .30], fog: [.34, .13, .11], fogD: .0050, zen: [.020, .018, .070], hor: [.62, .17, .09], glow: [1.3, .42, .16], cl: [1.15, .40, .24], cs: [.085, .045, .085], cov: .775,
    w1: [.42, .14, .06], w2: [.84, .44, .16], w3: [1, .74, .40], stem: [.30, .27, .12], soil: [.19, .10, .085], g1: [.08, .10, .05], g2: [.15, .15, .07], tree: [.10, .08, .07], mote: [1.2, .55, .25], tint: [1.03, .90, 1.08], night: .35, ecl: 1, exp: 1.0 }
];
function blendPal(a, b, t) { const o = {}; for (const k in a) o[k] = Array.isArray(a[k]) ? a[k].map((x, i) => lerp(x, b[k][i], t)) : typeof a[k] === 'number' ? lerp(a[k], b[k], t) : a[k]; o.sun = V.norm(o.sun); return o; }

// a mesma estação depois de ceifada: luz baixa, cor escorrendo para o preto
function dusk(p) { const m = (a, k) => a.map((x, i) => x * k[i]); return { ...p, sunC: m(p.sunC, [.46, .33, .30]), amb: m(p.amb, [.52, .46, .60]), fog: m(p.fog, [.36, .28, .36]), zen: m(p.zen, [.55, .36, .42]), hor: m(p.hor, [.62, .38, .42]), glow: m(p.glow, [.7, .5, .5]), cl: m(p.cl, [.46, .32, .34]), cs: m(p.cs, [.40, .32, .42]), g1: m(p.g1, [.6, .45, .5]), g2: m(p.g2, [.6, .45, .45]), tree: m(p.tree, [.55, .42, .5]), soil: m(p.soil, [.62, .55, .62]), mote: m(p.mote, [.9, .7, .8]), sun: [p.sun[0], p.sun[1] * .55, p.sun[2]] }; }
const CELL = .35, CH = 16, CN = 20, W = CH * CN, HALF = W * CELL / 2, TOTAL = W * W; // 320 × 320 covas
const BARN = { x: 13, z: -26, r: 8.2 }, MILL = { x: -25, z: -33, r: 5 }, BANCO = { x: -14, z: 31, r: 3.4 };

const R = (() => {
  let gl, cv, P = {}, T = {}, FB = {}, B = {}, hdr = true, hdr11 = true, sn = M.tr(0, 0, 0), leve = false, prova = 0, ruim = false, aniso, pal, scale = 1, samples = 4, q = 2;
  const iA = new Float32Array(TOTAL * 4), iS = new Float32Array(TOTAL * 2), field = new Uint8Array(TOTAL * 4), chunkAlive = new Uint16Array(CN * CN), dirty = new Set(), pk = new Float32Array(TOTAL * 6), cont = new Uint16Array(CN * CN * 4), espera = new Map(); let fieldDirty = true, pkFlor = 0;
  const vol = { prog: 0, strip: 0, cur: 0, ct: 0, mix: 0, ready: 0 }; const STR = 128;
  const PMAX = 3200, pd = new Float32Array(PMAX * 9), bd = new Float32Array(64 * 8), rd = new Float32Array(64 * 8);
  const cam = { e: [0, 2, 0], f: [0, 0, -1], r: [1, 0, 0], u: [0, 1, 0], vp: null, tan: [1, 1] };
  const idx = (cx, cz) => ((cz >> 4) * CN + (cx >> 4)) * 256 + ((cz & 15) << 4) + (cx & 15); // cova → instância (agrupada por bloco)

  const ultra = () => q === 3 && pronto; let pronto = false, uso = null, cenario = null;
  const FONE = matchMedia('(pointer:coarse)').matches;
  // smoothstep com bordas invertidas é indefinido na especificação e varia entre placas de celular: usamos uma versão própria
  const SST = '#define smoothstep sst\nhighp float sst(highp float a,highp float b,highp float x){x=clamp((x-a)/(b-a),0.,1.);return x*x*(3.-2.*x);}\n';
  function prog(name, vs, fs, def = '') {
    [vs, fs] = [vs, fs].map(s => s.replace('#version 300 es\n', m => m + def + SST));
    const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); p[t] = o; gl.attachShader(p, o); }
    gl.linkProgram(p); P[name] = { p, u: null, name };
  }
  function finishProg(o) {
    if (!gl.getProgramParameter(o.p, gl.LINK_STATUS)) throw new Error(o.name + ': ' + gl.getProgramInfoLog(o.p) + (gl.getShaderInfoLog(o.p[gl.VERTEX_SHADER]) || '') + (gl.getShaderInfoLog(o.p[gl.FRAGMENT_SHADER]) || ''));
    o.u = {}; const n = gl.getProgramParameter(o.p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(o.p, i); o.u[a.name] = [gl.getUniformLocation(o.p, a.name), a.type]; }
  }
  function use(name, vals) {
    const o = P[ultra() ? name + 'U' : name] || P[name]; gl.useProgram(o.p); let unit = 0; uso = o;
    for (const k in vals) { const u = o.u[k]; if (!u) continue; const v = vals[k], [l, t] = u;
      if (t === gl.FLOAT) gl.uniform1f(l, v); else if (t === gl.FLOAT_VEC2) gl.uniform2fv(l, v); else if (t === gl.FLOAT_VEC3) gl.uniform3fv(l, v); else if (t === gl.FLOAT_VEC4) gl.uniform4fv(l, v); else if (t === gl.FLOAT_MAT4) gl.uniformMatrix4fv(l, false, v);
      else { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(t === gl.SAMPLER_3D ? gl.TEXTURE_3D : gl.TEXTURE_2D, v); gl.uniform1i(l, unit++); } }
  }
  const buf = (d, t = gl.ARRAY_BUFFER, u = gl.STATIC_DRAW) => { const b = gl.createBuffer(); gl.bindBuffer(t, b); gl.bufferData(t, d, u); return b; };
  function attr(loc, b, n, stride = 0, off = 0, div = 0) { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, n, gl.FLOAT, false, stride, off); if (div) gl.vertexAttribDivisor(loc, div); }
  function tex(w, h, ifmt, fmt, type, data = null, filt = gl.LINEAR, wrap = gl.CLAMP_TO_EDGE) { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, ifmt, w, h, 0, fmt, type, data); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filt); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap); return t; }
  function fbo(t) { const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); return f; }

  // ---------- geometria do trigo ----------
  function wheatGeo(lod, barba) {
    const p = [], n = [], m = [], ix = []; let c = 0; const v = (x, y, z, a, b, d, part, t) => { p.push(x, y, z); n.push(a, b, d); m.push(part, t); return c++; };
    const hs = lod === 0 ? [0, .13, .38, .62, .80] : lod === 1 ? [0, .13, .80] : [.05, .80], r0 = [.013, .014, .024][lod];
    hs.forEach((y, i) => { for (let k = 0; k < 3; k++) { const a = k * 2.094, r = r0 * (1 - .4 * y); v(Math.cos(a) * r, y, Math.sin(a) * r, Math.cos(a), .2, Math.sin(a), 0, y); if (i) { const b = (i - 1) * 3 + k, d = (i - 1) * 3 + (k + 1) % 3; ix.push(b, b + 3, d, d, b + 3, d + 3); } } });
    const kern = (cx, cy, cz, ox, oz, len, wd, tilt, t0, t1) => { // grão: octaedro alongado, inclinado para fora
      const s = c, ax = [ox * tilt, 1, oz * tilt], l = Math.hypot(...ax); ax[0] /= l; ax[1] /= l; ax[2] /= l; const sd = V.norm(V.cross(ax, [.01, 0, 1])), fr = V.cross(ax, sd);
      const q = [[ax, len * .62, t1], [ax, -len * .38, t0], [sd, wd, 0], [sd, -wd, 0], [fr, wd, 0], [fr, -wd, 0]];
      q.forEach(([d, k, t], i) => { const nn = V.norm([d[0] * Math.sign(k) + ox * .55, d[1] * Math.sign(k) + .1, d[2] * Math.sign(k) + oz * .55]); v(cx + d[0] * k, cy + d[1] * k, cz + d[2] * k, ...nn, 2, i > 1 ? (t0 + t1) * .5 : t); });
      for (const [a, b] of [[2, 4], [4, 3], [3, 5], [5, 2]]) ix.push(s, s + a, s + b, s + 1, s + b, s + a);
    };
    if (lod === 0) {
      for (let r = 0; r < 7; r++) for (let k = 0; k < 4; k++) { const f = r / 6, y = .735 + r * .049 + (k & 1) * .024, a = k * 1.5708, w = .030 * Math.sin(.75 + f * 1.9), ox = Math.cos(a), oz = Math.sin(a); kern(ox * w, y, oz * w, ox, oz, .098, .0255 * (1 - .3 * f), .42, .10 + f * .3, .62 + f * .38); }
      kern(0, 1.09, 0, 0, 0, .10, .017, 0, .6, 1);
      if (barba) for (let r = 0; r < 7; r++) for (let k = 0; k < 3; k++) { const a = k * 2.094 + r * .9, y = .80 + r * .049, ox = Math.cos(a), oz = Math.sin(a), l = .20 + .05 * ((r * 5 + k * 3) % 4) / 3, s = c, w = .0022; v(ox * .03 - oz * w, y, oz * .03 + ox * w, ox, .4, oz, 2, .72); v(ox * .03 + oz * w, y, oz * .03 - ox * w, ox, .4, oz, 2, .72); v(ox * (.03 + l * .34), y + l, oz * (.03 + l * .34), ox, .4, oz, 2, 1); ix.push(s, s + 1, s + 2); }
      for (const [a, h0, l] of [[.4, .0, .62], [2.7, .02, .52], [4.6, .24, .40]]) { // folhas
        const s = c, dx = Math.cos(a), dz = Math.sin(a); for (let i = 0; i <= 3; i++) { const t = i / 3, o = t * l * .55, y = h0 + l * (t * 1.15 - t * t * .75), w = .013 * (1 - t) + .001; v(dx * o - dz * w, y, dz * o + dx * w, -dx * .5, .8, -dz * .5, 1, .25 + t * .75); v(dx * o + dz * w, y, dz * o - dx * w, -dx * .5, .8, -dz * .5, 1, .25 + t * .75); if (i) { const b = s + i * 2 - 2; ix.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); } }
      }
    } else if (lod === 1) {
      for (let r = 0; r < 4; r++) for (let k = 0; k < 2; k++) { const f = r / 3, a = k * 3.1416 + r * 1.5708, ox = Math.cos(a), oz = Math.sin(a), w = .026 * (1 - f * .4); kern(ox * w, .755 + r * .088, oz * w, ox, oz, .16, .036 * (1 - .28 * f), .28, .1 + f * .3, .65 + f * .35); }
      const s = c; v(-.014, 0, 0, 0, .8, .4, 1, .2); v(.014, 0, 0, 0, .8, .4, 1, .2); v(.02, .5, .2, 0, .8, .4, 1, 1); ix.push(s, s + 1, s + 2);
    } else kern(0, .88, 0, 0, 0, .44, .058, 0, .12, 1);
    // ordem dos triângulos: o que sobra do toco, as folhas, o resto. Assim toco e capim desenham só um pedaço da mesma malha
    const tri = []; for (let i = 0; i < ix.length; i += 3) tri.push(ix.slice(i, i + 3)); const folha = t => t.every(i => m[i * 2] === 1), toco = t => t.filter(i => p[i * 3 + 1] <= .13).length > 1, ord = t => folha(t) ? toco(t) ? 1 : 2 : toco(t) ? 0 : 3;
    tri.sort((a, b) => ord(a) - ord(b)); const q = [0, 1, 2].map(k => tri.filter(t => ord(t) === k).length * 3); return { p, n, m, ix: tri.flat(), toco: q[0] + q[1], fo: q[0] * 2, fn: q[1] + q[2] };
  }

  // ---------- objetos de cenário ----------
  function builder() {
    const d = []; const tri = (a, b, c, col, m = 0) => { const n = V.norm(V.cross(V.sub(b, a), V.sub(c, a))); for (const q of [a, b, c]) d.push(...q, ...n, ...col, m); };
    const quad = (a, b, c, e, col, m) => { tri(a, b, c, col, m); tri(a, c, e, col, m); };
    const box = (x0, y0, z0, x1, y1, z1, col, m = 0) => { const p = (x, y, z) => [x ? x1 : x0, y ? y1 : y0, z ? z1 : z0]; quad(p(0, 0, 1), p(1, 0, 1), p(1, 1, 1), p(0, 1, 1), col, m); quad(p(1, 0, 0), p(0, 0, 0), p(0, 1, 0), p(1, 1, 0), col, m); quad(p(1, 0, 1), p(1, 0, 0), p(1, 1, 0), p(1, 1, 1), col, m); quad(p(0, 0, 0), p(0, 0, 1), p(0, 1, 1), p(0, 1, 0), col, m); quad(p(0, 1, 1), p(1, 1, 1), p(1, 1, 0), p(0, 1, 0), col, m); };
    const beam = (a, b, w, col, m = 0) => { const f = V.norm(V.sub(b, a)), s = V.norm(V.cross(f, Math.abs(f[1]) > .9 ? [1, 0, 0] : [0, 1, 0])), u = V.cross(s, f), c = (p, i, j) => p.map((x, k) => x + s[k] * i * w + u[k] * j * w); const e = [[-1, -1], [1, -1], [1, 1], [-1, 1]]; for (let i = 0; i < 4; i++) { const g = e[i], h = e[(i + 1) % 4]; quad(c(a, ...h), c(a, ...g), c(b, ...g), c(b, ...h), col, m); } quad(...e.map(g => c(b, ...g)).reverse(), col, m); quad(...e.map(g => c(a, ...g)), col, m); };
    const xf = (from, f) => { for (let i = from; i < d.length; i += 10) { const [p, n] = f([d[i], d[i + 1], d[i + 2]], [d[i + 3], d[i + 4], d[i + 5]]); for (let k = 0; k < 3; k++) { d[i + k] = p[k]; d[i + 3 + k] = n[k]; } } };
    const place = (from, x, z, yaw, s = 1, y = hgt(x, z)) => { const c = Math.cos(yaw), k = Math.sin(yaw), r = v => [v[0] * c + v[2] * k, v[1], -v[0] * k + v[2] * c]; xf(from, (p, n) => { p = r(p); return [[p[0] * s + x, p[1] * s + y, p[2] * s + z], r(n)]; }); };
    return { d, tri, quad, box, beam, xf, place };
  }
  const ico = (() => { const t = 1.618, v = [[-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]].map(V.norm), f = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]], o = []; const mid = (a, b) => V.norm(a.map((x, i) => x + b[i])); for (const [a, b, c] of f) { const A = v[a], B = v[b], C = v[c], x = mid(A, B), y = mid(B, C), z = mid(C, A); o.push([A, x, z], [x, B, y], [z, y, C], [x, y, z]); } return o; })();
  function blob(g, x, y, z, r, col, m, ph) { const k = p => { const s = r * (1 + .13 * Math.sin(p[0] * 5 + ph) * Math.cos(p[1] * 4 + ph * 2) + .08 * Math.sin(p[2] * 9 + ph)); return [x + p[0] * s, y + p[1] * s * .86, z + p[2] * s]; }; for (const [a, b, c] of ico) g.tri(k(a), k(b), k(c), col, m); }
  function scenery() {
    const g = builder(), r = rng(77), red = [.36, .055, .045], dk = [.13, .035, .032], roof = [.115, .10, .115], wood = [.17, .105, .07]; let s = 0;
    // celeiro
    { const w = 4.6, l = 6.4, h = 4.1; g.box(-w, -.8, -l, w, h, l, red, 1);
      const pr = [[-w - .5, h - .35], [-w * .62, h + 2.35], [0, h + 3.6], [w * .62, h + 2.35], [w + .5, h - .35]];
      for (let i = 0; i < 4; i++) { const [x0, y0] = pr[i], [x1, y1] = pr[i + 1]; g.quad([x0, y0, l + .6], [x1, y1, l + .6], [x1, y1, -l - .6], [x0, y0, -l - .6], roof, 2); g.quad([x1, y1 - .12, l + .6], [x0, y0 - .12, l + .6], [x0, y0 - .12, -l - .6], [x1, y1 - .12, -l - .6], dk, 0); for (const z of [l + .6, -l - .6]) g.beam([x0, y0, z], [x1, y1, z], .11, [.42, .33, .27]); }
      for (const [z, d] of [[l, 1], [-l, -1]]) { const a = pr.map(([x, y], i) => [clamp(x, -w, w), i === 0 || i === 4 ? h : y - .05, z]); for (let i = 1; i < 4; i++) d > 0 ? g.tri(a[0], a[i + 1], a[i], red, 1) : g.tri(a[0], a[i], a[i + 1], red, 1);
        const zz = z + d * .07, tr = [.48, .37, .29]; g.box(-1.7, -.8, Math.min(z, zz), 1.7, 3.1, Math.max(z, zz), [.25, .04, .035], 1); for (const [p, q] of [[[-1.7, 0], [-1.7, 3.1]], [[1.7, 0], [1.7, 3.1]], [[-1.7, 3.1], [1.7, 3.1]], [[0, 0], [0, 3.1]], [[-1.7, .1], [0, 3]], [[0, 3], [1.7, .1]]]) g.beam([p[0], p[1], zz], [q[0], q[1], zz], .085, tr);
        g.box(-.65, 4.7, Math.min(z, zz), .65, 6, Math.max(z, zz), [.05, .03, .035]); for (const [p, q] of [[[-.65, 4.7], [.65, 4.7]], [[-.65, 6], [.65, 6]], [[-.65, 4.7], [-.65, 6]], [[.65, 4.7], [.65, 6]]]) g.beam([p[0], p[1], zz], [q[0], q[1], zz], .08, tr); }
      for (const x of [-w, w]) for (const z of [-l, l]) g.beam([x, -.5, z], [x, h, z], .13, [.42, .33, .27]);
      g.place(s, BARN.x, BARN.z, .42); }
    // moinho
    s = g.d.length; { const N = 8, ring = (y, rr) => Array.from({ length: N }, (_, i) => { const a = (i + .5) / N * 6.2832; return [Math.sin(a) * rr, y, Math.cos(a) * rr]; }), lv = [[-.8, 2.75], [1.2, 2.6], [1.25, 2.35], [7.6, 1.62]], cs = [[.24, .20, .18], [.24, .20, .18], [.20, .125, .085]];
      for (let i = 0; i < 3; i++) { const a = ring(...lv[i]), b = ring(...lv[i + 1]); for (let k = 0; k < N; k++) g.quad(a[k], a[(k + 1) % N], b[(k + 1) % N], b[k], cs[i], i === 2 ? 1 : 0); }
      const e = ring(7.5, 2.0), f = ring(8.6, 1.5), t = [0, 9.9, 0]; for (let k = 0; k < N; k++) { const j = (k + 1) % N; g.quad(e[k], e[j], f[j], f[k], roof, 2); g.tri(f[k], f[j], t, roof, 2); }
      g.box(-.55, 0, 2.2, .55, 2.1, 2.62, [.10, .055, .04], 1); g.box(-.35, 4.3, 1.75, .35, 5.2, 2.12, [.9, .55, .2], 0); g.beam([0, 8.0, 0], [0, 8.0, 2.75], .17, wood); g.place(s, MILL.x, MILL.z, .55); }
    // cerca
    { const e = HALF + 3.2, st = 3.1; for (let side = 0; side < 4; side++) for (let a = -e; a < e - .1; a += st) { if (side === 0 && Math.abs(a) < 5) continue; const at = q => { q = Math.min(q, e); return side === 0 ? [q, e] : side === 1 ? [q, -e] : side === 2 ? [e, q] : [-e, q]; }, p = at(a), n = at(a + st), y = hgt(...p), y2 = hgt(...n), j = (r() - .5) * .16, c = wood.map(x => x * (.8 + r() * .5)); g.beam([p[0], y - .3, p[1]], [p[0] + j, y + 1.22, p[1] + j], .075, c); for (const h of [.5, .95]) g.beam([p[0], y + h + (r() - .5) * .08, p[1]], [n[0], y2 + h + (r() - .5) * .08, n[1]], .042, c); } }
    // fardos de feno
    for (const [x, z, a] of [[21.5, -21, .5], [22.6, -23.2, 1.2], [5.6, -19.2, 2.2], [66, 22, .4], [-67, -8, 1.4], [70, -20, 2]]) { s = g.d.length; const N = 14, hay = [.62, .40, .13]; for (let i = 0; i < N; i++) { const p = i / N * 6.2832, q = (i + 1) / N * 6.2832, u = [-.75, Math.cos(p) + .95, Math.sin(p)], v = [-.75, Math.cos(q) + .95, Math.sin(q)], c = hay.map(x => x * (.85 + (i & 1) * .15)); g.quad(u, v, [.75, v[1], v[2]], [.75, u[1], u[2]], c); g.tri([.75, .95, 0], [.75, u[1], u[2]], [.75, v[1], v[2]], hay); g.tri([-.75, .95, 0], [-.75, v[1], v[2]], [-.75, u[1], u[2]], hay); } g.place(s, x, z, a, 1); }
    // espantalho
    s = g.d.length; { const sh = [.17, .23, .30]; g.beam([0, -.3, 0], [0, 2.5, 0], .05, wood); g.beam([-1.05, 1.72, 0], [1.05, 1.72, 0], .045, wood); g.box(-.32, 1.0, -.15, .32, 1.86, .15, sh); g.beam([-.32, 1.72, 0], [-.92, 1.66, 0], .115, sh); g.beam([.32, 1.72, 0], [.92, 1.66, 0], .115, sh); blob(g, 0, 2.13, 0, .22, [.62, .45, .25], 0, 1); const hat = [.33, .20, .08]; for (let i = 0; i < 10; i++) { const a = i / 10 * 6.2832, b = (i + 1) / 10 * 6.2832, p = [Math.sin(a), Math.cos(a)], q = [Math.sin(b), Math.cos(b)], at = (v, rr, y) => [v[0] * rr, y, v[1] * rr]; g.quad(at(p, .52, 2.24), at(q, .52, 2.24), at(q, .22, 2.32), at(p, .22, 2.32), hat); g.quad(at(q, .52, 2.24), at(p, .52, 2.24), at(p, .2, 2.26), at(q, .2, 2.26), hat); g.tri(at(p, .22, 2.32), at(q, .22, 2.32), [.05, 2.78, 0], hat); } for (const x of [-.98, .98]) for (let i = 0; i < 5; i++) g.beam([x, 1.67, 0], [x + Math.sign(x) * .2, 1.5 + i * .06, (i - 2) * .06], .012, [.7, .5, .2]); g.place(s, -9, 6, .3); }
    // árvores
    for (let i = 0; i < 120; i++) { const a = r() * 6.2832, d = 74 + 190 * r() ** 1.25, x = Math.sin(a) * d, z = Math.cos(a) * d; if (Math.max(Math.abs(x), Math.abs(z)) < HALF + 9) continue; s = g.d.length; const h = 1.7 + r() * 1.4, col = [1, 1, 1].map(() => .8 + r() * .4); g.beam([0, -.6, 0], [.15, h + .6, .1], .24, [.09, .06, .05]); const n = 3 + (r() * 3 | 0); for (let k = 0; k < n; k++) blob(g, k ? (r() - .5) * 2.9 : .15, h + (k ? 1.1 + r() * 1.9 : 1.4), k ? (r() - .5) * 2.9 : .1, (k ? 1.25 : 1.7) + r() * .85, col, 3, r() * 9); g.place(s, x, z, r() * 6, .85 + r() * .7); }
    // árvore grande e banco: o lugar de sentar
    s = g.d.length; { const oc = [1.05, 1, .9]; g.beam([0, -.6, 0], [.25, 3.4, .1], .42, [.12, .075, .06]); g.beam([.2, 2.9, 0], [1.9, 4.5, .4], .16, [.12, .075, .06]); g.beam([.2, 2.7, 0], [-1.5, 4.3, -.6], .16, [.12, .075, .06]); for (const [x, y, z, q] of [[0, 5.6, 0, 2.3], [2.2, 5.0, .5, 1.7], [-1.9, 4.9, -.7, 1.8], [.4, 5.2, 1.9, 1.6], [.2, 5.3, -1.9, 1.6]]) blob(g, x, y, z, q, oc, 3, x * 3 + z); g.place(s, BANCO.x - 2.9, BANCO.z + 1.2, .4); }
    s = g.d.length; { for (const z of [-.18, 0, .18]) g.box(-1.1, .46, z - .07, 1.1, .52, z + .07, wood); for (const y of [.72, .92]) g.box(-1.1, y, .30, 1.1, y + .14, .35, wood); for (const x of [-.92, .92]) { g.box(x - .05, -.3, -.22, x + .05, .46, -.12, wood); g.box(x - .05, -.3, .22, x + .05, 1.08, .32, wood); } g.place(s, BANCO.x, BANCO.z, -.06); }
    return g.d;
  }
  function paper() { const g = builder(), w = [.20, .13, .09]; g.beam([0, -.3, 0], [0, 1.45, 0], .035, w); const pg = [.95, .86, .66], N = 6; for (let i = 0; i < N; i++) { const a = i / N, b = (i + 1) / N, z = t => .05 + .05 * Math.sin(t * 3) + .05 * t * t, y = t => 1.42 - t * .46; g.quad([-.17, y(b), z(b)], [.17, y(b), z(b)], [.17, y(a), z(a)], [-.17, y(a), z(a)], pg); g.quad([.17, y(b), z(b) - .004], [-.17, y(b), z(b) - .004], [-.17, y(a), z(a) - .004], [.17, y(a), z(a) - .004], pg); if (i > 0) g.quad([-.12, y(a) - .012, z(a) + .006], [.12 - (i % 3) * .04, y(a) - .012, z(a) + .006], [.12 - (i % 3) * .04, y(a), z(a) + .006], [-.12, y(a), z(a) + .006], [.35, .22, .14]); } g.beam([0, 1.38, .02], [0, 1.38, .09], .018, [.3, .1, .08]); return g.d; }
  function ratGeo() { const o = [], t = (a, b, c) => { for (const v of [a, b, c]) o.push(v[0], v[1], v[2], 0); }, R1 = [[0, .06, -.36, .01], [0, .10, -.24, .07], [0, .13, -.05, .115], [0, .13, .14, .125], [0, .09, .28, .05], [0, .05, .42, .014], [0, .03, .62, .010], [.05, .03, .80, .004]], at = (r, k) => { const a = k / 6 * 6.2832; return [r[0] + Math.sin(a) * r[3], r[1] + Math.cos(a) * r[3], r[2]]; }; for (let i = 1; i < R1.length; i++) for (let k = 0; k < 6; k++) { const a = at(R1[i - 1], k), b = at(R1[i - 1], k + 1), c = at(R1[i], k), d = at(R1[i], k + 1); t(a, b, c); t(b, d, c); } for (const s of [-1, 1]) t([.03 * s, .15, -.23], [.10 * s, .21, -.20], [.07 * s, .13, -.18]); return o; }
  // ---------- achados raros ----------
  function cervo() { // olha para -z, como os outros bichos
    const g = builder(), c = [.50, .27, .12], cl = [.80, .62, .42], dk = [.12, .07, .05], ch = [.72, .60, .44];
    blob(g, 0, 1.16, .30, .37, c, 0, 1); blob(g, 0, 1.17, -.05, .33, c, 0, 2); blob(g, 0, 1.22, -.36, .34, c, 0, 3); blob(g, 0, 1.02, .05, .27, cl, 0, 1); blob(g, 0, 1.20, .64, .12, cl, 0, 1);
    g.beam([0, 1.26, -.48], [0, 1.80, -.76], .115, c); blob(g, 0, 1.88, -.82, .165, c, 0, 4); g.beam([0, 1.87, -.88], [0, 1.77, -1.13], .070, c); blob(g, 0, 1.765, -1.15, .055, dk, 0, 1);
    for (const s of [-1, 1]) {
      for (const [z, k] of [[-.42, .05], [.44, -.07]]) { g.beam([.17 * s, 1.0, z], [.16 * s, .52, z + k], .062, c); g.beam([.16 * s, .52, z + k], [.16 * s, .06, z], .036, c); g.beam([.16 * s, .07, z], [.16 * s, -.12, z - .02], .044, dk); }
      g.beam([.11 * s, 1.95, -.76], [.33 * s, 2.03, -.68], .042, c); blob(g, .125 * s, 1.90, -.92, .026, dk, 0, 1);
      const p = [[.07, 2.00, -.77], [.24, 2.28, -.66], [.40, 2.52, -.70], [.38, 2.80, -.86]].map(([x, y, z]) => [x * s, y, z]); for (let i = 0; i < 3; i++) g.beam(p[i], p[i + 1], .024 - i * .004, ch);
      g.beam(p[1], [.22 * s, 2.50, -.92], .016, ch); g.beam(p[2], [.58 * s, 2.74, -.62], .016, ch); g.beam(p[2], [.30 * s, 2.72, -.60], .014, ch);
    } return g.d;
  }
  function porta() { // o celeiro aberto, com luz dentro (no lugar da porta fechada)
    const g = builder(), z = 6.60, w = 1.62, h = 3.02, N = 12; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const x = a => -w + a / N * 2 * w, y = b => b / N * h, u = (i + .5) / N * 2 - 1, v = (j + .5) / N, k = 1.5 * Math.exp(-(u * u * 1.1 + (v - .42) ** 2 * 4.5)) + .10; g.quad([x(i), y(j), z], [x(i + 1), y(j), z], [x(i + 1), y(j + 1), z], [x(i), y(j + 1), z], [.80 * k, .38 * k, .11 * k], 5); }
    for (const [x, y, a, b] of [[-1.62, 0, 1.15, .95], [-.42, 0, .85, .62], [.62, 0, 1.0, 1.25]]) g.quad([x, y, z + .02], [x + a, y, z + .02], [x + a, y + b, z + .02], [x, y + b, z + .02], [.10, .045, .018], 5);
    g.beam([.25, 1.95, z + .03], [.25, h, z + .03], .012, [.05, .03, .02], 5); g.box(.13, 1.62, z + .02, .37, 1.95, z + .05, [3.4, 2.1, .8], 5);
    for (const s of [-1, 1]) { g.beam([s * 1.7, -.2, 6.5], [s * 1.7, 3.1, 6.5], .09, [.48, .37, .29]); g.box(Math.min(s * 1.75, s * 1.85), 0, 6.5, Math.max(s * 1.75, s * 1.85), 3.05, 8.05, [.30, .05, .042], 1); }
    g.place(0, BARN.x, BARN.z, .42); return g.d;
  }
  // ---------- marcas que os achados deixam na fazenda ----------
  function janela() { const g = builder(), z = 6.50, q = (x0, y0, x1, y1, d, c, m) => g.quad([x0, y0, z + d], [x1, y0, z + d], [x1, y1, z + d], [x0, y1, z + d], c, m); q(-.57, 4.78, .57, 5.92, 0, [1.5, .74, .22], 5); q(-.57, 4.78, .57, 5.15, .01, [1.0, .42, .11], 5); q(-.035, 4.78, .035, 5.92, .02, [.12, .05, .03], 5); q(-.57, 5.32, .57, 5.39, .02, [.12, .05, .03], 5); g.place(0, BARN.x, BARN.z, .42); return g.d; }
  function desenho() { // o mesmo traço do trigo, a cal na parede
    const g = builder(), z = 6.50, c = [.78, .72, .58], arco = (x, y, r, w, n) => { for (let i = 0; i < n; i++) { const a = i / n * 6.2832, b = (i + 1) / n * 6.2832, p = (t, k) => [x + Math.cos(t) * k, y + Math.sin(t) * k, z]; g.quad(p(a, r), p(a, r + w), p(b, r + w), p(b, r), c); } };
    arco(0, 3.93, .44, .06, 28); arco(0, 3.93, 0, .10, 10); for (let i = 0; i < 3; i++) { const a = i * 2.0944 + 1.5708, x = Math.cos(a), y = Math.sin(a), w = .025; g.quad([-y * w, 3.93 + x * w, z], [y * w, 3.93 - x * w, z], [x * .36 + y * w, 3.93 + y * .36 - x * w, z], [x * .36 - y * w, 3.93 + y * .36 + x * w, z], c); arco(x * .47, 3.93 + y * .47, .07, .06, 12); } g.place(0, BARN.x, BARN.z, .42); return g.d; }
  function seca() { // a espiga gigante, seca e amarrada ao braço do espantalho
    const g = builder(), st = [.42, .27, .10], gr = [.60, .38, .11]; let a = [.70, -.2, -.16]; for (const b of [[.72, 1.0, -.15], [.78, 1.9, -.13], [.90, 2.5, -.10]]) { g.beam(a, b, .032, st); a = b; }
    for (let r = 0; r < 8; r++) for (let k = 0; k < 4; k++) { const f = r / 7, t = k * 1.5708 + (r & 1) * .785, w = .105 * Math.sin(.7 + f * 1.9); blob(g, .88 + f * .20 + Math.cos(t) * w, 2.38 + r * .125, -.10 + Math.sin(t) * w, .088 * (1 - f * .3), gr.map(x => x * (.8 + .3 * f)), 0, r + k); }
    for (const y of [1.62, 1.70, 1.78]) g.box(.66, y, -.21, .86, y + .035, .07, [.62, .50, .30]); g.place(0, -9, 6, .3); return g.d; }
  function lampiao() { const g = builder(), w = [.15, .095, .065], f = [.06, .05, .05]; g.beam([0, -.3, 0], [0, 1.75, 0], .045, w); g.beam([0, 1.68, 0], [-.42, 1.68, 0], .03, w); g.beam([-.38, 1.66, 0], [-.38, 1.55, 0], .01, f); g.box(-.47, 1.50, -.09, -.29, 1.55, .09, f); g.box(-.46, 1.22, -.08, -.30, 1.26, .08, f); g.box(-.43, 1.26, -.05, -.33, 1.50, .05, [2.4, 1.35, .45], 5); for (const x of [-.45, -.31]) for (const z of [-.07, .07]) g.beam([x, 1.24, z], [x, 1.52, z], .008, f); g.place(0, BANCO.x + 1.95, BANCO.z - .15, 0); return g.d; }
  function piano() { // de frente para +z
    const g = builder(), w = [.17, .075, .040], d = [.085, .040, .026], b = [.030, .024, .026];
    g.box(-.76, -.1, -.32, .76, 1.18, .04, w); g.box(-.81, 1.18, -.36, .81, 1.24, .08, d); g.box(-.76, .60, .04, .76, .69, .40, w); g.box(-.76, .69, .04, .76, .74, .12, d);
    for (const s of [-1, 1]) { g.box(s > 0 ? .68 : -.76, .69, .04, s > 0 ? .76 : -.68, .82, .40, w); g.beam([.69 * s, -.1, .34], [.69 * s, .62, .34], .045, d); }
    g.box(-.67, .69, .13, .67, .725, .385, [.92, .87, .74]); for (let i = 1; i < 26; i++) g.box(-.67 + i * .0515 - .002, .7255, .13, -.67 + i * .0515 + .002, .7265, .385, b); for (let i = 0; i < 25; i++) if (![2, 6].includes(i % 7)) g.box(-.632 + i * .0515, .725, .13, -.605 + i * .0515, .750, .29, b);
    g.quad([-.30, .84, .13], [.30, .84, .13], [.30, 1.12, .05], [-.30, 1.12, .05], [.90, .82, .62]); for (let i = 0; i < 5; i++) g.quad([-.25, .89 + i * .045, .122 - i * .0129], [.25, .89 + i * .045, .122 - i * .0129], [.25, .896 + i * .045, .121 - i * .0129], [-.25, .896 + i * .045, .121 - i * .0129], [.35, .22, .14]);
    g.box(-.34, .42, .72, .34, .50, 1.04, [.34, .07, .06]); for (const x of [-.29, .29]) for (const z of [.77, .99]) g.beam([x, -.1, z], [x, .43, z], .028, d); return g.d;
  }
  function sails() { const g = builder(), w = [.21, .135, .09]; for (let i = 0; i < 4; i++) { const s = g.d.length; g.beam([0, 0, 0], [0, 6.1, 0], .10, w); g.beam([.95, 1.2, .1], [.95, 6, .02], .045, w); for (let y = 1.2; y <= 6.01; y += .6) g.beam([-.12, y, .03], [.95, y, .09], .035, w); g.quad([.1, 1.2, .02], [.92, 1.2, .08], [.92, 5.95, .03], [.1, 5.95, 0], [.60, .50, .38]); g.quad([.92, 1.2, .07], [.1, 1.2, .01], [.1, 5.95, -.01], [.92, 5.95, .02], [.60, .50, .38]); const a = i * Math.PI / 2, c = Math.cos(a), k = Math.sin(a), f = v => [v[0] * c - v[1] * k, v[0] * k + v[1] * c, v[2]]; g.xf(s, (p, n) => [f(p), f(n)]); } g.beam([0, 0, -.2], [0, 0, .35], .22, w); return g.d; }
  function scythe() { // cabo curvo + lâmina
    const g = builder(), wd = [.24, .135, .07], pt = t => [Math.sin(t * 3.1) * .06, t * 1.75, Math.sin(t * 5.2) * .035]; for (let i = 0; i < 12; i++) g.beam(pt(i / 12), pt((i + 1) / 12), .019, wd.map(x => x * (1 + .12 * (i & 1)))); g.beam([.04, .82, .02], [.05, .86, -.20], .016, wd); for (const y of [1.62, 1.69]) g.beam([pt(y / 1.75)[0], y, pt(y / 1.75)[2]], [pt(y / 1.75)[0], y + .025, pt(y / 1.75)[2]], .028, [.16, .15, .15], 4);
    const N = 16, top = [], bot = []; for (let i = 0; i <= N; i++) { const t = i / N, x = -t * 1.05, y = 1.72 + .17 * Math.sin(t * 1.9) - .42 * t * t; const w = .115 * (1 - t) ** .6 * (.65 + .35 * Math.sin(t * 3.1)) + .002; top.push([x, y, .02]); bot.push([x + .03 * t, y - w, .02]); }
    for (let i = 0; i < N; i++) { const st = [.40, .42, .45], ed = [.86, .92, .95], mix = (a, b, t) => a.map((v, k) => lerp(v, b[k], t)), m0 = mix(top[i], bot[i], .68), m1 = mix(top[i + 1], bot[i + 1], .68), z = (v, d) => [v[0], v[1], v[2] + d]; for (const s of [1, -1]) { const q = (a, b, c, d, col) => s > 0 ? g.quad(a, b, c, d, col, 4) : g.quad(d, c, b, a, col, 4); q(z(top[i], .006 * s), z(top[i + 1], .006 * s), z(m1, .010 * s), z(m0, .010 * s), st); q(z(m0, .010 * s), z(m1, .010 * s), bot[i + 1], bot[i], ed); } }
    return g.d;
  }
  function birdGeo() { const o = [], t = (a, b, c) => { for (const v of [a, b, c]) o.push(v[0], v[1], v[2], v[3] || 0); }; const nose = [0, .02, -.62], tail = [0, .02, .62], up = [0, .13, -.05], dn = [0, -.12, -.05], l = [-.13, 0, -.05], r = [.13, 0, -.05]; for (const [a, b] of [[up, r], [r, dn], [dn, l], [l, up]]) { t(nose, a, b); t(tail, b, a); } t([0, .03, .35], [-.17, .03, .82], [.17, .03, .82]); for (const s of [-1, 1]) { const a = [.08 * s, .04, -.28, 0], b = [.08 * s, .04, .22, 0], c = [.62 * s, .04, -.34, .5 * s], d = [.62 * s, .04, .20, .5 * s], e = [1.25 * s, .04, .06, s], f = [1.15 * s, .04, .24, s]; t(a, b, c); t(b, d, c); t(c, d, e); t(d, f, e); } return o; }

  function trigoVao(g) { const a = gl.createVertexArray(); gl.bindVertexArray(a); attr(0, buf(new Float32Array(g.p)), 3); attr(1, buf(new Float32Array(g.n)), 3); attr(2, buf(new Float32Array(g.m)), 2); attr(3, B.pk, 4, 24, 0, 1); attr(4, B.pk, 2, 24, 16, 1); buf(new Uint16Array(g.ix), gl.ELEMENT_ARRAY_BUFFER); return { a, n: g.ix.length, toco: g.toco, fo: g.fo, fn: g.fn }; }
  // ---------- só vai para a placa o que pode aparecer ----------
  // Cada bloco do campo é guardado em ordem: espigas, murchas, tocos, capim. Covas vazias nem entram, e cada grupo usa só a parte da malha que se vê.
  function arruma(c, agora) {
    const g = [[], [], [], []]; let vence = 0; for (let i = c * 256, f = i + 256; i < f; i++) { if (iA[i * 4 + 3] <= 0) continue; const k = iS[i * 2 + 1], t = iS[i * 2]; if (k > 2.5) { g[3].push(i); continue; } if (k < .5) { g[0].push(i); continue; }
      const r = iA[i * 4 + 2] * 91.7; if (r - Math.floor(r) < pkFlor) g[0].push(i); else if (agora < t + 1.5) { g[0].push(i); vence = Math.max(vence, t + 1.5); } else g[k > 1.5 ? 1 : 2].push(i); }
    let o = c * 1536; for (let j = 0; j < 4; j++) { cont[c * 4 + j] = g[j].length; for (const i of g[j]) { pk[o] = iA[i * 4]; pk[o + 1] = iA[i * 4 + 1]; pk[o + 2] = iA[i * 4 + 2]; pk[o + 3] = iA[i * 4 + 3]; pk[o + 4] = iS[i * 2]; pk[o + 5] = iS[i * 2 + 1]; o += 6; } } if (vence) espera.set(c, vence); else espera.delete(c);
  }
  function arrumaCampo(agora, flor) {
    if (flor > pkFlor || flor < pkFlor - .05) { pkFlor = flor > 0 ? flor + .004 : 0; for (let i = 0; i < CN * CN; i++) dirty.add(i); } for (const [c, t] of espera) if (agora >= t) dirty.add(c); if (!dirty.size) return;
    for (const c of dirty) arruma(c, agora); gl.bindBuffer(gl.ARRAY_BUFFER, B.pk); if (dirty.size > 80) gl.bufferSubData(gl.ARRAY_BUFFER, 0, pk); else for (const c of dirty) gl.bufferSubData(gl.ARRAY_BUFFER, c * 6144, pk, c * 1536, 1536); dirty.clear();
  }
  function bloco(g, c, longe) { // desenha um bloco; de longe, tocos e capim já não aparecem
    const j = c * 4, a = cont[j], b = cont[j + 1], d = cont[j + 2], e = cont[j + 3], des = (de, n, off, ix) => { if (!n) return; const o = c * 6144 + de * 24; gl.vertexAttribPointer(3, 4, gl.FLOAT, false, 24, o); gl.vertexAttribPointer(4, 2, gl.FLOAT, false, 24, o + 16); gl.drawElementsInstanced(gl.TRIANGLES, ix, gl.UNSIGNED_SHORT, off, n); };
    if (longe) { des(0, a, 0, g.n); return; } des(0, a + b, 0, g.n); des(a + b, d, 0, g.toco); if (g.fn) des(a + b + d, e, g.fo, g.fn);
  }
  // Paisagem e folhas separadas em quadras, cada uma com a esfera que a envolve
  function quadras(d) {
    const m = new Map(); for (let i = 0; i < d.length; i += 30) { const x = (d[i] + d[i + 10] + d[i + 20]) / 3, z = (d[i + 2] + d[i + 12] + d[i + 22]) / 3, k = Math.floor(x / 28) + ',' + Math.floor(z / 28); if (!m.has(k)) m.set(k, []); m.get(k).push(i); }
    const o = new Float32Array(d.length), q = []; let n = 0; for (const l of m.values()) { const a = [1e9, 1e9, 1e9], b = [-1e9, -1e9, -1e9], de = n; for (const i of l) for (let j = 0; j < 30; j++) { const v = d[i + j], e = j % 10; o[n++] = v; if (e < 3) { a[e] = Math.min(a[e], v); b[e] = Math.max(b[e], v); } } q.push([de / 10, (n - de) / 10, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) / 2 + .3]); }
    return { ...vaoMesh(o), q };
  }
  const visto = (pl, x, y, z, r) => { for (const p of pl) if (p[0] * x + p[1] * y + p[2] * z + p[3] < -r) return false; return true; };
  function partes(g, pl) { let de = 0, n = 0; gl.bindVertexArray(g.a); for (const q of g.q) { if (!visto(pl, q[2], q[3], q[4], q[5])) continue; if (q[0] === de + n) n += q[1]; else { if (n) gl.drawArrays(gl.TRIANGLES, de, n); [de, n] = q; } } if (n) gl.drawArrays(gl.TRIANGLES, de, n); }
  const planos = m => [[1, 0], [-1, 0], [1, 1], [-1, 1]].map(([s, i]) => { const p = [0, 4, 8, 12].map(k => m[k + 3] + s * m[k + i]), l = Math.hypot(p[0], p[1], p[2]); return p.map(x => x / l); });
  function vaoMesh(d) { const a = gl.createVertexArray(); gl.bindVertexArray(a); const b = buf(new Float32Array(d)); attr(0, b, 3, 40, 0); attr(1, b, 3, 40, 12); attr(2, b, 4, 40, 24); return { a, n: d.length / 10 }; }

  function noise3() { // ruído celular em azulejo 64³ para as nuvens
    const N = 64, o = new Uint8Array(N ** 3), r = rng(5), oct = [4, 8, 16].map(c => { const p = new Float32Array(c ** 3 * 3); for (let i = 0; i < p.length; i++) p[i] = r(); return [c, p]; }), wt = [.58, .28, .14];
    for (let z = 0; z < N; z++) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let s = 0; for (let q = 0; q < 3; q++) { const [c, p] = oct[q], X = (x + .5) / N * c, Y = (y + .5) / N * c, Z = (z + .5) / N * c, ix = X | 0, iy = Y | 0, iz = Z | 0; let m = 9; for (let k = -1; k < 2; k++) for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const a = ((iz + k + c) % c * c + (iy + j + c) % c) * c + (ix + i + c) % c, dx = ix + i + p[a * 3] - X, dy = iy + j + p[a * 3 + 1] - Y, dz = iz + k + p[a * 3 + 2] - Z, d = dx * dx + dy * dy + dz * dz; if (d < m) m = d; } s += wt[q] * (1 - Math.min(1, Math.sqrt(m) / 1.05)); } o[(z * N + y) * N + x] = clamp(s * 1.45, 0, 1) * 255; }
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_3D, t); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage3D(gl.TEXTURE_3D, 0, gl.R8, N, N, N, 0, gl.RED, gl.UNSIGNED_BYTE, o); for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_3D, k, gl.LINEAR); return t;
  }
  function noise2() { const N = 256, o = new Uint8Array(N * N), r = rng(9), L = [8, 16, 32, 64].map(c => [c, Float32Array.from({ length: c * c }, r)]); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let s = 0, a = .5; for (const [c, g] of L) { const X = x / N * c, Y = y / N * c, i = X | 0, j = Y | 0, u = sstep(0, 1, X - i), v = sstep(0, 1, Y - j), q = (a, b) => g[(b % c) * c + a % c]; s += a * lerp(lerp(q(i, j), q(i + 1, j), u), lerp(q(i, j + 1), q(i + 1, j + 1), u), v); a *= .55; } o[y * N + x] = clamp((s / 1.0 - .5) * 1.5 + .5, 0, 1) * 255; }
    const t = tex(N, N, gl.R8, gl.RED, gl.UNSIGNED_BYTE, o, gl.LINEAR_MIPMAP_LINEAR, gl.REPEAT); gl.generateMipmap(gl.TEXTURE_2D); if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 4); return t; }

  function plant() { // posições fixas; quem está vivo é decidido em game.js
    const r = rng(2024); for (let cz = 0; cz < W; cz++) for (let cx = 0; cx < W; cx++) { const i = idx(cx, cz) * 4; iA[i] = (cx + .5 + (r() - .5) * .86) * CELL - HALF; iA[i + 1] = (cz + .5 + (r() - .5) * .86) * CELL - HALF; iA[i + 2] = r(); iA[i + 3] = .86 + r() * .26; }
  }

  async function init(canvas, tick) {
    cv = canvas; gl = cv.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' }); if (!gl) throw new Error('webgl2');
    hdr11 = !!gl.getExtension('EXT_color_buffer_float'); hdr = hdr11 || !!gl.getExtension('EXT_color_buffer_half_float'); // alguns celulares só têm a segunda
    gl.getExtension('OES_texture_float_linear'); aniso = gl.getExtension('EXT_texture_filter_anisotropic'); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    for (const [n, v, f] of [['wheat', SH.wheatV, SH.wheatF], ['ground', SH.groundV, SH.groundF], ['mesh', SH.meshV, SH.meshF], ['depth', SH.depthV, SH.depthF], ['bird', SH.birdV, SH.birdF], ['part', SH.partV, SH.partF], ['mote', SH.moteV, SH.partF], ['wave', SH.waveV, SH.waveF], ['bake', SH.quadV, SH.bakeF], ['sky', SH.skyV, SH.skyF], ['down', SH.quadV, SH.downF], ['up', SH.quadV, SH.upF], ['comp', SH.quadV, SH.compF]]) prog(n, v, f);
    await tick(.15); for (const k in P) { finishProg(P[k]); } await tick(.35);
    T.n3 = noise3(); await tick(.6); T.n2 = noise2(); plant(); await tick(.72);
    B.pk = buf(pk, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW);
    B.wheat = [0, 1, 2].map(l => trigoVao(wheatGeo(l)));
    { const p = [0, 0], ix = [], NR = 110, NA = 180; for (let i = 1; i <= NR; i++) { const rr = i < 62 ? i * 1.5 : 91.5 * 1.045 ** (i - 61); for (let k = 0; k < NA; k++) { const a = k / NA * 6.28318; p.push(Math.cos(a) * rr, Math.sin(a) * rr); const c = 1 + (i - 1) * NA + k, d = 1 + (i - 1) * NA + (k + 1) % NA; if (i === 1) ix.push(0, d, c); else ix.push(c - NA, d - NA, c, d - NA, d, c); } } const a = gl.createVertexArray(); gl.bindVertexArray(a); attr(0, buf(new Float32Array(p)), 2); buf(new Uint16Array(ix), gl.ELEMENT_ARRAY_BUFFER); B.ground = { a, n: ix.length }; }
    cenario = scenery(); B.scene = quadras(cenario); B.sails = vaoMesh(sails()); B.scythe = vaoMesh(scythe()); B.paper = vaoMesh(paper()); B.obj = { cervo: vaoMesh(cervo()), porta: vaoMesh(porta()), piano: vaoMesh(piano()), janela: vaoMesh(janela()), desenho: vaoMesh(desenho()), seca: vaoMesh(seca()), lampiao: vaoMesh(lampiao()) }; await tick(.85);
    { const a = gl.createVertexArray(), g = birdGeo(); gl.bindVertexArray(a); const b = buf(new Float32Array(g)); attr(0, b, 3, 16, 0); attr(1, b, 1, 16, 12); B.birdI = buf(bd.byteLength, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW); attr(3, B.birdI, 4, 32, 0, 1); attr(4, B.birdI, 4, 32, 16, 1); B.bird = { a, n: g.length / 4 }; }
    { const a = gl.createVertexArray(), g = ratGeo(); gl.bindVertexArray(a); const b = buf(new Float32Array(g)); attr(0, b, 3, 16, 0); attr(1, b, 1, 16, 12); B.ratI = buf(rd.byteLength, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW); attr(3, B.ratI, 4, 32, 0, 1); attr(4, B.ratI, 4, 32, 16, 1); B.rat = { a, n: g.length / 4 }; }
    { const a = gl.createVertexArray(); gl.bindVertexArray(a); B.quad = buf(new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1])); attr(0, B.quad, 2); B.partI = buf(pd.byteLength, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW); attr(3, B.partI, 4, 36, 0, 1); attr(4, B.partI, 4, 36, 16, 1); attr(5, B.partI, 1, 36, 32, 1); B.part = a; B.mote = gl.createVertexArray(); gl.bindVertexArray(B.mote); attr(0, B.quad, 2); }
    { const p = []; for (let i = 0; i <= 80; i++) for (const y of [0, .5]) p.push(i / 40 - 1, y ? 1 : 0); const a = gl.createVertexArray(); gl.bindVertexArray(a); attr(0, buf(new Float32Array(p)), 2); B.wave = { a, n: p.length / 2 }; }
    B.none = gl.createVertexArray(); gl.bindVertexArray(null);
    T.field = tex(W, W, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, field);
    sombra('sh', [1024, 2048, 2048, 4096][q]);
    T.sky = []; FB.sky = []; T.sz = []; panorama(0); panorama(1);
    resize(); await tick(.9);
  }

  function sombra(n, z) { // mapa de sombra de lado z
    if (T[n]) { gl.deleteTexture(T[n]); gl.deleteFramebuffer(FB[n]); } T[n] = gl.createTexture(); T[n + 'z'] = z; gl.bindTexture(gl.TEXTURE_2D, T[n]); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, z, z); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    FB[n] = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, FB[n]); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, T[n], 0); gl.drawBuffers([gl.NONE]); fr = 0;
  }
  const ceuT = () => { const m = gl.getParameter(gl.MAX_TEXTURE_SIZE); return ultra() && !FONE && m >= 8192 ? [6144, 1152] : [Math.min(FONE ? 2048 : 4096, m), 768]; };
  function panorama(i) { // só recria se o tamanho mudou
    const [w, h] = ceuT(); if (T.sz[i]?.[0] === w) return; if (T.sky[i]) { gl.deleteTexture(T.sky[i]); gl.deleteFramebuffer(FB.sky[i]); }
    const t = hdr && !hdr11 ? tex(w, h, gl.RGBA16F, gl.RGBA, gl.HALF_FLOAT) : hdr ? tex(w, h, gl.R11F_G11F_B10F, gl.RGB, gl.HALF_FLOAT) : tex(w, h, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); T.sky[i] = t; T.sz[i] = [w, h]; FB.sky[i] = fbo(t);
  }
  // ---------- Ultra: só é montado na primeira vez que alguém liga ----------
  function folhas() { // folhas soltas sobre as copas, a partir dos triângulos do próprio cenário
    const r = rng(31), d = cenario, o = []; for (let i = 0; i < d.length; i += 30) { if (d[i + 9] !== 3) continue; const P0 = [d[i], d[i + 1], d[i + 2]], A = V.sub([d[i + 10], d[i + 11], d[i + 12]], P0), B2 = V.sub([d[i + 20], d[i + 21], d[i + 22]], P0), n = [d[i + 3], d[i + 4], d[i + 5]], perto = Math.hypot(P0[0] - BANCO.x, P0[2] - BANCO.z) < 9, q = perto ? 22 : Math.hypot(P0[0], P0[2]) < 125 ? 4 : 2, s0 = perto ? .13 : .24;
      for (let j = 0; j < q; j++) { let u = r(), w = r(); if (u + w > 1) { u = 1 - u; w = 1 - w; } const up = r() * (perto ? .26 : .2), c = [0, 1, 2].map(k => P0[k] + A[k] * u + B2[k] * w + n[k] * up), t = V.norm(V.cross(n, [r() - .5, r() - .5, r() - .5])), b = V.norm(V.cross(n, t).map((x, k) => x + n[k] * (r() * 1.4 - .5))), s = s0 * (.6 + r() * .8), m = V.norm(n.map(x => x + (r() - .5) * .5)), f = .72 + r() * .62, col = [d[i + 6] * f * (1 + r() * .22), d[i + 7] * f, d[i + 8] * f * .9], a = c.map((x, k) => x - b[k] * s), e = c.map((x, k) => x + b[k] * s), g = c.map((x, k) => x + t[k] * s * .45), h = c.map((x, k) => x - t[k] * s * .45); for (const p of [a, g, e, a, e, h]) o.push(p[0], p[1], p[2], m[0], m[1], m[2], col[0], col[1], col[2], 3.25); } } return o;
  }
  function montaUltra() {
    const U = '#define ULTRA\n' + (FONE ? '#define CEL\n' : ''), nomes = [['wheat', SH.wheatV, SH.wheatF], ['ground', SH.groundV, SH.groundF], ['mesh', SH.meshV, SH.meshF], ['grass', SH.grassV, SH.grassF], ['aux', SH.quadV, SH.auxF]]; for (const [n, v, f] of nomes) prog(n + 'U', v, f, U); prog('trigoZ', SH.wheatV, SH.depthF, '#define DEPTH\n'); prog('blur', SH.quadV, SH.blurF); prog('copy', SH.quadV, SH.copyF); for (const n of [...nomes.map(x => x[0] + 'U'), 'trigoZ', 'blur', 'copy']) finishProg(P[n]);
    B.folhas = quadras(folhas()); B.wheatU = trigoVao(wheatGeo(0, true));
    { const a = gl.createVertexArray(); gl.bindVertexArray(a); attr(0, buf(new Float32Array([-1, 0, 1, 0, -.8, .4, .8, .4, -.5, .75, .5, .75, 0, 1, /* de longe */ -1, 0, 1, 0, -.68, .56, .68, .56, 0, 1])), 2); B.grass = a; } gl.bindVertexArray(null); const er = gl.getError(); if (er) throw new Error('gl ' + er);
  }
  let RW = 0, RH = 0;
  function resize() {
    const dpr = (q === 3 ? clamp(devicePixelRatio || 1, 1.25, 2) : Math.min(devicePixelRatio || 1, [FONE ? 1.25 : .8, 1.25, 1.5][q])), w = Math.max(2, cv.clientWidth * dpr * scale | 0), h = Math.max(2, cv.clientHeight * dpr * scale | 0); if (w === RW && h === RH && FB.smp === samples && !!T.dep === ultra()) return; RW = w; RH = h; FB.smp = samples; cv.width = w; cv.height = h;
    for (const t of [T.res, ...(T.bl || [])]) t && gl.deleteTexture(t); for (const f of [FB.ms, FB.res, ...(FB.bl || [])]) f && gl.deleteFramebuffer(f); for (const r of [B.rc, B.rd]) r && gl.deleteRenderbuffer(r);
    const F = hdr ? gl.RGBA16F : gl.RGBA8, ty = hdr ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE, ms = Math.min(samples, gl.getInternalformatParameter(gl.RENDERBUFFER, F, gl.SAMPLES)?.[0] || 0);
    FB.ms = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, FB.ms); B.rc = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, B.rc); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, ms, F, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, B.rc);
    B.rd = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, B.rd); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, ms, gl.DEPTH_COMPONENT24, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, B.rd);
    T.res = tex(w, h, F, gl.RGBA, ty); FB.res = fbo(T.res); T.bl = []; FB.bl = []; T.bs = []; for (let i = 1; i <= 5; i++) { const a = Math.max(1, w >> i), b = Math.max(1, h >> i); T.bl.push(tex(a, b, F, gl.RGBA, ty)); FB.bl.push(fbo(T.bl[i - 1])); T.bs.push([a, b]); }
    for (const t of [T.dep, ...(T.aux || [])]) t && gl.deleteTexture(t); for (const f of [FB.dep, ...(FB.aux || [])]) f && gl.deleteFramebuffer(f); T.dep = T.aux = FB.dep = FB.aux = null;
    if (ultra()) { T.dep = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, T.dep); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, w, h); for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.NEAREST); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); FB.dep = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, FB.dep); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, T.dep, 0); gl.drawBuffers([gl.NONE]); T.aux = [0, 1].map(() => tex(w >> 1, h >> 1, F, gl.RGBA, ty)); FB.aux = T.aux.map(fbo); }
  }

  // ---------- céu em faixas ----------
  function bake(n) {
    const back = 1 - vol.cur; gl.bindFramebuffer(gl.FRAMEBUFFER, FB.sky[back]); const [PW, PH] = T.sz[back]; gl.viewport(0, 0, PW, PH); gl.enable(gl.SCISSOR_TEST); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.bindVertexArray(B.none); const p = vol.pal;
    use('bake', { uN: T.n3, uSun: p.sun, uZen: p.zen, uHor: p.hor, uGlow: p.glow, uCl: p.cl, uCs: p.cs, uCT: vol.ct, uCov: p.cov, uNight: p.night });
    for (let i = 0; i < n && vol.strip < STR; i++) { const w = PW / STR; gl.scissor(vol.strip * w, 0, w, PH); gl.drawArrays(gl.TRIANGLES, 0, 3); vol.strip++; } gl.disable(gl.SCISSOR_TEST);
  }
  let filaCeu = Promise.resolve(); const skyNow = tick => filaCeu = filaCeu.then(() => assaCeu(tick)); // uma troca de cada vez
  async function assaCeu(tick) { // assa os dois panoramas em pedaços, para não travar a placa de vídeo
    vol.busy = true; vol.pal = pal; for (let k = 0; k < 2; k++) { vol.strip = 0; panorama(1 - vol.cur); while (vol.strip < STR) { bake(4); await tick((k * STR + vol.strip) / (2 * STR)); } vol.cur = 1 - vol.cur; vol.ct += .035; } vol.mix = 0; vol.busy = false; }
  function skyStep(dt) { // sempre em transição suave da textura atual para a próxima
    if (vol.busy) return;
    if (vol.strip < STR) { if (!vol.strip) { vol.pal = pal; } bake(1); vol.mix = 0; return; }
    vol.mix += dt / 9; if (vol.mix >= 1) { vol.cur = 1 - vol.cur; vol.mix = 0; vol.strip = 0; vol.ct += .035; }
  }

  const lavoura = (x, z, r) => { // o quadrado inteiro é terra plantada?
    const a = Math.floor((x - r + HALF) / CELL) - 1, b = Math.floor((x + r + HALF) / CELL) + 1, c = Math.floor((z - r + HALF) / CELL) - 1, d = Math.floor((z + r + HALF) / CELL) + 1; if (a < 1 || c < 1 || b > W - 2 || d > W - 2) return false; for (let j = c; j <= d; j++) for (let i = a; i <= b; i++) if (field[(j * W + i) * 4 + 2]) return false; return true; };
  function setState(i, t, k, cx, cz) { iS[i * 2] = t; iS[i * 2 + 1] = k; dirty.add(i >> 8); const f = (cz * W + cx) * 4; field[f] = k ? 0 : 255; field[f + 1] = k === 2 ? 255 : 0; field[f + 2] = k === 3 ? 255 : 0; fieldDirty = true; }
  let fr = 0, sm = null, smPal = null;

  function frame(s) { // s: estado do quadro vindo de game.js
    resize(); fr++; const t = s.t;
    arrumaCampo(t, s.flor);
    if (fieldDirty && fr % 2) { gl.bindTexture(gl.TEXTURE_2D, T.field); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, W, W, gl.RGBA, gl.UNSIGNED_BYTE, field); fieldDirty = false; }
    skyStep(s.dt);
    // câmera
    const cy = Math.cos(s.yaw), sy = Math.sin(s.yaw), cp = Math.cos(s.pitch), sp = Math.sin(s.pitch); cam.e = s.eye; cam.f = [sy * cp, sp, -cy * cp]; cam.r = [cy, 0, sy]; cam.u = V.cross(cam.r, cam.f);
    const asp = RW / RH, fov = (asp > 1 ? .98 : 1.15) * (s.zoom || 1); cam.tan = [Math.tan(fov / 2) * asp, Math.tan(fov / 2)]; const vp = cam.vp = M.mul(M.persp(fov, asp, .06, 900), M.view(cam.e, cam.r, cam.u, cam.f)), pl = planos(vp);
    // sombra
    const sl = pal.sun, sr = V.norm(V.cross([0, 1, 0], sl)).map(x => x), su = V.cross(sl, sr); const UL = ultra(), sombraJa = fr < 4 || !sm || fr % (q ? 3 : 4) === 1, sc = [sl[0] * 150, sl[1] * 150, sl[2] * 150]; if (sombraJa) sm = M.mul(M.ortho(88, 1, 330), M.view(sc, sr.map(x => -x), su, sl.map(x => -x)));
    const mill = M.mul(M.mul(M.tr(MILL.x, hgt(MILL.x, MILL.z), MILL.z), M.ry(.55)), M.mul(M.tr(0, 8, 2.95), M.rz(t * .32))), I = M.tr(0, 0, 0);
    gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.depthMask(true); gl.enable(gl.CULL_FACE);
    if (sombraJa) { // o mapa grande só muda com o sol e as pás: um quadro a cada três basta
      gl.bindFramebuffer(gl.FRAMEBUFFER, FB.sh); gl.viewport(0, 0, T.shz, T.shz); gl.clear(gl.DEPTH_BUFFER_BIT); gl.disable(gl.CULL_FACE); use('depth', { uSM: sm, uM: I }); gl.bindVertexArray(B.scene.a); gl.drawArrays(gl.TRIANGLES, 0, B.scene.n); use('depth', { uSM: sm, uM: mill }); gl.bindVertexArray(B.sails.a); gl.drawArrays(gl.TRIANGLES, 0, B.sails.n); if (UL) { use('depth', { uSM: sm, uM: I }); gl.bindVertexArray(B.folhas.a); gl.drawArrays(gl.TRIANGLES, 0, B.folhas.n); } gl.enable(gl.CULL_FACE); }
    if (UL && (!FONE || fr % 2 || fr < 4)) { // sombra de perto, com cada espiga (no celular, um quadro sim, outro não); o centro anda de texel em texel para não tremer
      const H = 21, tx = 2 * H / T.snz, c0 = [s.eye[0] + cam.f[0] * 12, hgt(s.eye[0], s.eye[2]), s.eye[2] + cam.f[2] * 12], a = Math.round(V.dot(c0, sr) / tx) * tx, b = Math.round(V.dot(c0, su) / tx) * tx, z = V.dot(c0, sl), C = [0, 1, 2].map(i => sr[i] * a + su[i] * b + sl[i] * (z + 70)); sn = M.mul(M.ortho(H, 1, 140), M.view(C, sr.map(x => -x), su, sl.map(x => -x)));
      gl.bindFramebuffer(gl.FRAMEBUFFER, FB.sn); gl.viewport(0, 0, T.snz, T.snz); gl.clear(gl.DEPTH_BUFFER_BIT); gl.disable(gl.CULL_FACE); const ps = planos(sn), so = Math.min(12, 1.5 * Math.hypot(sl[0], sl[2]) / Math.max(sl[1], .05)); use('depth', { uSM: sn, uM: I }); partes(B.scene, ps); partes(B.folhas, ps); for (const [g, m] of [[B.sails, mill], ...s.papers.map(m => [B.paper, m]), ...s.objs.map(([k, m]) => [B.obj[k], m || I])]) { use('depth', { uSM: sn, uM: m }); gl.bindVertexArray(g.a); gl.drawArrays(gl.TRIANGLES, 0, g.n); }
      use('trigoZ', { uVP: sn, uEye: cam.e, uT: t, uAim: s.aim, uGrow: s.grow, uFlor: s.flor, uRaj: s.raj, uFar: 0 }); gl.bindBuffer(gl.ARRAY_BUFFER, B.pk); let va = null; // fica o bloco cuja sombra cai no que se vê, mesmo com o trigo fora da tela
      for (let c = 0; c < CN * CN; c++) { const x = (c % CN + .5) * CH * CELL - HALF, z = ((c / CN | 0) + .5) * CH * CELL - HALF, y = hgt(x, z) + .5; if (!visto(ps, x, y, z, 4.5) || !visto(pl, x, y, z, 4.5 + so)) continue; const g = B.wheat[Math.hypot(x - cam.e[0], z - cam.e[2]) < (FONE ? leve ? 5 : 9 : 15) ? 1 : 2]; if (g !== va) { va = g; gl.bindVertexArray(g.a); } bloco(g, c, g === B.wheat[2]); } gl.enable(gl.CULL_FACE); }
    const com = { uVP: vp, uSM: sm, uEye: cam.e, uSun: pal.sun, uSunC: pal.sunC, uAmb: pal.amb, uFog: pal.fog, uT: t, uFogD: pal.fogD, uShadow: T.sh, uSN: sn, uShN: UL ? T.sn : T.sh, uAim: s.aim, uR: cam.r, uU: cam.u, uTree: pal.tree };
    gl.bindFramebuffer(gl.FRAMEBUFFER, FB.ms); gl.viewport(0, 0, RW, RH); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    use('mesh', { ...com, uM: I, uNoSh: 0 }); partes(B.scene, pl); use('mesh', { uM: mill }); gl.bindVertexArray(B.sails.a); gl.drawArrays(gl.TRIANGLES, 0, B.sails.n);
    gl.disable(gl.CULL_FACE); if (UL) { use('mesh', { uM: I }); partes(B.folhas, pl); }
    // trigo: blocos visíveis, do mais perto ao mais longe
    const cs = CH * CELL, L0 = [6, 10, 15, FONE ? leve ? 7 : 11 : 20][q], L1 = [18, 30, 44, FONE ? leve ? 20 : 36 : 62][q], list = [[], [], []];
    for (let j = 0; j < CN; j++) for (let i = 0; i < CN; i++) { const x = (i + .5) * cs - HALF, z = (j + .5) * cs - HALF, y = hgt(x, z) + .5; if (!visto(pl, x, y, z, 4.3)) continue; const d = Math.hypot(x - cam.e[0], z - cam.e[2]), c = j * CN + i, l = d < L0 ? 0 : d < L1 ? 1 : 2; if (l === 2 && !cont[c * 4]) continue; list[l].push([d, c]); }
    use('wheat', { ...com, uW1: pal.w1, uW2: pal.w2, uW3: pal.w3, uSoil: pal.soil, uStem: pal.stem, uGr: pal.g2, uGold: s.gold, uGrow: s.grow, uFlor: s.flor, uRaj: s.raj, uCanto: s.canto, uFar: 0 });
    for (let l = 0; l < 3; l++) { const g = UL && !l ? B.wheatU : B.wheat[l]; if (!list[l].length) continue; if (l === 2) gl.uniform1f(uso.u.uFar[0], 1); list[l].sort((a, b) => a[0] - b[0]); gl.bindVertexArray(g.a); gl.bindBuffer(gl.ARRAY_BUFFER, B.pk); for (const [, c] of list[l]) bloco(g, c, l === 2); }
    if (UL) { // canteiros de 25 × 25 folhas, só os que estão na tela e fora da lavoura; antes do chão, que assim nem é calculado por baixo delas
      use('grass', { ...com, uField: T.field, uNoise: T.n2, uG1: pal.g1, uG2: pal.g2, uF: cam.f, uHalf: HALF, uRaj: s.raj }); gl.bindVertexArray(B.grass); const L = 25, S = .115, tl = L * S, ex = Math.floor(cam.e[0] / S / L), ez = Math.floor(cam.e[2] / S / L), ub = uso.u.uBase[0];
      for (let j = -8; j <= 8; j++) for (let i = -8; i <= 8; i++) { const x = (ex + i + .5) * tl, z = (ez + j + .5) * tl, d = Math.hypot(x - cam.e[0], z - cam.e[2]); if (d > 25.1 || !visto(pl, x, hgt(x, z) + .2, z, 2.8) || lavoura(x, z, tl / 2)) continue; gl.uniform2f(ub, (ex + i) * L, (ez + j) * L); if (d < 11) gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 7, 625); else gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 7, 5, 625); } }
    use('ground', { ...com, uField: T.field, uNoise: T.n2, uSoil: pal.soil, uG1: pal.g1, uG2: pal.g2, uW2: pal.w2, uHalf: HALF }); gl.bindVertexArray(B.ground.a); gl.drawElements(gl.TRIANGLES, B.ground.n, gl.UNSIGNED_SHORT, 0);
    if (s.birds) { gl.bindBuffer(gl.ARRAY_BUFFER, B.birdI); gl.bufferSubData(gl.ARRAY_BUFFER, 0, bd, 0, s.birds * 8); use('bird', { ...com, uFur: [.012, .010, .014] }); gl.bindVertexArray(B.bird.a); gl.drawArraysInstanced(gl.TRIANGLES, 0, B.bird.n, s.birds); }
    if (s.rats) { gl.bindBuffer(gl.ARRAY_BUFFER, B.ratI); gl.bufferSubData(gl.ARRAY_BUFFER, 0, rd, 0, s.rats * 8); use('bird', { ...com, uFur: [.30, .20, .15] }); gl.bindVertexArray(B.rat.a); gl.drawArraysInstanced(gl.TRIANGLES, 0, B.rat.n, s.rats); }
    for (const m of s.papers) { use('mesh', { ...com, uM: m, uNoSh: 0 }); gl.bindVertexArray(B.paper.a); gl.drawArrays(gl.TRIANGLES, 0, B.paper.n); }
    for (const [k, m] of s.objs) { use('mesh', { ...com, uM: m || I, uNoSh: 0 }); gl.bindVertexArray(B.obj[k].a); gl.drawArrays(gl.TRIANGLES, 0, B.obj[k].n); }
    gl.depthFunc(gl.LEQUAL); gl.depthMask(false); use('sky', { uNev: pal.nev || 0, uA: T.sky[vol.cur], uB: T.sky[1 - vol.cur], uMix: vol.strip < STR || vol.busy ? 0 : vol.mix, uNight: pal.night, uEcl: pal.ecl, uF: cam.f, uR: cam.r, uU: cam.u, uSun: pal.sun, uSunC: pal.sunC, uFog: pal.fog, uTan: cam.tan }); gl.bindVertexArray(B.none); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.depthFunc(gl.LESS);
    // translúcidos (alfa pré-multiplicado)
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    for (const w of s.waves) { use('wave', { ...com, uWv: [w.x, w.z, w.r, w.a], uWd: [w.yaw, w.half] }); gl.bindVertexArray(B.wave.a); gl.drawArrays(gl.TRIANGLE_STRIP, 0, B.wave.n); }
    use('mote', { ...com, uMote: pal.mote.map(x => x * .8), uFly: pal.night }); gl.bindVertexArray(B.mote); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, [110, 260, 260, 620][q]);
    if (s.parts) { gl.bindBuffer(gl.ARRAY_BUFFER, B.partI); gl.bufferSubData(gl.ARRAY_BUFFER, 0, pd, 0, s.parts * 9); use('part', com); gl.bindVertexArray(B.part); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, s.parts); }
    if (UL) { // oclusão e raios de sol, antes da foice entrar na frente
      const w = RW >> 1, h = RH >> 1; gl.bindFramebuffer(gl.READ_FRAMEBUFFER, FB.ms); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, FB.dep); gl.blitFramebuffer(0, 0, RW, RH, 0, 0, RW, RH, gl.DEPTH_BUFFER_BIT, gl.NEAREST); gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.viewport(0, 0, w, h); gl.bindVertexArray(B.none);
      gl.bindFramebuffer(gl.FRAMEBUFFER, FB.aux[0]); use('aux', { ...com, uD: T.dep, uF: cam.f, uTan: cam.tan, uFeixe: .0042 }); gl.drawArrays(gl.TRIANGLES, 0, 3);
      for (let i = 0; i < 2; i++) { gl.bindFramebuffer(gl.FRAMEBUFFER, FB.aux[1 - i]); use('blur', { uS: T.aux[i], uD: T.dep, uPx: i ? [0, 1 / h] : [1 / w, 0] }); gl.drawArrays(gl.TRIANGLES, 0, 3); }
      gl.bindFramebuffer(gl.FRAMEBUFFER, FB.ms); gl.viewport(0, 0, RW, RH); gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.ONE, gl.SRC_ALPHA, gl.ZERO, gl.ONE); use('copy', { uS: T.aux[0] }); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.enable(gl.DEPTH_TEST);
    }
    gl.disable(gl.BLEND); gl.depthMask(true);
    if (s.scythe) { gl.clear(gl.DEPTH_BUFFER_BIT); const C = new Float32Array([...cam.r, 0, ...cam.u, 0, ...cam.f.map(x => -x), 0, ...cam.e, 1]); use('mesh', { ...com, uM: M.mul(C, s.scythe), uNoSh: 1, uLam: s.foice.lam, uCabo: s.foice.cabo, uBri: s.foice.bri }); gl.bindVertexArray(B.scythe.a); gl.drawArrays(gl.TRIANGLES, 0, B.scythe.n); }
    // pós
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, FB.ms); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, FB.res); gl.blitFramebuffer(0, 0, RW, RH, 0, 0, RW, RH, gl.COLOR_BUFFER_BIT, gl.NEAREST); gl.invalidateFramebuffer(gl.READ_FRAMEBUFFER, [gl.COLOR_ATTACHMENT0, gl.DEPTH_ATTACHMENT]);
    gl.disable(gl.DEPTH_TEST); gl.bindVertexArray(B.none); let src = T.res, sw = RW, sh = RH;
    for (let i = 0; i < 5; i++) { const [w, h] = T.bs[i]; gl.bindFramebuffer(gl.FRAMEBUFFER, FB.bl[i]); gl.viewport(0, 0, w, h); use('down', { uS: src, uPx: [.5 / sw * 2, .5 / sh * 2], uTh: i ? 0 : .62 + .5 * (1 - pal.night) }); gl.drawArrays(gl.TRIANGLES, 0, 3); src = T.bl[i];[sw, sh] = [w, h]; }
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); for (let i = 4; i > 0; i--) { const [w, h] = T.bs[i - 1], [a, b] = T.bs[i]; gl.bindFramebuffer(gl.FRAMEBUFFER, FB.bl[i - 1]); gl.viewport(0, 0, w, h); use('up', { uS: T.bl[i], uPx: [1 / a, 1 / b], uGain: .85 }); gl.drawArrays(gl.TRIANGLES, 0, 3); } gl.disable(gl.BLEND);
    const e = cam.e, sp4 = project(e[0] + pal.sun[0] * 500, e[1] + pal.sun[1] * 500, e[2] + pal.sun[2] * 500), fz = sp4 ? sstep(1.5, .7, Math.max(Math.abs(sp4[0]), Math.abs(sp4[1]))) : 0;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, RW, RH); use('comp', { uS: T.res, uB: T.bl[0], uSunS: sp4 ? [sp4[0] * .5 + .5, sp4[1] * .5 + .5, fz] : [0, 0, 0], uTint: pal.tint, uT: t, uExp: pal.exp, uDim: s.dim, uAsp: asp, uHour: s.hour }); gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (UL && prova) { prova--; if (gl.getError() || gl.isContextLost()) ruim = true; } // os primeiros quadros do Ultra são conferidos
  }
  function project(x, y, z) { const m = cam.vp, w = m[3] * x + m[7] * y + m[11] * z + m[15]; return w > 0 ? [(m[0] * x + m[4] * y + m[8] * z + m[12]) / w, (m[1] * x + m[5] * y + m[9] * z + m[13]) / w] : null; }
  return {
    init, frame, blocos: { cont, pk, arrumaCampo }, visto, planos, idx, iA, iS, field, chunkAlive, setState, pd, bd, rd, PMAX, cam, skyNow,
    setPal(p) { pal = p; }, get pal() { return pal; }, get size() { return [RW, RH]; },
    get scale() { return scale; }, set scale(v) { scale = v; }, get leve() { return leve; }, set leve(v) { leve = v; }, get q() { return q; }, get ruim() { return ruim; }, quality(n) { // 0 baixo, 1 médio, 2 alto, 3 ultra; devolve o nível que de fato ficou
      if (n === 3 && !pronto) { if (!hdr) n = 2; else try { montaUltra(); pronto = true; } catch (e) { console.warn('Ultra indisponível:', e.message); n = 2; } }
      q = n; samples = [0, 2, 4, FONE ? 2 : 4][n]; const z = Math.min([1024, 2048, 2048, FONE ? 2048 : 4096][n], gl.getParameter(gl.MAX_TEXTURE_SIZE)); if (T.shz !== z) sombra('sh', z); if (n === 3) { if (!T.sn) sombra('sn', FONE ? 2048 : 4096); for (let i = 0; i < 9 && gl.getError(); i++); prova = 3; ruim = false; } else if (T.sn) { gl.deleteTexture(T.sn); gl.deleteFramebuffer(FB.sn); T.sn = FB.sn = null; }
      return n; }, get ceuMudou() { return T.sz[vol.cur][0] !== ceuT()[0]; },
    markAll() { for (let i = 0; i < CN * CN; i++) dirty.add(i); fieldDirty = true; }, read() { const p = new Uint8Array(4); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, p); return gl.getError(); }
  };
})();

'use strict';
const $ = i => document.getElementById(i), SAVE = 'almas-do-trigal-2';
const CHAVE = 'q7Zt-trigo-em-paz-19vK'; // testes/monta.js põe a chave na versão publicada. Vazia (testes e versão do PC): nada é selado nem recusado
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
const PESOS = [[1, 1], [2.2, 1.17], [3.6, 1.18], [6, 1.19]], peso = () => PESOS[Math.min(G.ciclo, 3)];
const L = id => G.lv[id] || 0, Z = id => G.raiz[id] || 0,
  val = id => NO[id].f(L(id)) + (id === 'feixe' ? Z('toque') * 2 : id === 'ouro' ? Z('brilho') * .003 : 0) * 1 || 0,
  cost = n => Math.round(n.c * (n.pai || n.max === 1 ? 1.6 : 1.25) * (n.g * 1.24 * (n.max > 1 ? peso()[1] : 1)) ** L(n.id) * peso()[0] * (1 - .06 * Z('barato')) * CARO ** G.ciclo), mult = () => (1 + .5 * Z('dobro')) * 2 ** G.ciclo;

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
function herdar() { G.lv = {}; G.pago = null; G.campo = {}; G.souls = Z('bolsa') ? Math.round(60 * 3.2 ** (Z('bolsa') - 1)) * CARO ** G.ciclo : 0; shown = G.souls; if (Z('mofo')) G.lv.esporo = 1; if (Z('viva')) G.lv.viva = 1; }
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
function plausivel(o) { // o que está salvo cabe no que dá para ter jogado? Limites bem folgados: só números impossíveis ficam de fora
  const campos = o.ciclo * CAPS.length + o.season, dobra = 2 ** o.ciclo, bolsa = 3e4 * dobra, nivel = (t, n) => Object.hasOwn(t, n.id) ? t[n.id] : 0;
  if (o.cut < campos * 5000 || o.cut > (campos + 1) * 2.2 * TOTAL || o.time < campos * 20) return false;
  if (o.total > (o.cut + 40 * (o.time + 600) + 6000 * (campos + 1)) * 900 * dobra || o.souls > o.total + bolsa) return false;
  let gasto = 0, sementes = o.sem; for (const n of NOS) if (n.id !== 'esporo' && n.id !== 'viva') for (let l = 0; l < nivel(o.lv, n); l++) gasto += n.c * n.g ** l * .5;
  for (const r of RAIZES) for (let l = 0; l < nivel(o.raiz, r); l++) sementes += r.c + r.i * l;
  return gasto <= o.total + bolsa && sementes <= (campos + 1) * 60 + 60 && new Set(o.papeis).size === o.papeis.length;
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

})();
