import { useState } from 'react'
import { ArrowRight, Layers } from 'lucide-react'
import { DeckTile } from '../components/DeckTile'
import { decks } from '../data/collections'
import { learnedCount } from '../state/practice'
import { useSession } from '../state/session'

export function Collections() {
  const {data} = useSession()
  const [filter, setFilter] = useState(0)
  const visible = decks.filter(d => {
    const count = learnedCount(d, data.learned)
    return filter === 0 || (filter === 1 ? (count > 0 || data.study[d.id]) && count < d.cards.length : count === d.cards.length)
  })
  return <section className="page">
    <div className="page-heading">
      <h1>Memorização</h1>
      <p>Escolha uma coleção para praticar com cartões ou completar palavras.</p>
    </div>
    <div className="switch" role="group" aria-label="Filtrar coleções">
      {['Todas', 'Em estudo', 'Concluídas'].map((label, i) =>
        <button key={label} aria-pressed={i === filter} onClick={() => setFilter(i)}>{label}</button>)}
    </div>
    {visible.length ? <div className="decks">{visible.map(d => <DeckTile key={d.id} deck={d}/>)}</div> :
      <div className="empty">
        <Layers size={32}/><h2>{filter === 1 ? 'Nenhuma coleção em estudo' : 'Nenhuma coleção concluída'}</h2>
        <p>{filter === 1 ? 'Escolha uma coleção para começar.' : 'Memorize todos os cartões de uma coleção para concluí-la.'}</p>
        <button className="inline-link" onClick={() => setFilter(0)}>Ver todas as coleções <ArrowRight size={17}/></button>
      </div>}
  </section>
}
