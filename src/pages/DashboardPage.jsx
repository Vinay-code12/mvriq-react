import { StatCard, Badge } from '../components/ui'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import { CALL_HISTORY } from '../lib/data'

export default function DashboardPage() {
  return (
    <div className="content-inner animate-fade-in">
      {/* Page header */}
      <div style={{ marginBottom: 26 }}>
        <h1 className="page-title">Dashboard</h1>
        <p style={{ fontSize: 13.5, color: 'var(--text-secondary)' }}>
          Welcome back, Suhasini! Here's what's happening with your agents.
        </p>
      </div>

      {/* Stats grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 16, marginBottom: 24 }}>
        <StatCard iconName="call"     label="Total Calls"     value="0"  color="#6366F1" />
        <StatCard iconName="agents"   label="Total Agents"    value="5"  color="#10B981" />
        <StatCard iconName="activity" label="Today's Calls"   value="0"  color="#F59E0B" />
        <StatCard iconName="trendUp"  label="Positive Leads"  value="0"  color="#EF4444" />
      </div>

      {/* Middle row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.65fr', gap: 20, marginBottom: 24 }}>
        {/* Calls Target */}
        <Card>
          <div style={{ padding: '20px 22px' }}>
            <div className="section-title" style={{ marginBottom: 18 }}>Total Calls Target</div>
            <div style={{ textAlign: 'center', padding: '12px 0 18px' }}>
              <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginBottom: 4 }}>Total Leads</div>
              <div style={{ fontSize: 44, fontWeight: 800, color: 'var(--text)', lineHeight: 1 }}>0</div>
              <p style={{ fontSize: 12, color: 'var(--text-muted)', maxWidth: 190, margin: '10px auto 0', lineHeight: 1.6 }}>
                Leads are calls assigned to agents. Below data shows the lead reach analytics.
              </p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', paddingTop: 16, borderTop: '1px solid var(--border)' }}>
              {['Target', 'Reached', 'Pending'].map((l) => (
                <div key={l} style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 11.5, color: 'var(--text-secondary)', marginBottom: 3 }}>{l}</div>
                  <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--text)' }}>0</div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Credits */}
        <Card>
          <div style={{ padding: '20px 22px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <div className="section-title">Credits Analytics</div>
              <Button variant="primary" size="sm">Get Credits</Button>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
              {/* Donut */}
              <div className="donut-wrap" style={{ flexShrink: 0 }}>
                <svg width={96} height={96} viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="38" fill="none" stroke="var(--border)" strokeWidth="12" />
                  <circle cx="50" cy="50" r="38" fill="none" stroke="var(--accent)" strokeWidth="12"
                    strokeDasharray="239" strokeDashoffset="8" strokeLinecap="round"
                    transform="rotate(-90 50 50)" />
                </svg>
                <div className="donut-label">1984%</div>
              </div>

              <div style={{ flex: 1 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 16 }}>
                  {[['Total Credits', '10,000'], ['Used Credits', '198,437'], ['Remaining', '0']].map(([l, v]) => (
                    <div key={l}>
                      <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginBottom: 2 }}>{l}</div>
                      <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--text)' }}>{v}</div>
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <Button variant="primary" size="sm">Buy More</Button>
                  <Button variant="ghost" size="sm">Support</Button>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Recent calls */}
      <Card>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
          <div className="section-title">Recent Call Activity</div>
        </div>
        <div style={{ overflow: 'hidden' }}>
          <table className="app-table">
            <thead>
              <tr>
                {['Agent', 'Status', 'Duration', 'Time'].map((h) => <th key={h}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {CALL_HISTORY.map((r) => (
                <tr key={r.id}>
                  <td style={{ fontWeight: 500 }}>{r.agent}</td>
                  <td>
                    <Badge color={r.status === 'completed' ? 'success' : 'danger'}>{r.status}</Badge>
                  </td>
                  <td>{r.duration}</td>
                  <td style={{ color: 'var(--text-secondary)' }}>{r.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
