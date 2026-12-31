import { useRef, useState } from 'react'
import { ArrowRight, Check, CircleCheck, CircleX, Eye, Layers, Lightbulb, RotateCcw, Star } from 'lucide-react'
import { quoted, word, type Deck } from '../data/collections'
import { cardId, gradeCard, newStudy, normalize } from '../state/practice'
import { Back, Meter, plural, Reference, SaveButton } from '../components/common'
import { useSession } from '../state/session'

export function StudySession({deck}: {deck: Deck}) {
  const {data, setData, day} = useSession()
  const mode = data.modes[deck.id] ?? 'cards'
  function changeMode(next: 'cards' | 'blanks') {
    if (mode === next) return
    setData({...data, modes: {...data.modes, [deck.id]: next}})
    reset()
  }
  const [hint, setHint] = useState(false)
  const [revealed, setRevealed] = useState(false)
  const [input, setInput] = useState('')
  const feedback = useRef<HTMLDivElement>(null)
  const all = deck.cards.map((_,i) => i)
  const study = data.study[deck.id] ?? newStudy(all)
  const {queue, index, missed} = study
  const total = queue.length
  function reset() {
    setHint(false)
    setRevealed(false)
    setInput('')
    window.scrollTo(0,0)
  }
  function restart(ids: number[]) {
    setData({...data, study:{...data.study, [deck.id]:newStudy(ids)}})
    reset()
  }
  function grade(learned: boolean) {
    setData(gradeCard(data, deck.id, study, learned, day))
    reset()
  }
  function reveal() {
    setRevealed(true)
    requestAnimationFrame(() => {
      if (!feedback.current) return
      const bottom = feedback.current.getBoundingClientRect().bottom
      const gap = window.innerWidth <= 800 ? 96 : 24
      if (bottom > window.innerHeight - gap) window.scrollBy({top:bottom + gap - window.innerHeight, behavior:'smooth'})
    })
  }
  if (index === total) return <section className="page narrow study">
    <Back href="#memorizar">Coleções</Back>
    <div className="panel completed">
      <div className="medal"><Star size={34}/></div>
      <h1>{missed.length ? 'Sessão concluída!' : 'Coleção memorizada!'}</h1>
      <p>{deck.title}</p>
      <div className="score">{total - missed.length} <span>de {total} {total === 1 ? 'cartão memorizado' : 'cartões memorizados'}</span></div>
      {missed.length > 0 && <button className="primary green" onClick={() => restart(missed)}>
        <RotateCcw size={18}/> Revisar {plural(missed.length, 'cartão', 'cartões')}
      </button>}
      <button className="secondary" onClick={() => restart(all)}><Layers size={18}/>Praticar todos</button>
      <a className="inline-link" href="#memorizar">Outras coleções <ArrowRight size={16}/></a>
    </div>
  </section>
  const current = queue[index]
  const card = deck.cards[current]
  const [before, answer, after] = card.answer.split('*')
  const blanks = mode === 'blanks'
  const correct = normalize(input) === normalize(word(card))
  const isQuote = quoted(card)
  return <section className="page narrow study">
    <Back href="#memorizar">Coleções</Back>
    <h1>{deck.title}</h1>
    <div className="switch" role="group" aria-label="Modo de estudo">
      <button aria-pressed={!blanks} onClick={() => changeMode('cards')}>Cartões</button>
      <button aria-pressed={blanks} onClick={() => changeMode('blanks')}>Completar</button>
    </div>
    <div className="session-bar">
      <div className="between"><strong>Cartão {index + 1} de {total}</strong>
        <span><CircleCheck size={17}/>{plural(index - missed.length, 'memorizado', 'memorizados')}</span>
      </div>
      <Meter value={index} max={total}/>
    </div>
    <div className="panel flashcard" key={current}>
      <div className="between">
        <span className="eyebrow">{card.ref}</span>
        <SaveButton id={cardId(deck.id,current)}/>
      </div>
      <div className="card-center" aria-live="polite">
        <h2 className={revealed || blanks ? 'small-cue' : ''}>{card.cue}</h2>
        {(revealed || blanks) && <>
          <span className="kind">{card.kind}</span>
          <div className="passage">
            {isQuote && '“'}{before}
            {blanks && !revealed ? <span className="gap" aria-label="Palavra que falta">_____</span> :
              <mark>{answer}</mark>}
            {after}{isQuote && '”'}
          </div>
        </>}
        {!revealed && (!before && !after && blanks || hint) && <p className="hint"><Lightbulb size={18}/>{card.hint}</p>}
        {!revealed && !hint && (!blanks || before || after) &&
          <button className="inline-link" onClick={() => setHint(true)}><Lightbulb size={17}/>Ver dica</button>}
        {revealed && <Reference passage={card}/>}
      </div>
      <div ref={feedback}>
        {!revealed && !blanks && <button className="primary green full" onClick={reveal}><Eye size={19}/>Mostrar resposta</button>}
        {!revealed && blanks && <form onSubmit={e => {e.preventDefault(); if(input.trim()) reveal()}}>
          <input value={input} onChange={e => setInput(e.target.value)} placeholder="Digite a palavra que falta" aria-label="Palavra que falta" autoComplete="off" autoCapitalize="none"/>
          <button className="primary green full" disabled={!input.trim()}>Conferir resposta <ArrowRight size={18}/></button>
          <button type="button" className="inline-link skip" onClick={() => {setInput(''); reveal()}}>Não lembro</button>
        </form>}
        {revealed && !blanks && <div className="row-actions">
          <button className="secondary" onClick={() => grade(false)}><RotateCcw size={17}/>Revisar depois</button>
          <button className="primary green" onClick={() => grade(true)}><Check size={19}/>Memorizei</button>
        </div>}
        {revealed && blanks && <>
          <div role="status" className={'verdict ' + (correct ? 'right' : 'wrong')}>
            {correct ? <><CircleCheck size={18}/>Você acertou!</> : <><CircleX size={18}/>
              <div>{input && <>Você digitou <b>{input}</b>. </>}Vamos revisar “{word(card)}” depois.</div></>}
          </div>
          <button className="primary green full" onClick={() => grade(correct)}>
            {index + 1 === total ? 'Ver resultado' : 'Próximo cartão'}<ArrowRight size={18}/>
          </button>
        </>}
      </div>
    </div>
    <p className="study-foot">{blanks ? 'Acentos e letras maiúsculas são opcionais.' : 'Tente responder de memória antes de conferir.'}</p>
    {deck.id === 'mandamentos' && <p className="study-foot">A divisão dos mandamentos pode variar entre tradições cristãs.</p>}
  </section>
}
