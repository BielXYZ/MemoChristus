import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BookOpen } from 'lucide-react'
import { Header, navigation } from './components/Header'
import { decks } from './data/collections'
import { OfflineStatus } from './offline/OfflineStatus'
import { Collections } from './pages/Collections'
import { Home } from './pages/Home'
import { Progress } from './pages/Progress'
import { Game, QuizSetup } from './pages/Quiz'
import { Saved } from './pages/Saved'
import { StudySession } from './pages/Study'
import { SessionProvider, useSession } from './state/session'
import './styles.css'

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
