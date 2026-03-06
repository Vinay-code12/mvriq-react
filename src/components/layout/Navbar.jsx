import { useState } from 'react'
import { Icon } from '../ui'
import Card from '../ui/Card'

export default function Navbar({ dark, toggleTheme, sideOpen, setSideOpen }) {
  const [notifOpen, setNotifOpen] = useState(false)
  const [search, setSearch] = useState('')

  return (
    <header
      className="navbar"
      style={{ left: sideOpen ? 'var(--sidebar-width)' : 0 }}
    >
      {/* Left */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <button
          className="btn btn-ghost btn-icon"
          onClick={() => setSideOpen((v) => !v)}
          aria-label="Toggle sidebar"
        >
          <Icon name="menu" size={18} />
        </button>

        <div className="search-wrap" style={{ display: 'flex', alignItems: 'center' }}>
          <span className="search-icon">
            <Icon name="search" size={14} />
          </span>
          <input
            className="app-input"
            style={{ width: 260, paddingLeft: 32, fontSize: 13 }}
            placeholder="Search agents, calls…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Right */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {/* Theme toggle */}
        <button
          className="btn btn-ghost btn-sm"
          onClick={toggleTheme}
          style={{ display: 'flex', alignItems: 'center', gap: 6 }}
        >
          <Icon name={dark ? 'sun' : 'moon'} size={14} />
          {dark ? 'Light' : 'Dark'}
        </button>

        {/* Notifications */}
        <div style={{ position: 'relative' }}>
          <button
            className="btn btn-ghost btn-icon"
            onClick={() => setNotifOpen((v) => !v)}
            style={{ position: 'relative' }}
          >
            <Icon name="bell" size={16} />
            <span className="notif-dot" />
          </button>

          {notifOpen && (
            <div
              className="card animate-fade-in"
              style={{ position: 'absolute', right: 0, top: 'calc(100% + 8px)', width: 280, zIndex: 200 }}
            >
              <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>
                Notifications
              </div>
              <div style={{ padding: '14px 16px', fontSize: 13, color: 'var(--text-secondary)' }}>
                No new notifications
              </div>
            </div>
          )}
        </div>

        {/* Avatar */}
        <div
          className="logo-gradient"
          style={{
            width: 32, height: 32, borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontWeight: 700, fontSize: 13, cursor: 'pointer', flexShrink: 0,
          }}
        >S</div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginLeft: 2 }}>
          <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)' }}>Suhasini</span>
          <Icon name="chevDown" size={14} style={{ color: 'var(--text-muted)' }} />
        </div>
      </div>
    </header>
  )
}
