import RoleCard from './RoleCard'
import { MonitorIcon, BriefcaseIcon } from './icons'

export default function RoleScreen({ go, role, setRole }) {
  return (
    <section className="screen on" id="s-role">
      <h1 className="title-role">Выберите роль: заказчик или IT-специалист</h1>
      <div className="role-grid">
        <RoleCard
          role="contractor"
          icon={<MonitorIcon />}
          title="Я IT-специалист"
          subtitle="Ищу проекты"
          selected={role === 'contractor'}
          onSelect={setRole}
        />
        <RoleCard
          role="customer"
          icon={<BriefcaseIcon />}
          title="Я заказчик"
          subtitle="Ищу исполнителя"
          selected={role === 'customer'}
          onSelect={setRole}
        />
      </div>
      <div className="cta-row">
        <button className="cta" type="button" onClick={() => go(role === 'contractor' ? 'reg-contractor' : 'reg-customer')}>
          {role === 'contractor' ? 'Подать заявку как IT-специалист' : 'Подать заявку как заказчик'}
        </button>
      </div>
      <p className="foot">
        Уже есть аккаунт? <button className="link" onClick={() => go('login')}>Войти</button>
      </p>
    </section>
  )
}
