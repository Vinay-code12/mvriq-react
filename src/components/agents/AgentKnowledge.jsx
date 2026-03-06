import { useState, useRef, useCallback } from 'react'
import { useForm } from 'react-hook-form'
import { Button, Badge, Icon, Input, Textarea, Select } from '../ui'
import { useTheme } from '../../hooks/useTheme'
import { SEED_AGENTS } from '../../lib/data'

// ─── Modal Overlay Shell ──────────────────────────────────────────────────────
function Modal({ open, onClose, children }) {
  const { t } = useTheme()
  if (!open) return null
  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 1000,
        background: 'rgba(0,0,0,0.55)',
        backdropFilter: 'blur(6px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: 20,
        animation: 'fadeIn 0.15s ease-out',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: t.surface,
          border: `1px solid ${t.border}`,
          borderRadius: 16,
          width: '100%',
          maxWidth: 500,
          boxShadow: t.cardShadowHover,
          overflow: 'hidden',
          animation: 'slideUp 0.18s ease-out',
          color: t.text,
          fontFamily: "'Inter', -apple-system, sans-serif",
        }}
      >
        {children}
      </div>
    </div>
  )
}

// ── Modal header ──────────────────────────────────────────────────────────────
function ModalHeader({ iconEl, title, onClose }) {
  const { t } = useTheme()
  return (
    <div style={{
      padding: '22px 24px 18px',
      borderBottom: `1px solid ${t.borderLight}`,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 40, height: 40, borderRadius: 10,
            border: `1.5px solid ${t.border}`,
            background: t.surfaceHover,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}>
            {iconEl}
          </div>
          <span style={{ fontSize: 18, fontWeight: 700, color: t.text, letterSpacing: '-0.3px' }}>
            {title}
          </span>
        </div>
        <button
          onClick={onClose}
          style={{
            width: 32, height: 32, borderRadius: 8,
            border: `1px solid ${t.border}`,
            background: 'transparent', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: t.textSecondary, fontSize: 18, lineHeight: 1,
            transition: 'background 0.12s, border-color 0.12s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = t.surfaceHover
            e.currentTarget.style.borderColor = t.accent
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent'
            e.currentTarget.style.borderColor = t.border
          }}
        >
          ×
        </button>
      </div>
    </div>
  )
}

// ── Modal footer ──────────────────────────────────────────────────────────────
function ModalFooter({ onClose, onSubmit, submitLabel = 'Save' }) {
  const { t } = useTheme()
  return (
    <div style={{
      padding: '16px 24px 20px',
      borderTop: `1px solid ${t.borderLight}`,
      display: 'flex', justifyContent: 'flex-end', gap: 10,
    }}>
      <button
        type="button"
        onClick={onClose}
        style={{
          padding: '9px 18px', borderRadius: 8,
          border: `1px solid ${t.border}`,
          background: t.surface, color: t.textSecondary,
          fontWeight: 500, fontSize: 13.5,
          cursor: 'pointer', fontFamily: 'inherit',
          transition: 'background 0.12s, color 0.12s',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = t.surfaceHover
          e.currentTarget.style.color = t.text
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = t.surface
          e.currentTarget.style.color = t.textSecondary
        }}
      >
        Cancel
      </button>
      <button
        type="button"
        onClick={onSubmit}
        style={{
          padding: '9px 20px', borderRadius: 8, border: 'none',
          background: t.accent, color: '#fff',
          fontWeight: 600, fontSize: 13.5,
          cursor: 'pointer', fontFamily: 'inherit',
          transition: 'opacity 0.12s, transform 0.1s',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.opacity = '0.88'
          e.currentTarget.style.transform = 'translateY(-1px)'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.opacity = '1'
          e.currentTarget.style.transform = 'translateY(0)'
        }}
      >
        {submitLabel}
      </button>
    </div>
  )
}

// ── Field wrapper ─────────────────────────────────────────────────────────────
function Field({ label, error, children }) {
  const { t } = useTheme()
  return (
    <div>
      <label style={{
        display: 'block', fontSize: 13, fontWeight: 600,
        color: t.textSecondary, marginBottom: 6, letterSpacing: '0.01em',
      }}>
        {label}
      </label>
      {children}
      {error && (
        <p style={{ fontSize: 11.5, color: t.danger, marginTop: 5, display: 'flex', alignItems: 'center', gap: 4 }}>
          <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          {error}
        </p>
      )}
    </div>
  )
}

// ── Theme-aware input ─────────────────────────────────────────────────────────
function ThemedInput({ error, ...props }) {
  const { t } = useTheme()
  const [focused, setFocused] = useState(false)
  return (
    <input
      style={{
        width: '100%', padding: '10px 13px', borderRadius: 8,
        border: `1.5px solid ${error ? t.danger : focused ? t.accent : t.border}`,
        fontSize: 13.5, color: t.text, outline: 'none',
        background: t.surfaceHover, boxSizing: 'border-box',
        fontFamily: 'inherit', transition: 'border-color 0.15s',
      }}
      onFocus={(e) => { setFocused(true); props.onFocus?.(e) }}
      onBlur={(e)  => { setFocused(false); props.onBlur?.(e) }}
      {...props}
    />
  )
}

// ── Theme-aware textarea ──────────────────────────────────────────────────────
function ThemedTextarea({ error, ...props }) {
  const { t } = useTheme()
  const [focused, setFocused] = useState(false)
  return (
    <textarea
      style={{
        width: '100%', padding: '10px 13px', borderRadius: 8,
        border: `1.5px solid ${error ? t.danger : focused ? t.accent : t.border}`,
        fontSize: 13.5, color: t.text, outline: 'none',
        background: t.surfaceHover, boxSizing: 'border-box',
        fontFamily: 'inherit', lineHeight: 1.65,
        resize: 'vertical', minHeight: 120,
        transition: 'border-color 0.15s',
      }}
      onFocus={(e) => { setFocused(true); props.onFocus?.(e) }}
      onBlur={(e)  => { setFocused(false); props.onBlur?.(e) }}
      {...props}
    />
  )
}

// ── Theme-aware select ────────────────────────────────────────────────────────
function ThemedSelect({ error, children, ...props }) {
  const { t } = useTheme()
  const [focused, setFocused] = useState(false)
  return (
    <select
      style={{
        width: '100%', padding: '10px 13px', borderRadius: 8,
        border: `1.5px solid ${error ? t.danger : focused ? t.accent : t.border}`,
        fontSize: 13.5, color: props.value === '' ? t.textMuted : t.text,
        outline: 'none', background: t.surfaceHover,
        boxSizing: 'border-box', fontFamily: 'inherit',
        cursor: 'pointer', transition: 'border-color 0.15s',
        appearance: 'none',
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%236b7280' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'right 13px center',
        paddingRight: 36,
      }}
      onFocus={(e) => { setFocused(true); props.onFocus?.(e) }}
      onBlur={(e)  => { setFocused(false); props.onBlur?.(e) }}
      {...props}
    >
      {children}
    </select>
  )
}

// ── Agent options from SEED_AGENTS ────────────────────────────────────────────
function AgentOptions() {
  return (
    <>
      <option value="">Select an agent…</option>
      {SEED_AGENTS.map((a) => (
        <option key={a.id} value={a.id}>{a.name}</option>
      ))}
    </>
  )
}

// ─── ADD URL MODAL — Fields: File Name · URL · Select Agent ──────────────────
function AddURLModal({ open, onClose, onAdd }) {
  const { t } = useTheme()
  const { register, handleSubmit, reset, watch, formState: { errors } } = useForm({
    defaultValues: { fileName: '', url: '', agentId: '' },
  })

  const close = () => { reset(); onClose() }

  const onSubmit = (data) => {
    onAdd({
      name: data.fileName.trim(),
      url: data.url.trim(),
      agentId: data.agentId,
      type: 'URL',
      mode: 'Auto',
    })
    close()
  }

  return (
    <Modal open={open} onClose={close}>
      <ModalHeader
        iconEl={
          <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke={t.accent} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="2" y1="12" x2="22" y2="12" />
            <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
          </svg>
        }
        title="Add URL"
        onClose={close}
      />

      <div style={{ padding: '22px 24px', display: 'flex', flexDirection: 'column', gap: 18 }}>
        <Field label="File Name" error={errors.fileName?.message}>
          <ThemedInput
            placeholder="e.g. Product Documentation"
            error={errors.fileName?.message}
            {...register('fileName', { required: 'File name is required' })}
          />
        </Field>

        <Field label="URL" error={errors.url?.message}>
          <ThemedInput
            placeholder="https://example.com/page"
            type="url"
            error={errors.url?.message}
            {...register('url', {
              required: 'URL is required',
              pattern: { value: /^https?:\/\/.+/, message: 'Must start with https://' },
            })}
          />
        </Field>

        <Field label="Select Agent" error={errors.agentId?.message}>
          <ThemedSelect
            value={watch('agentId')}
            error={errors.agentId?.message}
            {...register('agentId', { required: 'Please select an agent' })}
          >
            <AgentOptions />
          </ThemedSelect>
        </Field>
      </div>

      <ModalFooter onClose={close} onSubmit={handleSubmit(onSubmit)} submitLabel="Add URL" />
    </Modal>
  )
}

// ─── ADD TEXT MODAL — Fields: File Name · Text Area · Select Agent ────────────
function AddTextModal({ open, onClose, onAdd }) {
  const { t } = useTheme()
  const { register, handleSubmit, reset, watch, formState: { errors } } = useForm({
    defaultValues: { fileName: '', textContent: '', agentId: '' },
  })

  const close = () => { reset(); onClose() }

  const onSubmit = (data) => {
    onAdd({
      name: data.fileName.trim(),
      content: data.textContent,
      agentId: data.agentId,
      type: 'Text',
      mode: 'Auto',
    })
    close()
  }

  return (
    <Modal open={open} onClose={close}>
      <ModalHeader
        iconEl={
          <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke={t.accent} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 21H7a2 2 0 01-2-2V5a2 2 0 012-2h7l5 5v11a2 2 0 01-2 2z" />
            <line x1="9" y1="9" x2="15" y2="9" />
            <line x1="9" y1="13" x2="15" y2="13" />
            <line x1="9" y1="17" x2="12" y2="17" />
          </svg>
        }
        title="Add Text"
        onClose={close}
      />

      <div style={{ padding: '22px 24px', display: 'flex', flexDirection: 'column', gap: 18 }}>
        <Field label="File Name" error={errors.fileName?.message}>
          <ThemedInput
            placeholder="e.g. FAQs, Policies, Custom Script"
            error={errors.fileName?.message}
            {...register('fileName', { required: 'File name is required' })}
          />
        </Field>

        <Field label="Text Content" error={errors.textContent?.message}>
          <ThemedTextarea
            placeholder="Paste or type your knowledge content here…"
            rows={5}
            error={errors.textContent?.message}
            {...register('textContent', { required: 'Content is required' })}
          />
        </Field>

        <Field label="Select Agent" error={errors.agentId?.message}>
          <ThemedSelect
            value={watch('agentId')}
            error={errors.agentId?.message}
            {...register('agentId', { required: 'Please select an agent' })}
          >
            <AgentOptions />
          </ThemedSelect>
        </Field>
      </div>

      <ModalFooter onClose={close} onSubmit={handleSubmit(onSubmit)} submitLabel="Add Text" />
    </Modal>
  )
}

// ─── ADD FILE MODAL — Fields: File Name · File Upload · Select Agent ──────────
const ALLOWED_TYPES  = ['.pdf', '.doc', '.docx', '.csv']
const ALLOWED_ACCEPT = '.pdf,.doc,.docx,.csv'
const ALLOWED_LABELS = ['pdf', 'word', 'csv']

function AddFileModal({ open, onClose, onAdd }) {
  const { t } = useTheme()
  const [dragOver, setDragOver]     = useState(false)
  const [picked, setPicked]         = useState(null)
  const [fileError, setFileError]   = useState('')
  const inputRef = useRef()

  const { register, handleSubmit, reset, watch, formState: { errors } } = useForm({
    defaultValues: { fileName: '', agentId: '' },
  })

  const validateAndPick = (file) => {
    if (!file) return
    const ext = '.' + file.name.split('.').pop().toLowerCase()
    if (!ALLOWED_TYPES.includes(ext)) {
      setFileError(`Only ${ALLOWED_LABELS.join(', ')} files are allowed`)
      return
    }
    setFileError('')
    setPicked(file)
  }

  const handleDrop = useCallback((e) => {
    e.preventDefault(); setDragOver(false)
    validateAndPick(e.dataTransfer.files[0])
  }, [])

  const close = () => { setPicked(null); setFileError(''); setDragOver(false); reset(); onClose() }

  const onSubmit = (data) => {
    if (!picked) { setFileError('Please select a file'); return }
    onAdd({
      name: data.fileName.trim() || picked.name,
      agentId: data.agentId,
      type: 'File',
      mode: 'Auto',
    })
    close()
  }

  return (
    <Modal open={open} onClose={close}>
      <ModalHeader
        iconEl={
          <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke={t.accent} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="12" y1="18" x2="12" y2="12" />
            <polyline points="9 15 12 12 15 15" />
          </svg>
        }
        title="Add File"
        onClose={close}
      />

      <div style={{ padding: '22px 24px', display: 'flex', flexDirection: 'column', gap: 18 }}>
        {/* Field 1: File Name */}
        <Field label="File Name" error={errors.fileName?.message}>
          <ThemedInput
            placeholder={picked ? picked.name : 'e.g. Product Brochure'}
            error={errors.fileName?.message}
            {...register('fileName')}
          />
        </Field>

        {/* Field 2: Upload */}
        <Field label="Upload File" error={fileError}>
          <div
            role="button"
            tabIndex={0}
            onClick={() => inputRef.current?.click()}
            onDrop={handleDrop}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
            onDragLeave={() => setDragOver(false)}
            onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
            style={{
              border: `2px dashed ${fileError ? t.danger : dragOver ? t.accent : picked ? t.success : t.border}`,
              borderRadius: 10,
              padding: '24px 20px',
              background: dragOver ? t.accentLight : picked ? t.successLight : t.surfaceHover,
              cursor: 'pointer', textAlign: 'center',
              transition: 'all 0.18s', outline: 'none',
            }}
          >
            <input
              ref={inputRef}
              type="file"
              accept={ALLOWED_ACCEPT}
              style={{ display: 'none' }}
              onChange={(e) => { validateAndPick(e.target.files[0]); e.target.value = '' }}
            />

            {picked ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, justifyContent: 'center' }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 10, background: t.successLight,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  border: `1px solid ${t.success}30`,
                }}>
                  <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke={t.success} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </div>
                <div style={{ textAlign: 'left', minWidth: 0 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 600, color: t.success, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 280 }}>
                    {picked.name}
                  </div>
                  <div style={{ fontSize: 12, color: t.textMuted, marginTop: 2 }}>
                    {(picked.size / 1024).toFixed(1)} KB · Click to replace
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div style={{
                  width: 44, height: 44, borderRadius: 10, background: t.accentLight,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px',
                }}>
                  <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke={t.accent} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" y1="3" x2="12" y2="15" />
                  </svg>
                </div>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: t.text, marginBottom: 4 }}>
                  Click to browse or drag & drop
                </div>
                <div style={{ fontSize: 12.5, color: t.textMuted, marginBottom: 12 }}>
                  Max file size 21 MB
                </div>
                <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
                  {ALLOWED_LABELS.map((lbl) => (
                    <span key={lbl} style={{
                      fontSize: 11.5, padding: '3px 10px', borderRadius: 99,
                      border: `1.5px solid ${t.border}`,
                      color: t.textSecondary, background: t.surface, fontWeight: 500,
                    }}>
                      .{lbl}
                    </span>
                  ))}
                </div>
              </>
            )}
          </div>
        </Field>

        {/* Field 3: Select Agent */}
        <Field label="Select Agent" error={errors.agentId?.message}>
          <ThemedSelect
            value={watch('agentId')}
            error={errors.agentId?.message}
            {...register('agentId', { required: 'Please select an agent' })}
          >
            <AgentOptions />
          </ThemedSelect>
        </Field>
      </div>

      <ModalFooter onClose={close} onSubmit={handleSubmit(onSubmit)} submitLabel="Add File" />
    </Modal>
  )
}

