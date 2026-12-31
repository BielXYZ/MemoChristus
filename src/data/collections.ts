// Os asteriscos delimitam a resposta no modo de completar palavras.
export type Passage = { ref: string; chapter: string }
export type Card = Passage & {
  cue: string
  hint: string
  answer: string
  kind: 'Trecho da ARA' | 'Resumo' | 'Palavra-chave' | 'Versículo da ARA'
}
export type Deck = { id: string; title: string; passage: string; cards: Card[] }

export const scriptureUrl = (chapter: string) => 'https://www.sbb.org.br/biblia/ARA/' + chapter
export const plain = (card: Card) => card.answer.replaceAll('*', '')
export const word = (card: Card) => card.answer.split('*')[1]
export const quoted = (card: Card) => card.kind.endsWith('da ARA')

function verse(ref: string, chapter: string, hint: string, answer: string): Card {
  return {ref, chapter, cue: 'Você se lembra de ' + ref + '?', hint, answer, kind: 'Versículo da ARA'}
}

export const verses = [
  verse('Salmos 23:1', 'PSA.23', 'O cuidado do pastor', 'O Senhor é o meu *pastor*; nada me faltará.'),
  verse('Salmos 119:105', 'PSA.119', 'Uma luz no caminho', '*Lâmpada* para os meus pés é a tua palavra e, luz para os meus caminhos.'),
  verse('1 João 4:19', '1JN.4', 'De onde vem o amor', 'Nós *amamos* porque ele nos amou primeiro.'),
  verse('Provérbios 3:5', 'PRO.3', 'Confiança plena', 'Confia no Senhor de todo o teu *coração* e não te estribes no teu próprio entendimento.'),
  verse('Mateus 11:28', 'MAT.11', 'Um convite ao descanso', 'Vinde a mim, todos os que estais *cansados* e sobrecarregados, e eu vos aliviarei.'),
  verse('1 Coríntios 16:14', '1CO.16', 'O que deve motivar nossas ações', 'Todos os vossos atos sejam feitos com *amor*.'),
  verse('Isaías 40:29', 'ISA.40', 'Força na fraqueza', 'Faz forte ao cansado e multiplica as *forças* ao que não tem nenhum vigor.'),
  verse('João 14:6', 'JHN.14', 'A resposta de Jesus a Tomé', 'Respondeu-lhe Jesus: Eu sou o *caminho*, e a verdade, e a vida; ninguém vem ao Pai senão por mim.'),
  verse('Filipenses 4:13', 'PHP.4', 'Força em toda situação', 'tudo posso naquele que me *fortalece*.'),
  verse('Romanos 12:12', 'ROM.12', 'Alegria, paciência e oração', 'regozijai-vos na *esperança*, sede pacientes na tribulação, na oração, perseverantes;'),
  verse('2 Coríntios 5:7', '2CO.5', 'O que orienta nossos passos', 'visto que andamos por *fé* e não pelo que vemos.'),
]

function family(book: string, chapter: string) {
  return (v: string, cue: string, hint: string, answer: string, kind: Card['kind'] = 'Resumo'): Card =>
    ({chapter, ref: book + ':' + v, cue, hint, answer, kind})
}
const ex = family('Êxodo 20', 'EXO.20')
const ps = family('Salmos 23', 'PSA.23')
const prayer = family('Mateus 6', 'MAT.6')
const mt = family('Mateus 5', 'MAT.5')
const spirit = family('Gálatas 5', 'GAL.5')
const ara = 'Trecho da ARA'

