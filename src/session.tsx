import { createContext, useContext, useEffect, useState } from 'react'
import type { Dispatch, ReactNode, SetStateAction } from 'react'
import { newData, today, type Data } from './practice.ts'

type Session = {
  data: Data
  setData: Dispatch<SetStateAction<Data>>
  day: number
  notify: (text: string) => void
}
const context = createContext<Session | null>(null)
const storage = 'memochristus:v1'
function read() {
  try {
    const value = localStorage.getItem(storage)
    if (value) return {...newData(), ...JSON.parse(value)} as Data
  } catch { /* Continua em memória quando o armazenamento está bloqueado. */ }
  return newData()
}
export const useSession = () => useContext(context)!
export function SessionProvider({children}: {children: ReactNode}) {
  const [data, setData] = useState(read)
  const [day, setDay] = useState(() => today())
  const [message, notify] = useState('')
  const [ephemeral, setEphemeral] = useState(false)
  useEffect(() => {
    try { localStorage.setItem(storage, JSON.stringify(data)) }
    catch { setEphemeral(true) }
  }, [data])
  useEffect(() => {
    const update = () => setDay(today())
    const clearMessage = () => notify('')
    const timer = setInterval(update, 30000)
    window.addEventListener('focus', update)
    window.addEventListener('hashchange', clearMessage)
    return () => {
      clearInterval(timer)
      window.removeEventListener('focus', update)
      window.removeEventListener('hashchange', clearMessage)
    }
  }, [])
  useEffect(() => {
    if (!message) return
    const timer = setTimeout(() => notify(''), 3200)
    return () => clearTimeout(timer)
  }, [message])
  return <context.Provider value={{data, setData, day, notify}}>
    {ephemeral && <div className="notice">Armazenamento indisponível. O progresso ficará salvo somente até fechar ou recarregar esta página.</div>}
    {children}
    {message && <div className="toast" role="status">{message}</div>}
  </context.Provider>
}
