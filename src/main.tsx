import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BookOpen, Bookmark, ChartNoAxesColumn, Check, ChevronDown, CircleHelp, House, Layers, UserRound } from 'lucide-react'
import { Home, Collections, Saved } from './Home'
import { Game, QuizSetup } from './Quiz'
import { StudySession } from './Study'
import { Progress } from './Progress'
import { OfflineStatus } from './OfflineStatus'
import { decks } from './collections'
import { art, Modal, plural } from './common'
import { streak } from './practice'
import { SessionProvider, useSession } from './session'
import './styles.css'

const navigation = [
  {id: 'inicio', title: 'Início', icon: House},
  {id: 'quiz', title: 'Quiz bíblico', icon: CircleHelp},
  {id: 'memorizar', title: 'Memorizar', icon: Layers},
  {id: 'progresso', title: 'Progresso', icon: ChartNoAxesColumn},
]

function Profile({close}: {close: () => void}) {
  const {data, setData, notify} = useSession()
  const [avatar, choose] = useState(data.avatar)
  const [name, setName] = useState(data.name)
  return <Modal title="Meu perfil" close={close}>
    <form onSubmit={e => {e.preventDefault(); setData({...data, avatar, name:name.trim()}); close(); notify('Perfil salvo')}}>
      <div className="avatars" role="group" aria-label="Escolha uma imagem de perfil">
        {[0,1,2,3].map(i =>
          <button type="button" key={i} aria-label={'Perfil ' + (i + 1)} aria-pressed={avatar === i} onClick={() => choose(i)}>
            <img src={art('perfil-' + i)} alt=""/>{avatar === i && <Check size={20}/>}
          </button>)}
      </div>
      <label>Seu nome<input value={name} maxLength={35} placeholder="Nome opcional" onChange={e => setName(e.target.value)}/></label>
      <p>Seu perfil e seu progresso ficam somente neste navegador.</p>
      <button className="primary full">Salvar perfil</button>
    </form>
  </Modal>
}

function Header({current}: {current: string}) {
  const {data, day} = useSession()
  const [menu, toggle] = useState(false)
  const [profile, edit] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const account = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!menu) return
    function outside(event: Event) {
      if (!box.current?.contains(event.target as Node)) toggle(false)
    }
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') {toggle(false); account.current?.focus()}
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [menu])
  return <header className="top">
    <div className="wrap header-inner">
      <a className="brand" href="#inicio"><img src={window.memoArt?.logo ?? './simbolo.svg'} alt=""/>MemoChristus</a>
      <nav aria-label="Principal">
        {navigation.map(({id, title, icon:Icon}) => <a href={'#' + id} key={id} aria-current={current === id ? 'page' : undefined}>
          <Icon size={19} strokeWidth={id === 'progresso' ? 2.7 : 1.95}/>{title}
        </a>)}
      </nav>
      <div className="tools">
        <a href="#progresso" className="streak" title="Dias seguidos de prática">
          <svg width="20" height="24" viewBox="0 0 24 28" aria-hidden="true">
            <path fill="#e87636" d="M12 0c.8 6-3 8.5-5.3 12.4A7 7 0 0 1 4.3 8C2 11.5 1 14.4 1 17.1a10.9 10.9 0 0 0 21.8 0C22.8 10 17 4.8 12 0Z"/>
            <path fill="#ffc459" d="M12 27a5.7 5.7 0 0 1-5.6-5.7c0-3.3 3.9-5.5 5.7-9.5 1.5 2.9 5.6 6.1 5.6 9.5A5.7 5.7 0 0 1 12 27Z"/>
          </svg>
          {plural(streak(data.days, day), 'dia', 'dias')}
        </a>
        <div className="profile" ref={box}>
          <button ref={account} className="profile-button" aria-label="Menu do perfil" aria-expanded={menu} onClick={() => toggle(!menu)}>
            <img src={art('perfil-' + data.avatar)} alt=""/><ChevronDown size={16}/>
          </button>
          {menu && <div className="menu">
            {data.name && <strong>{data.name}</strong>}
            <button onClick={() => {toggle(false); edit(true)}}><UserRound size={18}/>Meu perfil</button>
            <a href="#salvos" onClick={() => toggle(false)}><Bookmark size={18}/>Meus salvos<span>{data.saved.length}</span></a>
            <a href="#progresso" onClick={() => toggle(false)}><ChartNoAxesColumn size={18}/>Meu progresso</a>
          </div>}
        </div>
      </div>
    </div>
    {profile && <Profile close={() => edit(false)}/>}
  </header>
}

const route = () => location.hash.slice(1) || 'inicio'
function App() {
  const [path, setPath] = useState(route)
  const {data} = useSession()
  const [page, id] = path.split('/')
  const deck = decks.find(d => d.id === id)
  const active = page === 'rodada' ? 'quiz' : page === 'estudo' ? 'memorizar' : page
  useEffect(() => {
    function navigate() { setPath(route()); window.scrollTo(0,0) }
    window.addEventListener('hashchange', navigate)
    return () => window.removeEventListener('hashchange', navigate)
  }, [])
  useEffect(() => {
    const title = navigation.find(n => n.id === active)?.title
    document.title = 'MemoChristus · ' + (deck?.title ?? title ?? 'Meus salvos')
  }, [active, deck])
  return <>
    <Header current={active}/>
    <main className="wrap" key={path}>
      {page === 'rodada' && data.round ? <Game round={data.round}/> :
       active === 'quiz' ? <QuizSetup/> :
       page === 'estudo' && deck ? <StudySession deck={deck}/> :
       active === 'memorizar' ? <Collections/> :
       page === 'progresso' ? <Progress/> :
       page === 'salvos' ? <Saved/> : <Home/>}
    </main>
    <footer className="wrap">
      <a href="https://www.sbb.org.br/almeida-revista-e-atualizada" target="_blank" rel="noopener noreferrer">
        <BookOpen size={17}/> Almeida Revista e Atualizada (ARA) © 1993 Sociedade Bíblica do Brasil
      </a>
      <OfflineStatus/>
    </footer>
  </>
}

createRoot(document.getElementById('root')!).render(<SessionProvider><App/></SessionProvider>)
