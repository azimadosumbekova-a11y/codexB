import { GoogleIcon } from './icons'
import { toast } from '../lib/toastBus'

export default function GoogleButton() {
  return (
    <button className="gbtn" type="button" onClick={() => toast('Вход через Google запланирован после MVP (см. ТЗ п.5) — используем email/пароль.', 'warn')}>
      <GoogleIcon />
      Sign in with Google
    </button>
  )
}
