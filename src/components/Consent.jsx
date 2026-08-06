import { CheckIcon } from './icons'

export default function Consent({ id, checked, onChange, error = '' }) {
  return (
    <>
      <label
        className={`consent${checked ? ' on' : ''}${error ? ' err-c' : ''}`}
        id={id}
        onClick={(e) => {
          e.preventDefault()
          onChange(!checked)
        }}
      >
        <span className="cbox">
          <CheckIcon />
        </span>
        <span>Да, я понимаю и соглашаюсь с Условиями обслуживания CodexB</span>
      </label>
      <em
        className="err"
        data-err={id}
        style={{ textAlign: 'center', marginTop: '-18px', marginBottom: '14px' }}
      >
        {error}
      </em>
    </>
  )
}
