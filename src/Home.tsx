import { useRef, useState } from 'react'
import { ArrowRight, Bookmark, Check, ChevronRight, Copy, Layers, Share2, Sun, SquareArrowOutUpRight } from 'lucide-react'
import { decks, plain, quoted, scriptureUrl, verses, type Deck } from './collections'
import { allCards, cardId, verseOfDay } from './practice'
import { art, Meter, Modal, Reference, SaveButton } from './common'
import { useSession } from './session'

function DailyVerse() {
  const {data, day, notify} = useSession()
  const verse = verseOfDay(day, data.start)
  const text = plain(verse)
  const shareText = '“' + text + '”\n' + verse.ref + ' · ARA\nSociedade Bíblica do Brasil'
  const [shareOpen, setShareOpen] = useState(false)
  const manual = useRef<HTMLTextAreaElement>(null)
  async function copy() {
    try {
      await navigator.clipboard.writeText(shareText)
    } catch {
      const el = manual.current ?? document.createElement('textarea')
      if (!manual.current) {
        el.value = shareText
        el.style.position = 'fixed'
        document.body.appendChild(el)
      }
      el.select()
      const success = document.execCommand('copy')
      if (!manual.current) el.remove()
      if (!success) {
        setShareOpen(true)
        setTimeout(() => manual.current?.select(), 60)
        return
      }
    }
    setShareOpen(false)
    notify('Versículo copiado')
  }
  async function share() {
    if (navigator.share) {
      try {
        await navigator.share({title: verse.ref, text: shareText, url: scriptureUrl(verse.chapter)})
        return
      } catch (e) {
        if (e instanceof Error && e.name === 'AbortError') return
      }
    }
    setShareOpen(true)
  }
  return <section className="hero" aria-labelledby="verse-title">
    <div className="hero-art" />
    <div className="hero-content">
      <h1 className="eyebrow" id="verse-title"><Sun size={22}/> Versículo do dia</h1>
      <blockquote className={text.length > 86 ? 'long' : text.length > 56 ? 'medium' : 'short'}>“{text}”</blockquote>
      <Reference passage={verse} compact/>
      <div className="verse-tools">
        <SaveButton id={cardId('versiculos', verses.indexOf(verse))} label="versículo" />
        <button className="icon-button" aria-label="Copiar versículo" title="Copiar versículo" onClick={copy}><Copy size={18}/></button>
        <button className="icon-button" aria-label="Compartilhar versículo" title="Compartilhar versículo" onClick={share}><Share2 size={18}/></button>
      </div>
    </div>
    {shareOpen && <Modal title="Compartilhar versículo" close={() => setShareOpen(false)}>
      <textarea readOnly ref={manual} value={shareText} aria-label="Texto do versículo" onFocus={e => e.target.select()}/>
      <button className="primary full" onClick={copy}><Copy size={17}/> Copiar para compartilhar</button>
    </Modal>}
  </section>
}

export function DeckTile({deck}: {deck: Deck}) {
  const {data} = useSession()
  const count = deck.cards.filter((_, i) => data.learned.includes(cardId(deck.id, i))).length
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

export function Home() {
  const {data} = useSession()
  const resume = data.round && data.round.index < data.round.items.length
  return <>
    <DailyVerse/>
    <section className="home-group">
      <h2>Vamos praticar?</h2>
      <div className="practices">
        <a className="practice quiz" href={resume ? '#rodada' : '#quiz'}>
          <img src={art('quiz')} alt="" />
          <div>
            <h3>Quiz bíblico</h3>
            <p>Teste seus conhecimentos sobre a Bíblia.</p>
            <span className="primary">{resume ? 'Continuar quiz' : 'Iniciar quiz'}<ArrowRight size={18}/></span>
          </div>
        </a>
        <a className="practice memory" href="#memorizar">
          <img src={art('cartoes')} alt="" />
          <div>
            <h3>Memorização</h3>
            <p>Guarde a Palavra no coração com cartões de estudo.</p>
            <span className="primary green">Memorizar<ArrowRight size={18}/></span>
          </div>
        </a>
      </div>
    </section>
    <section className="home-group">
      <div className="between">
        <h2>Coleções em destaque</h2>
        <a href="#memorizar" className="inline-link">Ver todas <ArrowRight size={17}/></a>
      </div>
      <div className="decks featured">{decks.slice(0,4).map(d => <DeckTile key={d.id} deck={d}/>)}</div>
    </section>
  </>
}

export function Collections() {
  const {data} = useSession()
  const [filter, setFilter] = useState(0)
  const visible = decks.filter(d => {
    const count = d.cards.filter((_, i) => data.learned.includes(cardId(d.id,i))).length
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
