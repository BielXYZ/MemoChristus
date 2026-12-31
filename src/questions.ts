import type { Passage } from './collections.ts'

export const topics = ['Toda a Bíblia', 'Os 10 Mandamentos', 'Histórias do Antigo Testamento', 'A vida de Jesus', 'Atos e Cartas']
export type Question = Passage & {
  topic: number
  title: string
  options: string[]
  explanation: string
}

// A primeira opção é a resposta. O aplicativo sorteia a ordem ao iniciar a rodada.
function group(topic: number) {
  return (chapter: string, ref: string, title: string, choices: string, explanation: string): Question =>
    ({topic, chapter, ref, title, options: choices.split('|'), explanation})
}
const law = group(1)
const old = group(2)
const gospel = group(3)
const church = group(4)

export const questions: Question[] = [
  law('EXO.20', 'Êxodo 20:1–2', 'Que acontecimento Deus recorda antes de apresentar os mandamentos?', 'A libertação do Egito|A queda de Jericó|O dilúvio|A construção do templo', 'Deus se apresenta a Israel como aquele que o libertou da escravidão no Egito.'),
  law('EXO.20', 'Êxodo 20:3', 'Qual é a primeira proibição depois da apresentação de Deus?', 'Ter outros deuses|Furtar|Matar|Cobiçar os bens alheios', 'A primeira ordem diz respeito à fidelidade exclusiva ao Senhor.'),
  law('EXO.20', 'Êxodo 20:4–6', 'O que o texto proíbe fazer com as imagens de escultura?', 'Prestar culto a elas|Transportá-las|Emprestá-las|Vender a matéria-prima', 'O texto liga a proibição das imagens à adoração e ao culto.'),
  law('EXO.20', 'Êxodo 20:7', 'O que não se deve usar em vão?', 'O nome do Senhor|O cajado de Moisés|O altar|O óleo da unção', 'Esse mandamento exige respeito ao nome de Deus.'),
  law('EXO.20', 'Êxodo 20:8–10', 'Qual dia da semana é destacado como santo em Êxodo 20?', 'O sétimo|O primeiro|O terceiro|O sexto', 'O sábado é identificado como o sétimo dia, separado para o Senhor.'),
  law('EXO.20', 'Êxodo 20:10–11', 'Qual exemplo fundamenta o descanso no sábado em Êxodo?', 'O descanso de Deus após a criação|O sono de Jacó|A viagem de Abraão|A dedicação do templo', 'O mandamento remete aos seis dias da criação e ao descanso do Criador no sétimo.'),
  law('EXO.20', 'Êxodo 20:12', 'Que atitude vem acompanhada de uma promessa de vida longa na terra?', 'Honrar pai e mãe|Oferecer sacrifícios|Dar esmolas|Fazer uma peregrinação', 'Ao falar sobre a honra aos pais, Deus menciona a duração da vida na terra que daria ao povo.'),
  law('EXO.20', 'Êxodo 20:13–15', 'Que proibição aparece entre a de matar e a de furtar?', 'Cometer adultério|Cobiçar|Dar falso testemunho|Adorar imagens', 'O versículo 14 trata da fidelidade conjugal.'),
  law('EXO.20', 'Êxodo 20:16', 'Qual atitude é condenada logo depois do furto?', 'Testemunhar falsamente contra alguém|Trabalhar no sábado|Cobiçar uma casa|Desonrar os pais', 'O preceito protege o próximo de uma acusação baseada em mentira.'),
  law('EXO.20', 'Êxodo 20:17', 'Qual desejo é confrontado no último mandamento?', 'A cobiça|A fome|A vontade de aprender|A saudade', 'A lista inclui a casa e outros bens do próximo, mostrando que o desejo também importa.'),
  law('EXO.20', 'Êxodo 20:18–19', 'Depois de ouvir os mandamentos, quem o povo pediu que lhe falasse?', 'Moisés|Josué|Arão|Calebe', 'Assustado com o que viu e ouviu, o povo pediu a mediação de Moisés.'),
  law('DEU.5', 'Deuteronômio 5:1–21', 'Em qual outro livro Moisés apresenta os Dez Mandamentos a Israel?', 'Deuteronômio|Rute|Josué|Ester', 'Ao reunir o povo, Moisés relembra a aliança feita no Horebe.'),

  old('GEN.8', 'Gênesis 8:10–11', 'Qual ave voltou a Noé com uma folha de oliveira?', 'Pomba|Águia|Corvo|Andorinha', 'A folha nova no bico da pomba indicou a Noé que o nível das águas havia baixado.'),
  old('GEN.12', 'Gênesis 12:4–5', 'Para qual terra Abrão partiu com Sarai e Ló ao sair de Harã?', 'Canaã|Moabe|Edom|Assíria', 'Abrão seguiu a ordem de Deus e levou a família até Canaã.'),
  old('GEN.37', 'Gênesis 37:3–4', 'Qual filho de Jacó ganhou uma túnica especial de seu pai?', 'José|Rúben|Levi|Judá', 'Israel, outro nome de Jacó, demonstrou sua preferência por José com esse presente.'),
  old('EXO.3', 'Êxodo 3:2–4', 'De onde Deus chamou Moisés pelo nome no Horebe?', 'De uma sarça em chamas|De uma caverna|De uma coluna de nuvem|Do meio do rio', 'Moisés se aproximou para observar por que o fogo não consumia a sarça.'),
  old('JOS.6', 'Josué 6:15–20', 'Que cidade teve suas muralhas derrubadas após o toque das trombetas e o grito do povo?', 'Jericó|Belém|Nínive|Babilônia', 'Os israelitas rodearam Jericó sete vezes no último dia antes da queda das muralhas.'),
  old('RUT.1', 'Rute 1:14–18', 'Quem decidiu acompanhar Noemi e adotar seu povo e seu Deus?', 'Rute|Orfa|Ester|Raquel', 'Rute se recusou a deixar a sogra voltar sozinha.'),
  old('1SA.17', '1 Samuel 17:48–50', 'O que Davi usou para lançar a pedra que atingiu Golias?', 'Uma funda|Um arco|Uma lança|Uma espada', 'Davi tirou uma pedra do alforje e a lançou com a funda contra o filisteu.'),
  old('1KI.3', '1 Reis 3:7–12', 'O que Salomão pediu a Deus no sonho em Gibeão?', 'Discernimento para governar|Um exército maior|Uma vida longa|Riquezas', 'O rei desejava distinguir o bem do mal ao julgar seu povo.'),
  old('DAN.6', 'Daniel 6:19–22', 'Quem fechou a boca dos leões, segundo o relato de Daniel?', 'Um anjo enviado por Deus|O rei Dario|Um guarda|O próprio Daniel', 'Daniel explicou ao rei que Deus havia enviado seu anjo para protegê-lo.'),
  old('JON.1', 'Jonas 1:1–3', 'Para onde Jonas tentou viajar em vez de ir a Nínive?', 'Társis|Damasco|Samaria|Jerusalém', 'Jonas embarcou em Jope num navio cujo destino era Társis.'),
  old('PSA.23', 'Salmos 23:4', 'Que dois objetos do pastor trazem consolo no Salmo 23?', 'Bordão e cajado|Harpa e lira|Pão e vinho|Escudo e espada', 'A presença do pastor e seus instrumentos de proteção afastam o medo no vale.'),
  old('GEN.9', 'Gênesis 9:12–17', 'Que sinal da aliança com Noé Deus colocou nas nuvens?', 'Um arco|Uma estrela|Uma chama|Uma trombeta', 'O arco lembra a promessa feita a Noé e aos seres vivos depois do dilúvio.'),

  gospel('MAT.2', 'Mateus 2:1', 'Em qual cidade da Judeia nasceu Jesus?', 'Belém|Nazaré|Cafarnaum|Jericó', 'Mateus situa o nascimento em Belém da Judeia, no tempo de Herodes.'),
  gospel('MAT.3', 'Mateus 3:13–17', 'Quem batizou Jesus no rio Jordão?', 'João Batista|Pedro|André|Tiago', 'Jesus saiu da Galileia e procurou João junto ao Jordão para ser batizado.'),
  gospel('JHN.2', 'João 2:1–11', 'O que Jesus transformou em vinho numa festa em Caná?', 'Água|Azeite|Leite|Mel', 'Os serventes encheram de água seis recipientes de pedra. João apresenta esse episódio como o primeiro sinal de Jesus.'),
  gospel('MAT.5', 'Mateus 5:9', 'Quem será chamado de filho de Deus nas bem-aventuranças?', 'Quem promove a paz|Quem acumula bens|Quem ocupa o primeiro lugar|Quem fala mais alto', 'Nessa bem-aventurança, Jesus destaca os pacificadores.'),
  gospel('MAT.6', 'Mateus 6:11', 'Qual alimento aparece na oração do Pai Nosso?', 'Pão|Peixe|Uva|Mel', 'Jesus ensina seus discípulos a pedir o sustento de cada dia.'),
  gospel('LUK.10', 'Lucas 10:30–35', 'Na parábola de Jesus, quem cuidou do homem ferido no caminho para Jericó?', 'Um samaritano|Um sacerdote|Um levita|Um soldado', 'O samaritano se compadeceu, tratou os ferimentos do homem e cuidou de sua hospedagem.'),
  gospel('MAT.14', 'Mateus 14:17–21', 'Quantos pães e peixes os discípulos tinham antes de Jesus alimentar cinco mil homens?', 'Cinco pães e dois peixes|Dois pães e cinco peixes|Sete pães e três peixes|Doze pães e um peixe', 'Jesus abençoou o alimento e o entregou aos discípulos para que o distribuíssem.'),
  gospel('JHN.11', 'João 11:38–44', 'Quem saiu do túmulo quando Jesus o chamou pelo nome em Betânia?', 'Lázaro|Jairo|Zaqueu|Bartimeu', 'Depois que removeram a pedra, Jesus chamou Lázaro e ele saiu ainda envolto em faixas.'),
  gospel('LUK.19', 'Lucas 19:1–6', 'Por que Zaqueu subiu numa árvore em Jericó?', 'Para ver Jesus|Para colher frutos|Para vigiar a cidade|Para se esconder dos cobradores', 'Sua baixa estatura e a multidão dificultavam a visão de Zaqueu.'),
  gospel('JHN.13', 'João 13:4–15', 'Que gesto de serviço Jesus fez durante a ceia?', 'Lavou os pés dos discípulos|Consertou as redes|Preparou uma fogueira|Buscou água no poço', 'Jesus explicou que seu gesto servia de exemplo para os discípulos seguirem entre si.'),
  gospel('JHN.20', 'João 20:14–18', 'Quem reconheceu Jesus ressuscitado ao ouvi-lo chamá-la pelo nome no jardim?', 'Maria Madalena|Marta|Isabel|Ana', 'Maria inicialmente o confundiu com o jardineiro e depois anunciou aos discípulos que vira o Senhor.'),
  gospel('MAT.28', 'Mateus 28:18–20', 'De quais povos Jesus mandou fazer discípulos?', 'De todas as nações|Apenas dos galileus|Apenas dos romanos|Apenas dos judeus', 'A missão inclui batizar e ensinar pessoas de todos os povos a seguir as ordens de Jesus.'),

  church('ACT.2', 'Atos 2:1–4', 'Em que ocasião os discípulos começaram a falar em outras línguas?', 'Pentecostes|Festa dos Tabernáculos|Purim|Festa da Dedicação', 'Naquele dia os discípulos estavam reunidos e foram cheios do Espírito Santo.'),
  church('ACT.3', 'Atos 3:1–8', 'Que dupla encontrou um homem que não andava à porta do templo chamada Formosa?', 'Pedro e João|Paulo e Silas|Tiago e André|Filipe e Estêvão', 'Os dois iam orar quando Pedro, em nome de Jesus, mandou o homem andar.'),
  church('ACT.8', 'Atos 8:26–35', 'Que profeta o oficial etíope lia quando Filipe se aproximou?', 'Isaías|Jeremias|Daniel|Ezequiel', 'Filipe começou sua explicação sobre Jesus a partir do trecho de Isaías que o viajante lia.'),
  church('ACT.9', 'Atos 9:1–6', 'Perto de qual cidade Saulo foi cercado por uma luz do céu?', 'Damasco|Roma|Corinto|Atenas', 'Saulo seguia para Damasco quando ouviu a voz de Jesus.'),
  church('ACT.16', 'Atos 16:25–26', 'O que Paulo e Silas faziam na prisão por volta da meia-noite?', 'Oravam e cantavam|Escreviam cartas|Preparavam uma fuga|Dormiam', 'Os demais presos os escutavam quando um terremoto abriu as portas da prisão.'),
  church('1CO.13', '1 Coríntios 13:13', 'Entre fé, esperança e amor, qual Paulo considera o maior?', 'O amor|A fé|A esperança|Nenhum dos três', 'O capítulo termina destacando a primazia do amor.'),
  church('GAL.5', 'Gálatas 5:22–23', 'Qual destas qualidades encerra a lista do fruto do Espírito?', 'Domínio próprio|Paz|Alegria|Fidelidade', 'A última qualidade aparece logo após a mansidão e envolve governar os próprios impulsos.'),
  church('EPH.6', 'Efésios 6:16', 'Na imagem da armadura de Deus, o que representa a fé?', 'O escudo|O capacete|A espada|A couraça', 'A fé aparece como uma defesa contra os ataques do maligno.'),
  church('PHP.4', 'Filipenses 4:11–13', 'De que aprendizado Paulo fala antes de dizer que é fortalecido?', 'Viver contente em situações diferentes|Falar vários idiomas|Viajar pelo mar|Trabalhar na agricultura', 'Paulo conheceu tanto a abundância quanto a necessidade e aprendeu a lidar com ambas.'),
  church('ROM.12', 'Romanos 12:15', 'Como tratar quem está alegre e quem está chorando, segundo Paulo?', 'Partilhar da alegria e do choro|Evitar a companhia de ambos|Corrigir suas emoções|Pedir que se calem', 'Paulo orienta a comunidade a participar dos momentos de alegria e de dor uns dos outros.'),
  church('JAS.1', 'Tiago 1:22–25', 'O que Tiago recomenda fazer além de ouvir a palavra?', 'Colocá-la em prática|Copiá-la em pedra|Discutir quem a recita melhor|Guardá-la em segredo', 'Tiago compara o ouvinte que logo esquece a mensagem a alguém que se vê no espelho e depois esquece sua aparência.'),
  church('1JN.4', '1 João 4:19', 'O que torna possível o nosso amor, segundo a primeira carta de João?', 'Deus nos amou primeiro|Nossa própria sabedoria|A ausência de conflitos|O reconhecimento dos outros', 'João apresenta o amor de Deus como a origem da nossa resposta de amor.'),
]
