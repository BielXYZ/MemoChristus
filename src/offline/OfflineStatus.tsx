import { useEffect, useState } from 'react'
import { CircleCheck, CloudDownload, WifiOff } from 'lucide-react'
import { useSession } from '../state/session'

type Status = 'preparing' | 'ready' | 'failed'
export function OfflineStatus() {
  const portable = location.protocol === 'file:'
  const supported = import.meta.env.PROD && 'serviceWorker' in navigator && window.isSecureContext
  const [status, setStatus] = useState<Status>(portable ? 'ready' : 'preparing')
  const [online, setOnline] = useState(navigator.onLine)
  const { notify } = useSession()

  useEffect(() => {
    function updateNetwork() { setOnline(navigator.onLine) }
    function checkExternalLink(event: MouseEvent) {
      if (navigator.onLine || !(event.target instanceof Element)) return
      const link = event.target.closest('a')
      if (link?.hostname === 'www.sbb.org.br') {
        event.preventDefault()
        notify('Conecte-se à internet para abrir o site da SBB.')
      }
    }
    window.addEventListener('online', updateNetwork)
    window.addEventListener('offline', updateNetwork)
    document.addEventListener('click', checkExternalLink)
    return () => {
      window.removeEventListener('online', updateNetwork)
      window.removeEventListener('offline', updateNetwork)
      document.removeEventListener('click', checkExternalLink)
    }
  }, [notify])

  useEffect(() => {
    if (!supported || portable) return
    let disposed = false
    const failed = () => { if (!disposed) setStatus('failed') }
    async function prepare() {
      const registration = await navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' })
      const installing = registration.installing
      if (!registration.active && installing) {
        installing.addEventListener('statechange', () => {
          if (installing.state === 'redundant' && !registration.active) failed()
        })
      }
      await navigator.serviceWorker.ready
      if (!disposed) setStatus('ready')
    }
    prepare().catch(failed)
    return () => { disposed = true }
  }, [supported, portable])

  if (!supported && !portable) return null
  return <div className="offline-status" role="status">
    {status === 'ready' ? (
      online ? <><CircleCheck size={15}/>Pronto para usar offline</> : <><WifiOff size={15}/>Você está offline</>
    ) : status === 'failed' ? (
      <button onClick={() => location.reload()}>Tentar preparar o modo offline novamente</button>
    ) : <><CloudDownload size={15}/>Preparando acesso offline…</>}
  </div>
}
