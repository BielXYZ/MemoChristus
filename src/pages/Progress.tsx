import { ArrowRight, Check, CircleHelp, Flame, Layers, Target } from 'lucide-react'
import { allCards, learnedCount, streak } from '../state/practice'
import { decks } from '../data/collections'
import { topics } from '../data/questions'
import { art, Meter } from '../components/common'
import { useSession } from '../state/session'

const dateLabel = (day: number, options: Intl.DateTimeFormatOptions) =>
  new Date(day * 86400000).toLocaleDateString('pt-BR', {...options, timeZone:'UTC'})

export function Progress() {
  const {data, day} = useSession()
  const {scores, days, learned} = data
  const count = streak(days, day)
  const total = scores.reduce((n,s) => n + s.total, 0)
  const hits = scores.reduce((n,s) => n + s.correct, 0)
  return <section className="page progress-page">
    <div className="page-heading">
      <h1>Meu progresso</h1>
      <p>{data.name && data.name + ', veja como foi sua prática. '}Seus dados ficam salvos neste navegador.</p>
    </div>
    <div className="stats">
      <div><Flame/><strong>{count}</strong>{count === 1 ? 'Dia seguido' : 'Dias seguidos'}</div>
      <div><CircleHelp/><strong>{scores.length}</strong>{scores.length === 1 ? 'Quiz concluído' : 'Quizzes concluídos'}</div>
      <div><Target/><strong>{total ? Math.round(hits / total * 100) + '%' : '—'}</strong>Acertos em quizzes</div>
      <div><Layers/><strong>{learned.length}<small> / {allCards.length}</small></strong>Cartões memorizados</div>
    </div>
    <div className="panel week">
      <h2>Últimos 7 dias</h2>
      <div className="days">
        {Array.from({length:7}, (_,i) => day - 6 + i).map(d => {
          const active = days.includes(d)
          return <div key={d} className={(active ? 'active ' : '') + (day === d ? 'today' : '')}>
            <span>{day === d ? 'Hoje' : dateLabel(d,{weekday:'short'}).replace('.','')}</span>
            <b aria-label={active ? 'Praticou' : 'Sem atividade'}>{active ? <Check size={19}/> : dateLabel(d,{day:'numeric'})}</b>
          </div>
        })}
      </div>
      <p>Responda uma pergunta ou avalie um cartão por dia para manter a sequência.</p>
    </div>
    <div className="progress-cols">
      <div className="panel">
        <h2>Memorização</h2>
        {decks.map(d => {
          const n = learnedCount(d, learned)
          return <a key={d.id} href={'#estudo/'+d.id} className="small-deck">
            <img src={art(d.id)} alt=""/>
            <div><div className="between"><strong>{d.title}</strong>{n}/{d.cards.length}</div>
              <Meter value={n} max={d.cards.length}/>
            </div>
          </a>
        })}
      </div>
      <div className="panel">
        <h2>Quizzes recentes</h2>
        {scores.length === 0 && <p>Seu primeiro resultado aparecerá aqui quando você concluir um quiz.</p>}
        {scores.slice(0,6).map((s,i) =>
          <div className="between result" key={i}>
            <div><strong>{topics[s.topic]}</strong><p>{dateLabel(s.day, {dateStyle:'medium'})}</p></div>
            <b>{s.correct}/{s.total}</b>
          </div>)}
        <a className="inline-link" href="#quiz">Praticar quiz <ArrowRight size={16}/></a>
      </div>
    </div>
  </section>
}
