export const TAKEN = new Set(['demo@codexb.kg', 'aidana@codexb.kg', 'marat@alattoo.kg'])

export const isEmail = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s)

export function validateCustomer(v, consent) {
  const e = {}
  if (v.firstName.length < 2) e.firstName = 'Введите имя'
  if (v.lastName.length < 2) e.lastName = 'Введите фамилию'
  const em = v.email.toLowerCase()
  if (!isEmail(em)) e.email = 'Некорректный email'
  else if (TAKEN.has(em)) e.email = 'Этот email уже зарегистрирован'
  if (v.password.length < 6) e.password = 'Минимум 6 символов'
  if (!v.password2 || v.password2 !== v.password) e.password2 = 'Пароли не совпадают'
  if (!consent) e.consent = 'Нужно принять условия'
  return e
}

export function validateContractor(v, consent) {
  const e = {}
  const em = v.email.toLowerCase()
  if (!isEmail(em)) e.email = 'Некорректный email'
  else if (TAKEN.has(em)) e.email = 'Этот email уже зарегистрирован'
  if (!/^[a-zA-Z0-9_.]{3,}$/.test(v.username)) e.username = 'Латиница, цифры, _ или . (от 3 символов)'
  if (v.password.length < 6) e.password = 'Минимум 6 символов'
  if (!consent) e.consent = 'Нужно принять условия'
  return e
}

export function validateLogin(id) {
  return id.length >= 3 ? {} : { id: 'Введите email или username' }
}
