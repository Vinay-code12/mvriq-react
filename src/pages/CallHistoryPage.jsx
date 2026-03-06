import { useState } from 'react'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import { Badge } from '../components/ui'
import { Select } from '../components/ui/Input'
import { SEED_AGENTS, CALL_HISTORY } from '../lib/data'

export default function CallHistoryPage() {
  const [filter, setFilter] = useState('')
  const rows = filter ? CALL_HISTORY.filter((c) => c.agent === filter) : CALL_HISTORY

  return (
    <div className="content-inner animate-fade-in">
      <h1 className="page-title">Call History</h1>
      <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginBottom: 24 }}>
        Browse and filter call logs for all your agents.
      </p>

      <Card style={{ overflow: 'hidden' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', maxWidth: 280 }}>
          <Select label="Filter by Agent" value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="">— All Agents —</option>
            {SEED_AGENTS.map((a) => <option key={a.id}>{a.name}</option>)}
          </Select>
        </div>
        <table className="app-table">
          <thead>
            <tr>
              {['Conversation ID', 'Agent Name', 'Status', 'Duration', 'Initiation Time', 'Actions'].map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr><td colSpan={6} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 32 }}>No calls found.</td></tr>
            ) : rows.map((r) => (
              <tr key={r.id}>
                <td className="mono" style={{ fontSize: 11.5 }}>{r.id}</td>
                <td style={{ fontWeight: 500 }}>{r.agent}</td>
                <td><Badge color={r.status === 'completed' ? 'success' : 'danger'}>{r.status}</Badge></td>
                <td>{r.duration}</td>
                <td style={{ color: 'var(--text-secondary)' }}>{r.time}</td>
                <td><Button variant="secondary" size="sm">View</Button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  )
}
