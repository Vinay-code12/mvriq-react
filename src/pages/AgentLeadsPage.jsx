import { useState } from 'react'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import { Badge } from '../components/ui'
import { Select } from '../components/ui/Input'
import { SEED_AGENTS } from '../lib/data'

export default function AgentLeadsPage() {
  const [agent, setAgent] = useState('')

  return (
    <div className="content-inner animate-fade-in">
      <h1 className="page-title">Agent Leads</h1>
      <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginBottom: 24 }}>
        View and analyze lead data captured by your agents.
      </p>

      <Card style={{ padding: 24 }}>
        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-end', marginBottom: 20, flexWrap: 'wrap' }}>
          <div style={{ minWidth: 240, maxWidth: 320 }}>
            <Select label="Select Agent" value={agent} onChange={(e) => setAgent(e.target.value)}>
              <option value="">— Select the Agent —</option>
              {SEED_AGENTS.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
            </Select>
          </div>
          <Button variant="success" style={{ marginBottom: 14 }}>Export Excel</Button>
        </div>

        {!agent ? (
          <div className="info-box">Please select the agent to view call data.</div>
        ) : (
          <div className="empty-state">No lead data available for this agent yet.</div>
        )}
      </Card>
    </div>
  )
}
