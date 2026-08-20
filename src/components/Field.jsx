import { useState } from 'react'
import { EyeOpenIcon, EyeOffIcon } from './icons'

export default function Field({
  id,
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  autoComplete,
  eye = false,
  error = '',
  style,
}) {
  const [visible, setVisible] = useState(false)

  const inputType = visible ? 'text' : 'password'
  const effectiveType = eye && type !== 'password' ? (visible ? 'password' : 'text') : inputType

  return (
    <div className="field" style={style}>
      {label && (
        <label htmlFor={id}>
          <span className="req">*</span>
          {label}
        </label>
      )}
      <div className="inp-wrap">
        <input
          id={id}
          className={error ? 'inp bad' : 'inp'}
          type={effectiveType}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
        />
        {eye && (
          <button
            type="button"
            className="eye"
            aria-label="Показать/скрыть"
            onClick={() => setVisible((v) => !v)}
          >
            {effectiveType === 'password' ? <EyeOpenIcon /> : <EyeOffIcon />}
          </button>
        )}
      </div>
      <em className="err" data-err={id}>
        {error}
      </em>
    </div>
  )
}
