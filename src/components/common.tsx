import { useEffect, useRef, type ReactNode } from 'react'
import { ArrowLeft, Bookmark, ExternalLink, X } from 'lucide-react'
import { scriptureUrl, type Passage } from '../data/collections'
import { useSession } from '../state/session'

// O pacote de arquivo único inclui as imagens no próprio HTML.
declare global { interface Window { memoArt?: Record<string, string> } }
export const art = (name: string) => window.memoArt?.[name] ?? './art/' + name + '.webp'

export function Reference({passage, compact = false}: {passage: Passage; compact?: boolean}) {
  return <a href={scriptureUrl(passage.chapter)} target="_blank" rel="noopener noreferrer" className="reference"
      title="Ler o capítulo na Sociedade Bíblica do Brasil">
    {passage.ref} <span>·</span> ARA {!compact && <ExternalLink size={14} />}
  </a>
}

export function SaveButton({id, label = 'cartão'}: {id: string; label?: string}) {
  const {data, setData, notify} = useSession()
  const saved = data.saved.includes(id)
  const text = saved ? 'Remover dos salvos' : 'Salvar ' + label
  function save() {
    const next = saved ? data.saved.filter(s => s !== id) : [id, ...data.saved]
    setData({...data, saved: next})
    notify(saved ? 'Removido dos salvos' : 'Adicionado a Meus salvos')
  }
  return <button className="icon-button" title={text} aria-label={text} aria-pressed={saved} onClick={save}>
    <Bookmark size={19} fill={saved ? 'currentColor' : 'none'} />
  </button>
}

export function Modal({title, close, children}: {title: string; close: () => void; children: ReactNode}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return <dialog ref={ref} aria-labelledby="dialog-title" onCancel={close} onClick={e => {
    if (e.target === ref.current) close()
  }}>
    <div className="modal-body">
      <div className="between">
        <h2 id="dialog-title">{title}</h2>
        <button className="icon-button" onClick={close} aria-label="Fechar"><X size={19} /></button>
      </div>
      {children}
    </div>
  </dialog>
}

export function Back({href, children}: {href: string; children: ReactNode}) {
  return <a href={href} className="inline-link"><ArrowLeft size={17}/>{children}</a>
}
export function Meter({value, max}: {value: number; max: number}) {
  return <progress value={value} max={max} aria-label="Progresso" />
}
export const plural = (num: number, one: string, many: string) => num + ' ' + (num === 1 ? one : many)
