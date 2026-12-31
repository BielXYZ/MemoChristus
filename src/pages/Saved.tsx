import { ArrowRight, Bookmark, SquareArrowOutUpRight } from 'lucide-react'
import { Reference, SaveButton } from '../components/common'
import { plain, quoted } from '../data/collections'
import { allCards } from '../state/practice'
import { useSession } from '../state/session'

export function Saved() {
  const {data} = useSession()
  return <section className="page narrow">
    <div className="page-heading"><h1>Meus salvos</h1><p>Seus versículos e cartões para reler.</p></div>
    {!data.saved.length && <div className="empty">
      <Bookmark size={34}/><h2>Guarde sua primeira passagem</h2>
      <p>Use o marcador no versículo do dia ou nos cartões de estudo.</p>
      <a className="inline-link" href="#inicio">Ver versículo do dia <ArrowRight size={17}/></a>
    </div>}
    {data.saved.map(key => {
      const item = allCards.find(c => c.key === key)
      if (!item) return null
      const {card, deck} = item
      return <article key={key} className="panel saved-card">
        <div className="between">
          <span className="eyebrow">{card.kind}</span><SaveButton id={key}/>
        </div>
        <h3>{quoted(card) ? '“' + plain(card) + '”' : plain(card)}</h3>
        <div className="between">
          <Reference passage={card}/>
          <a className="inline-link" href={'#estudo/' + deck.id}>Praticar <SquareArrowOutUpRight size={15}/></a>
        </div>
      </article>
    })}
  </section>
}
