import { useState } from 'react'
import Card from '../components/ui/Card'

const DAYS  = ['SUN','MON','TUE','WED','THU','FRI','SAT']
const TIMES = ['9:00am','9:30am','10:00am','10:30am','11:00am','11:30am','12:00pm','12:30pm','1:00pm','1:30pm','2:00pm','2:30pm']

export default function MeetingsPage() {
  const [sel, setSel] = useState(6)
  const dates = Array.from({ length: 31 }, (_, i) => i + 1)

  return (
    <div className="content-inner animate-fade-in">
      <h1 className="page-title">My Calendar</h1>
      <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginBottom: 24 }}>
        View and manage scheduled meetings for your agents.
      </p>

      <Card style={{ padding: 24, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
        {/* Calendar */}
        <div>
          <div style={{ marginBottom: 18 }}>
            <div style={{ fontWeight: 700, color: 'var(--text)', fontSize: 15 }}>Jesse College</div>
            <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 3 }}>
              ⏱ 30m &nbsp;·&nbsp; 📹 Cal Video &nbsp;·&nbsp; 🌐 Asia/Kolkata
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <span style={{ fontWeight: 600, color: 'var(--text)' }}>March 2026</span>
            <div style={{ display: 'flex', gap: 6 }}>
              {['‹', '›'].map((a) => (
                <button key={a} className="btn btn-ghost btn-sm" style={{ padding: '4px 10px' }}>{a}</button>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 3, marginBottom: 6 }}>
            {DAYS.map((d) => (
              <div key={d} style={{ textAlign: 'center', fontSize: 10.5, color: 'var(--text-muted)', fontWeight: 600, padding: '3px 0' }}>{d}</div>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 3 }}>
            {dates.map((d) => (
              <div
                key={d}
                onClick={() => setSel(d)}
                style={{
                  textAlign: 'center', padding: '7px 0', borderRadius: 8,
                  cursor: 'pointer', fontSize: 13,
                  background: sel === d ? 'var(--accent)' : 'transparent',
                  color: sel === d ? '#fff' : 'var(--text)',
                  fontWeight: sel === d ? 700 : 400,
                  transition: 'all 0.12s',
                }}
              >{d}</div>
            ))}
          </div>
        </div>

        {/* Time slots */}
        <div>
          <div style={{ fontWeight: 600, color: 'var(--text)', marginBottom: 14, fontSize: 14 }}>
            Thu {String(sel).padStart(2, '0')} — March 2026
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, maxHeight: 360, overflowY: 'auto' }}>
            {TIMES.map((ti) => (
              <div
                key={ti}
                style={{
                  padding: '10px 14px', borderRadius: 8,
                  background: 'var(--surface-hover)',
                  fontSize: 13, color: 'var(--text-secondary)',
                  cursor: 'pointer', border: '1px solid transparent',
                  transition: 'all 0.12s',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)' }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'transparent'; e.currentTarget.style.color = 'var(--text-secondary)' }}
              >
                {ti}
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  )
}
