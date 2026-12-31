import { useEffect, useRef, useState } from 'react'
import { ArrowRight, BookOpen, Check, CircleCheck, CircleX, Landmark, RotateCcw, ScrollText, Shuffle, BookMarked, Trophy, X } from 'lucide-react'
import { questions, topics } from '../data/questions'
import { answerRound, correctCount, createRound, type Round } from '../state/practice'
import { art, Back, Meter, Modal, Reference } from '../components/common'
import { useSession } from '../state/session'

const topicIcons = [Shuffle, BookMarked, Landmark, BookOpen, ScrollText]

export function QuizSetup() {
  const {data, setData} = useSession()
  const [topic, setTopic] = useState(data.round?.topic ?? 0)
  const [size, setSize] = useState(10)
  const [confirm, setConfirm] = useState(false)
  const running = data.round && data.round.index < data.round.items.length
  function start() {
    setData({...data, round: createRound(topic, size)})
    location.hash = 'rodada'
  }
  return <section className="page narrow">
    <div className="page-heading illustrated">
      <div><h1>Quiz bíblico</h1><p>Escolha um tema e o tamanho da rodada.</p></div>
      <img src={art('quiz')} alt=""/>
    </div>
    {running && <a href="#rodada" className="resume">
      <div><strong>Continuar quiz</strong><p>{topics[data.round!.topic]} · {data.round!.index+1} de {data.round!.items.length}</p></div>
      <ArrowRight size={22}/>
    </a>}
    <div className="panel">
      <h2>Tema</h2>
      <div role="group" aria-label="Tema" className="topics">
        {topics.map((name, i) => {
          const Icon = topicIcons[i]
          return <button key={name} aria-pressed={i === topic} onClick={() => setTopic(i)}>
            <Icon size={20}/>{name}<span className="dot"/>
          </button>
        })}
      </div>
      <div className="between size-row">
        <h2>Perguntas</h2>
        <div className="switch" role="group" aria-label="Número de perguntas">
          {[5, 10].map(n => <button key={n} aria-pressed={size === n} onClick={() => setSize(n)}>{n}</button>)}
        </div>
      </div>
      <button className="primary full" onClick={() => running ? setConfirm(true) : start()}>
        {running ? 'Iniciar novo quiz' : 'Começar quiz'}<ArrowRight size={19}/>
      </button>
    </div>
    {confirm && <Modal title="Iniciar outra rodada?" close={() => setConfirm(false)}>
      <p>A nova rodada vai substituir o quiz em andamento. Seus resultados anteriores serão mantidos.</p>
      <div className="row-actions">
        <button className="secondary" onClick={() => setConfirm(false)}>Cancelar</button>
        <button className="primary" onClick={start}>Iniciar quiz</button>
      </div>
    </Modal>}
  </section>
}

export function Game({round}: {round: Round}) {
  const {day, setData} = useSession()
  const title = useRef<HTMLHeadingElement>(null)
  const feedback = useRef<HTMLDivElement>(null)
  const {index, items, answers} = round
  const choice = answers[index]
  const answered = choice !== undefined
  const total = items.length
  useEffect(() => {
    window.scrollTo(0, 0)
    title.current?.focus({preventScroll: true})
  }, [index])
  useEffect(() => {
    if (answered && feedback.current) {
      const bottom = feedback.current.getBoundingClientRect().bottom
      const reserve = window.innerWidth <= 800 ? 94 : 20
      if (bottom > window.innerHeight - reserve) {
        window.scrollBy({top: bottom + reserve - window.innerHeight, behavior:'smooth'})
      }
    }
  }, [answered])
  if (index === total) return <Results round={round}/>
  const item = items[index]
  const question = questions[item.id]
  const correct = choice === 0
  function next() {
    setData(data => ({...data, round:{...round, index: index + 1}}))
  }
  return <section className="page narrow">
    <div className="between">
      <Back href="#quiz">Voltar ao quiz</Back>
      <span className="subdued">{topics[round.topic]}</span>
    </div>
    <div className="session-bar">
      <div className="between"><strong>Pergunta {index+1} de {total}</strong>
        <span><CircleCheck size={17}/>{correctCount(round)} {correctCount(round) === 1 ? 'acerto' : 'acertos'}</span>
      </div>
      <Meter value={answers.length} max={total}/>
    </div>
    <div className="panel question">
      <h1 ref={title} tabIndex={-1}>{question.title}</h1>
      <div className="answers">
        {item.order.map((id, i) => {
          const state = !answered ? '' : id === 0 ? 'right' : id === choice ? 'wrong' : ''
          return <button key={id} className={state} disabled={answered}
            onClick={() => setData(d => answerRound(d, id, day))}>
            <span>{'ABCD'[i]}</span>{question.options[id]}
            {state === 'right' && <Check size={20}/>}
            {state === 'wrong' && <X size={20}/>}
          </button>
        })}
      </div>
      {answered && <div ref={feedback} className="feedback">
        <div role="status" className={correct ? 'right' : 'wrong'}>
          <strong>{correct ? <><CircleCheck size={20}/>Você acertou!</> : <><CircleX size={20}/>Resposta incorreta</>}</strong>
          {!correct && <p>Resposta certa <b>· {question.options[0]}</b></p>}
          <p>{question.explanation}</p>
          <Reference passage={question}/>
        </div>
        <button className="primary full" onClick={next}>{index + 1 === total ? 'Ver resultado' : 'Próxima pergunta'} <ArrowRight size={18}/></button>
      </div>}
    </div>
  </section>
}

function Results({round}: {round: Round}) {
  const {data, setData} = useSession()
  const misses = round.items.filter((_,i) => round.answers[i] !== 0).map(item => item.id)
  return <section className="page narrow">
    <div className="panel completed">
      <div className="medal"><Trophy size={36}/></div>
      <h1>{misses.length ? 'Rodada concluída!' : 'Você acertou tudo!'}</h1>
      <p>{topics[round.topic]}</p>
      <div className="score">{correctCount(round)} <span>de {round.items.length} acertos</span></div>
      <div className="row-actions">
        {misses.length > 0 && <button className="primary" onClick={() => setData({...data, round:createRound(round.topic, misses.length, misses)})}>
          <RotateCcw size={17}/> Refazer erros
        </button>}
        <a href="#quiz" className={misses.length ? 'secondary' : 'primary'}>Novo quiz <ArrowRight size={18}/></a>
      </div>
      <a className="inline-link" href="#progresso">Ver meu progresso <ArrowRight size={16}/></a>
    </div>
    <h2 className="review-title">Respostas da rodada</h2>
    {round.items.map(({id}, i) => {
      const q = questions[id]
      const right = round.answers[i] === 0
      return <details className="review" key={id}>
        <summary>{right ? <CircleCheck color="var(--green)"/> : <CircleX color="var(--accent)"/>}{q.title}</summary>
        {!right && <p>Você escolheu <strong>{q.options[round.answers[i]]}</strong></p>}
        <p>Resposta certa <strong>· {q.options[0]}</strong></p>
        <p>{q.explanation}</p>
        <Reference passage={q}/>
      </details>
    })}
  </section>
}
