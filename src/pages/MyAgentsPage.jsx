import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Button, Badge, Toggle, Icon } from '../components/ui'
import Card from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import AgentDetailsPage from './AgentDetailsPage'
import { useAgents } from '../hooks/useAgents'

export default function MyAgentsPage() {
  const { agents, addAgent, toggleStatus, updateAgent } = useAgents()
  const [selected, setSelected] = useState(null)
  const [showCreate, setShowCreate] = useState(false)

  const { register, handleSubmit, reset, formState: { errors } } = useForm()

  // If an agent is selected, show its detail page
  if (selected) {
    const live = agents.find((a) => a.id === selected.id) || selected
    return (
      <AgentDetailsPage
        agent={live}
        onBack={() => setSelected(null)}
        onUpdate={updateAgent}
      />
    )
  }

  const onSubmit = ({ agentName }) => {
    addAgent(agentName.trim())
    reset()
    setShowCreate(false)
  }

  return (
    <div className="content-inner animate-fade-in">
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 className="page-title">My Agents</h1>
          <p style={{ fontSize: 13.5, color: 'var(--text-secondary)' }}>
            {agents.length} agent{agents.length !== 1 ? 's' : ''} configured
          </p>
        </div>
        <Button variant="primary" onClick={() => setShowCreate((v) => !v)}>
          <Icon name="plus" size={14} />
          {showCreate ? 'Cancel' : 'Create Agent'}
        </Button>
      </div>

    {/* Create form */}
{showCreate && (
  <div className="fixed inset-x-0 top-0 z-50 flex justify-center pt-8 pointer-events-none">
    <Card className="animate-slide-up pointer-events-auto" style={{ padding: 24, maxWidth: 480, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' }}>
      <div className="section-title" style={{ marginBottom: 16 }}>Create New Agent</div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Input
          label="Agent Name *"
          placeholder="Enter agent name…"
          error={errors.agentName?.message}
          {...register('agentName', { required: 'Agent name is required' })}
        />
        <Button type="submit" variant="primary">
          <Icon name="plus" size={13} />Create Agent
        </Button>
      </form>
    </Card>
  </div>
)}

      {/* Agents table */}
      <Card style={{ overflow: 'hidden' }}>
        <table className="app-table">
          <thead>
            <tr>
              {['Agent ID', 'Name', 'Language', 'Phone Numbers', 'Status', ''].map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {agents.map((ag) => (
              <tr
                key={ag.id}
                style={{ cursor: 'pointer' }}
                onClick={() => setSelected(ag)}
              >
                <td className="mono" style={{ fontSize: 11.5, color: 'var(--text-secondary)' }}>
                  {ag.id}
                </td>
                <td style={{ fontWeight: 500 }}>{ag.name}</td>
                <td>
                  <Badge color="accent">{ag.language.toUpperCase()}</Badge>
                </td>
                <td style={{ color: 'var(--text-secondary)' }}>{ag.phone}</td>
                <td onClick={(e) => e.stopPropagation()}>
                  <Toggle on={ag.status} onChange={() => toggleStatus(ag.id)} />
                </td>
                <td>
                  <span style={{ color: 'var(--accent)', fontSize: 13, fontWeight: 600 }}>
                    View →
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  )
}
