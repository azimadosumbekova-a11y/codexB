import { useState } from 'react'
import Field from './Field'
import SubmitButton from './SubmitButton'
import GoogleButton from './GoogleButton'
import Divider from './Divider'
import { toast } from '../lib/toastBus'
import { validateLogin } from '../lib/validation'

export default function Login({ go }) {
  const [id, setId] = useState('')
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validateLogin(id)
    setErrors(errs)
    if (Object.keys(errs).length) return
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      toast('Вход выполнен. Переход в личный кабинет…')
    }, 1100)
  }

  return (
    <section className="screen on" id="s-login">
      <div className="form-wrap">
        <h1 className="title-form">
          Войти в <span className="home" onClick={() => go('role')} title="На главный экран">CodexB</span>
        </h1>
        <form id="f-login" noValidate onSubmit={handleSubmit}>
          <Field
            id="lg-id"
            value={id}
            onChange={(value) => { setId(value); if (errors.id) setErrors((p) => ({ ...p, id: '' })) }}
            placeholder="Имя пользователя или Email"
            autoComplete="username"
            eye
            error={errors.id}
            style={{ marginBottom: '14px' }}
          />
          <SubmitButton loading={loading}>Войти</SubmitButton>
        </form>
        <Divider />
        <GoogleButton />
      </div>
    </section>
  )
}
