let listeners = []

export function subscribeToast(fn) {
  listeners.push(fn)
  return () => {
    listeners = listeners.filter((l) => l !== fn)
  }
}

export function toast(msg, type = 'ok') {
  listeners.forEach((fn) => fn(msg, type))
}
