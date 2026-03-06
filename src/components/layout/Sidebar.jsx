import { cn } from '../../utils/cn'
import { Icon } from '../ui'
import Logo from './Logo'

const NAV_ITEMS = [
  { id: 'dashboard',    icon: 'dashboard',    label: 'Dashboards' },
  { id: 'agents',       icon: 'agents',       label: 'My Agents' },
  { id: 'analytics',   icon: 'analytics',    label: 'Analytics' },
  { id: 'phone',        icon: 'phone',        label: 'Phone Numbers' },
  { id: 'leads',        icon: 'leads',        label: 'Leads' },
  { id: 'calls',        icon: 'call',         label: 'Call History' },
  { id: 'meetings',     icon: 'calendar',     label: 'Meetings Scheduled' },
  { id: 'emails',       icon: 'email',        label: 'Emails' },
  { id: 'whatsapp',     icon: 'whatsapp',     label: 'Whatsapp Messages' },
  { id: 'widgets',      icon: 'widget',       label: 'Widgets' },
  { id: 'agentleads',   icon: 'agentLeads',   label: 'Agent Leads' },
  { id: 'integrations', icon: 'integration',  label: 'Integrations' },
  { id: 'settings',     icon: 'settings',     label: 'Settings' },
]

function NavItem({ item, active, onClick }) {
  return (
    <div
      className={cn('nav-item', active && 'active')}
      onClick={() => onClick(item.id)}
    >
      <Icon name={item.icon} size={16} />
      <span>{item.label}</span>
    </div>
  )
}

export default function Sidebar({ page, setPage, open }) {
  return (
    <aside className={cn('sidebar', !open && 'sidebar-closed')}>
      {/* Logo */}
      <div style={{ padding: '18px 18px 14px', borderBottom: '1px solid var(--border-light)' }}>
        <Logo />
      </div>

      {/* Navigation */}
      <nav style={{ flex: 1, overflowY: 'auto', padding: '8px 0' }}>
        {NAV_ITEMS.map((item) => (
          <NavItem key={item.id} item={item} active={page === item.id} onClick={setPage} />
        ))}
      </nav>

      {/* User profile */}
      <div style={{
        borderTop: '1px solid var(--border-light)',
        padding: '14px 16px',
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <div
          className="logo-gradient"
          style={{
            width: 32, height: 32, borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontWeight: 700, fontSize: 13, flexShrink: 0,
          }}
        >S</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            Suhasini
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Pro Plan</div>
        </div>
        <Icon name="logOut" size={15} style={{ color: 'var(--text-muted)', cursor: 'pointer', flexShrink: 0 }} />
      </div>
    </aside>
  )
}
