import { useState } from 'react'
import RoleScreen from './components/RoleScreen'
import RegisterCustomer from './components/RegisterCustomer'
import RegisterContractor from './components/RegisterContractor'
import Login from './components/Login'
import Toasts from './components/Toasts'

const SCREENS = {
  role: RoleScreen,
  'reg-customer': RegisterCustomer,
  'reg-contractor': RegisterContractor,
  login: Login,
} as const

type ScreenName = keyof typeof SCREENS
type Role = 'contractor' | 'customer'

function App() {
  const [screen, setScreen] = useState<ScreenName>('role')
  const [role, setRole] = useState<Role>('contractor')

  const go = (name: ScreenName) => {
    setScreen(name)
    window.scrollTo({ top: 0 })
  }

  const Screen = SCREENS[screen]

  return (
    <>
      <div className="glow-l" aria-hidden="true" />
      <div className="stage">
        <Screen go={go} role={role} setRole={setRole} />
      </div>
      <Toasts />
    </>
  )
}

export default App
