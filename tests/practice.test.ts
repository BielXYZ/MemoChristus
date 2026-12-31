import test from 'node:test'
import assert from 'node:assert/strict'
import { decks, plain, verses, word } from '../src/data/collections.ts'
import { questions, topics } from '../src/data/questions.ts'
import {
  allCards, answerRound, createRound, gradeCard, learnedCount, newData, newStudy,
  normalize, streak, today, verseOfDay, type Data
} from '../src/state/practice.ts'

test('todas as coleções têm referências e exatamente uma lacuna por cartão', () => {
  assert.equal(decks[0].cards.length, 10)
  assert.equal(new Set(allCards.map(c => c.key)).size, allCards.length)
  for (const {card} of allCards) {
    assert.match(card.chapter, /^[A-Z0-9]{3}\.\d+$/)
    assert.match(card.answer, /^[^*]*\*[^*]+\*[^*]*$/)
    assert.ok(plain(card).includes(word(card)))
  }
})
test('todas as perguntas têm 4 alternativas distintas e uma referência', () => {
  for (const q of questions) {
    assert.ok(q.explanation && q.ref && q.chapter)
    assert.equal(q.options.length, 4)
    assert.equal(new Set(q.options).size, 4)
  }
})
test('sorteia apenas o tema selecionado sem repetir perguntas', () => {
  for (let topic = 0; topic < topics.length; topic++) {
    const {items} = createRound(topic, 10)
    assert.equal(new Set(items.map(i => i.id)).size, 10)
    for (const item of items) {
      assert.deepEqual([...item.order].sort(), [0,1,2,3])
      if (topic) assert.equal(questions[item.id].topic, topic)
    }
  }
})
test('a última resposta registra o resultado uma vez e repetir erros usa só os itens errados', () => {
  let data: Data = {...newData(), round:createRound(1,5)}
  for (const answer of [0,1,0,2,0]) {
    data = answerRound(data,answer,123)
    assert.equal(answerRound(data,3,123),data)
    data.round!.index++
  }
  assert.deepEqual(data.scores, [{day:123,topic:1,total:5,correct:3}])
  assert.deepEqual(data.days, [123])
  const ids = [data.round!.items[1].id,data.round!.items[3].id]
  assert.deepEqual(createRound(1,2,ids).items.map(i => i.id).sort(), ids.sort())
})
test('um cartão revisto várias vezes é contado uma só vez e pode voltar para revisão', () => {
  const salmo = decks.find(deck => deck.id === 'salmo')!
  let data = gradeCard(newData(),'salmo',newStudy([0,1]),true,1)
  data = gradeCard(data,'salmo',newStudy([0,1]),true,2)
  assert.deepEqual(data.learned,['salmo/0'])
  assert.equal(learnedCount(salmo, data.learned), 1)
  assert.equal(learnedCount(decks[0], data.learned), 0)
  data = gradeCard(data,'salmo',newStudy([0,1]),false,3)
  assert.deepEqual(data.learned,[])
  assert.equal(learnedCount(salmo, data.learned), 0)
  assert.deepEqual(data.study.salmo.missed,[0])
  assert.deepEqual(data.days,[1,2,3])
})
test('a sequência usa dias locais e dá ao leitor até o fim do dia de hoje', () => {
  assert.equal(today(new Date(2026,0,1,1))-today(new Date(2025,11,31,23)), 1)
  assert.equal(streak([1,2,3,5,6],6),2)
  assert.equal(streak([1,2,3,5,6],7),2)
  assert.equal(streak([1,2,3,5,6],8),0)
  assert.equal(streak([],8),0)
  assert.equal(verseOfDay(10,10),verses[0])
  assert.equal(verseOfDay(11,10),verses[1])
  assert.equal(verseOfDay(10+verses.length,10),verses[0])
})
test('a digitação aceita espaços extras, caixa, pontuação e ausência de acentos', () => {
  assert.equal(normalize('  DOMINIO  Proprio! '),normalize('Domínio próprio'))
  assert.notEqual(normalize('falar'),normalize('furtar'))
})
