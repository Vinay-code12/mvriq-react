import { useState } from 'react'
import { cn } from '../utils/cn'
import { Icon, Badge } from '../components/ui'
import AgentKnowledge from '../components/agents/AgentKnowledge'
import FirstMessage from '../components/agents/FirstMessage'
import AgentPrompts from '../components/agents/AgentPrompts'

const TABS = [
  { id: 'knowledge',     label: 'Agents Knowledge' },
  { id: 'firstMessage',  label: 'First Message' },
  { id: 'prompts',       label: 'Agents Prompts' },
]

export default function AgentDetailsPage({ agent, onBack, onUpdate }) {
  const [tab, setTab] = useState('knowledge')

  return (
    <div className="content-inner animate-fade-in">
      {/* Breadcrumb */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20, fontSize: 13, color: 'var(--text-secondary)' }}>
        <span
          style={{ color: 'var(--accent)', cursor: 'pointer', fontWeight: 500 }}
          onClick={onBack}
        >
          My Agents
        </span>
        <Icon name="chevRight" size={14} />
        <span style={{ color: 'var(--text)', fontWeight: 500 }}>{agent.name}</span>
      </div>

      {/* Agent header card */}
      <div
        className="card"
        style={{
          padding: '18px 24px',
          display: 'flex', alignItems: 'center', gap: 16,
          borderRadius: '10px 10px 0 0',
          borderBottom: 'none',
          flexWrap: 'wrap',
        }}
      >
        <div
          className="logo-gradient"
          style={{
            width: 46, height: 46, borderRadius: 12,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontWeight: 800, fontSize: 18, flexShrink: 0,
          }}
        >
          {agent.name[0]?.toUpperCase()}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 17, fontWeight: 700, color: 'var(--text)' }}>{agent.name}</div>
          <div className="mono" style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 3 }}>
            {agent.id}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
          <Badge color="accent">{agent.language.toUpperCase()}</Badge>
          <Badge color={agent.status ? 'success' : 'danger'}>
            {agent.status ? 'Active' : 'Inactive'}
          </Badge>
          {agent.phone !== 'N/A' && (
            <Badge color="warning">📞 {agent.phone}</Badge>
          )}
        </div>
      </div>

      {/* Tabs + content */}
      <div
        className="card"
        style={{ borderRadius: '0 0 10px 10px', borderTop: 'none', overflow: 'hidden' }}
      >
        {/* Tab bar */}
        <div className="tab-bar">
          {TABS.map((tb) => (
            <button
              key={tb.id}
              className={cn('tab-btn', tab === tb.id && 'active')}
              onClick={() => setTab(tb.id)}
            >
              {tb.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div style={{ padding: 26 }} className="animate-slide-up" key={tab}>
          {tab === 'knowledge' && (
            <AgentKnowledge agent={agent} onUpdate={(patch) => onUpdate(agent.id, patch)} />
          )}
          {tab === 'firstMessage' && (
            <FirstMessage agent={agent} onUpdate={(patch) => onUpdate(agent.id, patch)} />
          )}
          {tab === 'prompts' && (
            <AgentPrompts agent={agent} onUpdate={(patch) => onUpdate(agent.id, patch)} />
          )}
        </div>
      </div>
    </div>
  )
}
