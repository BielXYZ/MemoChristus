import { useRef, useState } from 'react'
import { ArrowRight, Copy, Share2, Sun } from 'lucide-react'
import { art, Modal, Reference, SaveButton } from '../components/common'
import { DeckTile } from '../components/DeckTile'
import { decks, plain, scriptureUrl, verses } from '../data/collections'
import { cardId, verseOfDay } from '../state/practice'
import { useSession } from '../state/session'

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
