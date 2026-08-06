import { useState } from 'react'
import Field from './Field'
import Consent from './Consent'
import SubmitButton from './SubmitButton'
import GoogleButton from './GoogleButton'
import Divider from './Divider'
import { toast } from '../lib/toastBus'
import { validateContractor } from '../lib/validation'

const INITIAL = { email: '', username: '', password: '' }

export default function RegisterContractor({ go }) {
  const [v, setV] = useState(INITIAL)
  const [consent, setConsent] = useState(true)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const set =
    (key) =>
    (value) => {
      setV((p) => ({ ...p, [key]: value }))
      if (errors[key]) setErrors((p) => ({ ...p, [key]: '' }))
    }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validateContractor(v, consent)
    setErrors(errs)
    if (Object.keys(errs).length) return
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      toast('Профиль исполнителя создан. Добро пожаловать в CodexB!')
    }, 1100)
  }

  return (
    <section className="screen on" id="s-reg-contractor">
      <div className="form-wrap">
        <h1 className="title-form">Создайте профиль, чтобы получать проекты</h1>
        <GoogleButton />
        <Divider />
        <form id="f-reg-contractor" noValidate onSubmit={handleSubmit}>
          <Field id="rt-em" label="Рабочий Email" value={v.email} onChange={set('email')} placeholder="aselakimkanova@gmail.com" autoComplete="email" eye error={errors.email} />
          <Field id="rt-un" label="Ваш username" value={v.username} onChange={set('username')} placeholder="Aselya" autoComplete="username" eye error={errors.username} />
          <Field id="rt-pw" label="Пароль" type="password" value={v.password} onChange={set('password')} placeholder="Qwerty1234" autoComplete="new-password" eye error={errors.password} />
          <Consent id="cons-t" checked={consent} onChange={(val) => { setConsent(val); if (errors.consent) setErrors((p) => ({ ...p, consent: '' })) }} error={errors.consent} />
          <SubmitButton loading={loading}>Создать аккаунт</SubmitButton>
        </form>
        <p className="foot">
          Уже есть аккаунт? <button className="link" onClick={() => go('login')}>Войти</button>
        </p>
      </div>
    </section>
  )
}
