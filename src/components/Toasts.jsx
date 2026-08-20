import { useEffect, useState } from 'react'
import { subscribeToast } from '../lib/toastBus'

export default function Toasts() {
  const [toasts, setToasts] = useState([])

  useEffect(
    () =>
      subscribeToast((msg, type) => {
        const id = `${Date.now()}-${Math.random()}`
        setToasts((ts) => [...ts, { id, msg, type }])
        setTimeout(() => setToasts((ts) => ts.map((t) => (t.id === id ? { ...t, out: true } : t))), 3600)
        setTimeout(() => setToasts((ts) => ts.filter((t) => t.id !== id)), 4100)
      }),
    []
  )

  return (
    <div id="toasts">
      {toasts.map((t) => (
        <div key={t.id} className={`toast${t.type === 'warn' ? ' warn' : ''}${t.out ? ' out' : ''}`}>
          {t.msg}
        </div>
      ))}
    </div>
  )
}
