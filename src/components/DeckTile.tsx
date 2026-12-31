import { Check, ChevronRight, Layers } from 'lucide-react'
import type { Deck } from '../data/collections'
import { learnedCount } from '../state/practice'
import { useSession } from '../state/session'
import { art, Meter } from './common'

export function DeckTile({deck}: {deck: Deck}) {
  const {data} = useSession()
  const count = learnedCount(deck, data.learned)
  const total = deck.cards.length
  return <a className="deck" href={'#estudo/' + deck.id}>
    <div className="cover"><img src={art(deck.id)} alt=""/></div>
    <div className="deck-body">
      <div className="between">
        <h3>{deck.title}</h3>
        {count === total ? <Check size={20} color="var(--green)"/> : <ChevronRight size={19}/>}
      </div>
      <div className="deck-meta">
        <Layers size={15}/>{total} cartões <span>·</span> {deck.passage}
      </div>
      {count > 0 && <div className="deck-status"><Meter value={count} max={total}/><span>{count}/{total}</span></div>}
    </div>
  </a>
}