export const decks: Deck[] = [
  {
    id: 'mandamentos', title: 'Os 10 Mandamentos', passage: 'Êxodo 20:1–17',
    cards: [
      ex('3', 'Qual é o 1º mandamento?', 'A quem devemos adorar?', 'Não terás outros *deuses* diante de mim.', ara),
      ex('4–6', 'Qual é o 2º mandamento?', 'Pense nos ídolos feitos por mãos humanas.', 'Não faça *imagens* para adorar nem preste culto a elas.'),
      ex('7', 'Qual é o 3º mandamento?', 'Como nos referimos ao Senhor?', 'Não use o *nome* de Deus em vão.'),
      ex('8–11', 'Qual é o 4º mandamento?', 'Pense no sétimo dia da criação.', 'Lembra-te do dia de *sábado*, para o santificar.', ara),
      ex('12', 'Qual é o 5º mandamento?', 'É um dever na família.', 'Honre seu *pai* e sua mãe.'),
      ex('13', 'Qual é o 6º mandamento?', 'A vida deve ser protegida.', 'Não *matarás*.', ara),
      ex('14', 'Qual é o 7º mandamento?', 'Lembre-se da fidelidade no casamento.', 'Não *adulterarás*.', ara),
      ex('15', 'Qual é o 8º mandamento?', 'Respeite o que pertence aos outros.', 'Não *furtarás*.', ara),
      ex('16', 'Qual é o 9º mandamento?', 'O que se deve dizer ao depor?', 'Não dê um *testemunho* falso contra outra pessoa.'),
      ex('17', 'Qual é o 10º mandamento?', 'O mandamento fala dos desejos do coração.', 'Não *cobice* a casa, a esposa ou os bens de outra pessoa.'),
    ]
  },
  {
    id: 'salmo', title: 'Salmo 23', passage: 'Salmos 23:1–6',
    cards: [
      {...verses[0], cue: 'Como Davi começa o Salmo 23?'},
      ps('2', 'Onde o pastor conduz suas ovelhas?', 'Imagine uma paisagem de descanso.', 'Ele as faz repousar em *pastos* verdes e as conduz a águas tranquilas.'),
      ps('3', 'O que o pastor restaura e por onde guia?', 'Lembre-se do que é justo.', 'Ele renova minha *alma* e me conduz por caminhos de justiça, por causa do seu nome.'),
      ps('4', 'Por que o salmista não teme o mal no vale?', 'Ele não está só.', 'Deus está comigo. Seu bordão e seu *cajado* me dão consolo.'),
      ps('5', 'Quais três imagens mostram a generosidade de Deus?', 'Pense em um anfitrião.', 'Uma mesa posta diante dos inimigos, óleo sobre a cabeça e um *cálice* que transborda.'),
      ps('6', 'O que acompanhará o salmista e onde ele viverá?', 'Dois presentes para todos os dias.', 'A *bondade* e a misericórdia vão me acompanhar. Viverei para sempre na casa de Deus.'),
    ]
  },
  {
    id: 'oracao', title: 'O Pai Nosso', passage: 'Mateus 6:9–13',
    cards: [
      prayer('9', 'Como começa a oração que Jesus ensinou?', 'Comece chamando por aquele que ouve.', 'Pai nosso, que estás nos *céus*, santificado seja o teu nome;', ara),
      prayer('10', 'O que desejamos que venha?', 'Pense em Deus como rei.', 'venha o teu *reino*;', ara),
      prayer('10', 'O que deve acontecer tanto na terra quanto no céu?', 'Um pedido de obediência.', 'Pedimos que a *vontade* de Deus se cumpra aqui como no céu.'),
      prayer('11', 'O que pedimos para hoje?', 'Pense no alimento diário.', 'o *pão* nosso de cada dia dá-nos hoje;', ara),
      prayer('12', 'O que pedimos a respeito das nossas dívidas?', 'A oração inclui nossa atitude com os outros.', 'Pedimos *perdão* a Deus, assim como perdoamos a quem nos deve.'),
      prayer('13', 'De quais perigos pedimos proteção?', 'Lembre-se das provações.', 'Pedimos que Deus nos guarde da *tentação* e nos livre do mal.'),
      prayer('13', 'O que a conclusão da oração atribui a Deus?', 'Três palavras de louvor.', 'O reino, o poder e a *glória* pertencem a Deus para sempre.'),
    ]
  },
  {
    id: 'fruto', title: 'O fruto do Espírito', passage: 'Gálatas 5:22–23',
    cards: [
      ['Amor', 'Buscar o bem do outro.'],
      ['Alegria', 'O júbilo que vai além das circunstâncias.'],
      ['Paz', 'Serenidade em vez de conflito.'],
      ['Longanimidade', 'Paciência mesmo em situações difíceis.'],
      ['Benignidade', 'Um trato gentil e acolhedor.'],
      ['Bondade', 'Disposição para fazer o bem.'],
      ['Fidelidade', 'Lealdade a um compromisso.'],
      ['Mansidão', 'Responder com brandura.'],
      ['Domínio próprio', 'Saber controlar os impulsos.'],
    ].map(([name, hint], i) => spirit(i < 7 ? '22' : '23', 'Qual é a ' + (i+1) + 'ª qualidade do fruto do Espírito?', hint, '*' + name + '*', 'Palavra-chave'))
  },
  {
    id: 'bem-aventurancas', title: 'As bem-aventuranças', passage: 'Mateus 5:3–10',
    cards: [
      mt('3', 'A quem Jesus promete o reino dos céus no início do sermão?', 'Pense em quem reconhece sua dependência de Deus.', 'Aos *humildes* de espírito.'),
      mt('4', 'Que promessa recebem os que choram?', 'O Senhor acolhe quem sofre.', 'Bem-aventurados os que choram, porque serão *consolados*.', ara),
      mt('5', 'O que os mansos receberão?', 'Pense em uma herança.', 'Bem-aventurados os mansos, porque herdarão a *terra*.', ara),
      mt('6', 'Quem terá a sua fome e sede satisfeitas?', 'O desejo de ver o que é certo.', 'Quem sente fome e sede de *justiça*.'),
      mt('7', 'O que os misericordiosos receberão?', 'O que eles oferecem aos outros.', 'Eles também receberão *misericórdia*.'),
      mt('8', 'Qual é a promessa para quem tem o coração puro?', 'Pense em um encontro.', 'Eles verão a *Deus*.'),
      mt('9', 'Como serão chamados os que promovem a paz?', 'Imagine uma família.', 'Serão chamados de *filhos* de Deus.'),
      mt('10', 'O que pertence aos perseguidos por fazer o que é justo?', 'A primeira promessa se repete.', 'A eles pertence o *reino* dos céus.'),
    ]
  },
  {id: 'versiculos', title: 'Versículos essenciais', passage: 'Antigo e Novo Testamento', cards: verses}
]
