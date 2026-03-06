import { useState } from 'react'
import Card from '../components/ui/Card'
import { Select } from '../components/ui/Input'
import { SEED_AGENTS } from '../lib/data'

export default function EmailsPage() {
  const [agent, setAgent] = useState('')

  return (
    <div className="content-inner animate-fade-in">
      <h1 className="page-title">Agent Emails</h1>
      <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginBottom: 24 }}>
        View emails sent by your agents to leads.
      </p>

      <Card style={{ overflow: 'hidden' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', maxWidth: 280 }}>
          <Select label="Select Agent" value={agent} onChange={(e) => setAgent(e.target.value)}>
            <option value="">— Select Agent —</option>
            {SEED_AGENTS.map((a) => <option key={a.id}>{a.name}</option>)}
          </Select>
        </div>
        <table className="app-table">
          <thead>
            <tr>{['Recipient', 'Subject', 'Body Preview', 'Sent At', 'Action'].map((h) => <th key={h}>{h}</th>)}</tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={5} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 36 }}>
                {agent ? 'No emails found for this agent.' : 'Please select an agent to view emails.'}
              </td>
            </tr>
          </tbody>
        </table>
      </Card>
    </div>
  )
}