// ─── MAIN EXPORT ──────────────────────────────────────────────────────────────
export default function AgentKnowledge({ agent, onUpdate }) {
  const [knowledge, setKnowledge] = useState(agent.knowledge || [])
  const [modal, setModal] = useState(null) // 'url' | 'text' | 'file' | null

  const addItem = (item) => {
    const next = [...knowledge, { id: Date.now(), ...item }]
    setKnowledge(next)
    onUpdate?.({ knowledge: next })
  }

  const remove = (id) => {
    const next = knowledge.filter((k) => k.id !== id)
    setKnowledge(next)
    onUpdate?.({ knowledge: next })
  }

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 22, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <div className="section-title">Knowledge Base</div>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 3 }}>
            Upload documents, URLs or text to power your agent's responses.
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <Button variant="secondary" onClick={() => setModal('url')}>
            <Icon name="link" size={13} />Add URL
          </Button>
          <Button variant="secondary" onClick={() => setModal('text')}>
            <Icon name="text" size={13} />Add Text
          </Button>
          <Button variant="primary" onClick={() => setModal('file')}>
            <Icon name="upload" size={13} />Add File
          </Button>
        </div>
      </div>

      {/* Table or empty state */}
      {knowledge.length === 0 ? (
        <div
          className="empty-state"
          onClick={() => setModal('file')}
          style={{ cursor: 'pointer' }}
        >
          <Icon name="upload" size={32} style={{ opacity: 0.35, marginBottom: 10 }} />
          <div style={{ fontSize: 14, marginBottom: 4 }}>No knowledge sources yet</div>
          <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
            Click to upload a file, or use the buttons above
          </div>
        </div>
      ) : (
        <div style={{ overflow: 'hidden', borderRadius: 8, border: '1px solid var(--border)' }}>
          <table className="app-table">
            <thead>
              <tr>
                {['Knowledge Name', 'Type', 'Usage Mode', 'Actions'].map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {knowledge.map((k) => (
                <tr key={k.id}>
                  <td style={{ fontWeight: 500 }}>{k.name}</td>
                  <td><Badge color="accent">{k.type}</Badge></td>
                  <td style={{ color: 'var(--text-secondary)' }}>{k.mode}</td>
                  <td>
                    <Button variant="danger" size="sm" onClick={() => remove(k.id)}>
                      <Icon name="trash" size={12} />Remove
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modals */}
      <AddURLModal  open={modal === 'url'}  onClose={() => setModal(null)} onAdd={addItem} />
      <AddTextModal open={modal === 'text'} onClose={() => setModal(null)} onAdd={addItem} />
      <AddFileModal open={modal === 'file'} onClose={() => setModal(null)} onAdd={addItem} />
    </div>
  )
}
