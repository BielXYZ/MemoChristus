import { decks, verses, type Deck } from '../data/collections.ts'
import { questions } from '../data/questions.ts'

export interface Round {
  topic: number
  items: { id: number; order: number[] }[]
  answers: number[]
  index: number
}
export type Result = { day: number; topic: number; correct: number; total: number }
export type Study = { queue: number[]; index: number; missed: number[] }
export type Data = {
  start: number
  avatar: number
  name: string
  saved: string[]
  days: number[]
  scores: Result[]
  round?: Round
  learned: string[]
  modes: Record<string, 'cards' | 'blanks'>
  study: Record<string, Study>
}

export const today = (date = new Date()) =>
  Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000
export const newData = (): Data => ({
  start: today(), avatar: 0, name: '', saved: [], days: [], scores: [], learned: [], study: {}, modes: {},
})
export function verseOfDay(day: number, start: number) {
  const offset = (day - start) % verses.length
  return verses[(offset + verses.length) % verses.length]
}
export function streak(days: number[], day: number) {
  const activity = new Set(days)
  let end = activity.has(day) ? day : day - 1
  let count = 0
  while (activity.has(end--)) count++
  return count
}
function practiced(data: Data, day: number) {
  return data.days.includes(day) ? data.days : [...data.days, day]
}
function shuffle<T>(input: T[]) {
  const copy = input.slice()
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function createRound(topic: number, size: number, ids?: number[]): Round {
  const pool = ids ?? questions.map((_, i) => i).filter(i => !topic || questions[i].topic === topic)
  const items = shuffle(pool).slice(0, size).map(id => ({id, order: shuffle([0,1,2,3])}))
  return {topic, items, answers: [], index: 0}
}
export const correctCount = (round: Round) => round.answers.filter(answer => answer === 0).length
export function answerRound(data: Data, answer: number, day: number): Data {
  const old = data.round
  if (!old || old.index !== old.answers.length || old.index >= old.items.length) return data
  const round = {...old, answers: [...old.answers, answer]}
  const result = {day, topic: round.topic, correct: correctCount(round), total: round.items.length}
  const scores = round.answers.length === result.total ? [result, ...data.scores] : data.scores
  return {...data, round, scores, days: practiced(data, day)}
}

export const newStudy = (queue: number[]): Study => ({queue, index: 0, missed: []})
export const cardId = (id: string, i: number) => id + '/' + i

export function learnedCount(deck: Deck, learned: string[]) {
  return deck.cards.filter((_, i) => learned.includes(cardId(deck.id, i))).length
}

export function gradeCard(data: Data, id: string, current: Study, learned: boolean, day: number) {
  const i = current.queue[current.index]
  if (i == null) return data
  const key = cardId(id, i)
  const cards = new Set(data.learned)
  if (learned) cards.add(key)
  else cards.delete(key)
  const next = {...current, index: current.index + 1, missed: learned ? current.missed : [...current.missed, i]}
  return {...data, learned: [...cards], days: practiced(data, day), study: {...data.study, [id]: next}}
}
export const allCards = decks.flatMap(d => d.cards.map((card, i) => ({card, key:cardId(d.id, i), deck:d})))
export const normalize = (str: string) => str.trim().toLowerCase().normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '').replace(/[.,;!?]/g, '').replace(/\s+/g, ' ')
