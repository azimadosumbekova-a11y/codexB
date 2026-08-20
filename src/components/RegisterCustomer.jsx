import { useState } from 'react'
import Field from './Field'
import Consent from './Consent'
import SubmitButton from './SubmitButton'
import GoogleButton from './GoogleButton'
import Divider from './Divider'
import { toast } from '../lib/toastBus'
import { validateCustomer } from '../lib/validation'

const INITIAL = { firstName: '', lastName: '', email: '', password: '', password2: '' }

export default function RegisterCustomer({ go }) {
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
    const errs = validateCustomer(v, consent)
    setErrors(errs)
    if (Object.keys(errs).length) return
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      toast('Аккаунт заказчика создан. Добро пожаловать в CodexB!')
    }, 1100)
  }

  return (
    <section className="screen on" id="s-reg-customer">
      <div className="form-wrap">
        <h1 className="title-form">Зарегистрируйтесь, чтобы нанимать специалистов</h1>
        <GoogleButton />
        <Divider />
        <form id="f-reg-customer" noValidate onSubmit={handleSubmit}>
          <div className="row2">
            <Field id="rc-fn" label="Имя" value={v.firstName} onChange={set('firstName')} placeholder="Асель" autoComplete="given-name" error={errors.firstName} />
            <Field id="rc-ln" label="Фамилия" value={v.lastName} onChange={set('lastName')} placeholder="Акимканова" autoComplete="family-name" error={errors.lastName} />
          </div>
          <Field id="rc-em" label="Рабочий Email" value={v.email} onChange={set('email')} placeholder="aselakimkanova@gmail.com" autoComplete="email" eye error={errors.email} />
          <Field id="rc-pw" label="Пароль" type="password" value={v.password} onChange={set('password')} placeholder="Qwerty1234" autoComplete="new-password" eye error={errors.password} />
          <Field id="rc-pw2" label="Повторите пароль" type="password" value={v.password2} onChange={set('password2')} placeholder="Qwerty1234" autoComplete="new-password" eye error={errors.password2} />
          <Consent id="cons-c" checked={consent} onChange={(val) => { setConsent(val); if (errors.consent) setErrors((p) => ({ ...p, consent: '' })) }} error={errors.consent} />
          <SubmitButton loading={loading}>Создать аккаунт</SubmitButton>
        </form>
        <p className="foot">
          Уже есть аккаунт? <button className="link" onClick={() => go('login')}>Войти</button>
        </p>
      </div>
    </section>
  )
}
