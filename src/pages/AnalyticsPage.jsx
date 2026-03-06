import { useState } from 'react'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import { Icon } from '../components/ui'
import { Select } from '../components/ui/Input'
import { SEED_AGENTS } from '../lib/data'

export default function AnalyticsPage() {
  const [agent, setAgent] = useState('')

  return (
    <div className="content-inner animate-fade-in">
      <h1 className="page-title">Agent Call Analysis</h1>
      <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginBottom: 24 }}>
        Select an agent to view detailed call performance analytics.
      </p>

      <Card style={{ padding: 24 }}>
        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-end', marginBottom: 22, flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: 240, maxWidth: 320 }}>
            <Select label="Filter by Agent" value={agent} onChange={(e) => setAgent(e.target.value)}>
              <option value="">— Select the Agent —</option>
              {SEED_AGENTS.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
            </Select>
          </div>
          <Button variant="success" style={{ marginBottom: 14 }}>
            <Icon name="leads" size={13} />Export Excel
          </Button>
        </div>

        {!agent ? (
          <div className="info-box">
            Please select the agent to view call data.
          </div>
        ) : (
          <div className="empty-state">
            <Icon name="activity" size={30} style={{ opacity: 0.3, marginBottom: 10 }} />
            <div>No call data available for this agent yet.</div>
          </div>
        )}
      </Card>
    </div>
  )
}
