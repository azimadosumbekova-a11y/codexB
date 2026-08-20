export default function RoleCard({ role, icon, title, subtitle, selected, onSelect }) {
  return (
    <div
      className={`role-card${selected ? ' sel' : ''}`}
      data-role={role}
      role="button"
      tabIndex="0"
      aria-pressed={selected}
      onClick={() => onSelect(role)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect(role)
        }
      }}
    >
      <div className="rc-top">
        <span className="rc-ico">{icon}</span>
        <span className="radio" />
      </div>
      <div className="rc-t1">{title}</div>
      <div className="rc-t2">{subtitle}</div>
    </div>
  )
}
