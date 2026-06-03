'use client'
import { useState } from 'react'
import { projects } from '@/lib/data'
import type { Project } from '@/lib/types'

const PROJECT_GRADIENTS = [
  'linear-gradient(135deg, #F26722 0%, #C2480C 100%)',
  'linear-gradient(135deg, #119C6A 0%, #0D8058 100%)',
  'linear-gradient(135deg, #3B7DD8 0%, #2563C4 100%)',
  'linear-gradient(135deg, #7C5CE0 0%, #6040C8 100%)',
  'linear-gradient(135deg, #11A8A0 0%, #0D8A82 100%)',
]

export default function ProjectsPage() {
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('')
  const [cityFilter, setCityFilter] = useState('')
  const [menuOpen, setMenuOpen] = useState<string | null>(null)
  const [editModal, setEditModal] = useState<Project | null>(null)
  const [editStep, setEditStep] = useState(1)

  const filtered = projects.filter(p => {
    if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false
    if (typeFilter && p.type !== typeFilter) return false
    if (cityFilter && p.city !== cityFilter) return false
    return true
  })

  const kpis = [
    { label: 'Active Projects', value: '5', delta: '+1 this year', icon: '🏗', color: 'var(--brand-soft)', iconColor: 'var(--brand)' },
    { label: 'Lead Inquiries', value: '4,740', delta: '+12.4% MoM', icon: '👤', color: '#E8F0FB', iconColor: '#3B7DD8' },
    { label: 'Project Views', value: '38,240', delta: '+8.2% this month', icon: '👁', color: '#E4F6EE', iconColor: '#119C6A' },
    { label: 'User Clicks', value: '12,560', delta: '+5.6% last week', icon: '🖱', color: '#EEEAFB', iconColor: '#7C5CE0' },
  ]

  return (
    <div className="page-inner">
      {/* Compact Hero */}
      <div style={{
        background: 'var(--surface)',
        border: '1px solid var(--line)',
        borderRadius: 'var(--r-xl)',
        padding: '28px 32px',
        marginBottom: 24,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        boxShadow: 'var(--shadow-sm)',
      }}>
        <div>
          <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 20, fontWeight: 700, color: 'var(--ink)', marginBottom: 4 }}>
            Manage and Grow Your Project Portfolio
          </div>
          <div style={{ fontSize: 13.5, color: 'var(--ink-3)', maxWidth: 480 }}>
            Track performance, manage listings, and drive leads across all your real estate projects from one place.
          </div>
        </div>
        <button className="btn btn-primary">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          Add New Project
        </button>
      </div>

      {/* KPI Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
        {kpis.map(k => (
          <div className="kpi" key={k.label}>
            <div className="kpi-top">
              <div>
                <div className="kpi-label">{k.label}</div>
                <div className="kpi-val">{k.value}</div>
              </div>
              <div style={{ width: 42, height: 42, background: k.color, borderRadius: 'var(--r-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>
                {k.icon}
              </div>
            </div>
            <div className="kpi-foot">
              <span style={{ color: 'var(--pos)', fontWeight: 600 }}>↑</span>
              <span>{k.delta}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 20, alignItems: 'center' }}>
        <div className="search-wrap" style={{ flex: 1, maxWidth: 320 }}>
          <span className="search-icon">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
          </span>
          <input
            className="field-input"
            style={{ width: '100%' }}
            placeholder="Search projects..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <select className="field-select" value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
          <option value="">All Types</option>
          {['Residential High-Rise', 'Premium Villas & Plots', 'Luxury Apartments', 'Mixed-Use Residential', 'Integrated Township'].map(t => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
        <select className="field-select" value={cityFilter} onChange={e => setCityFilter(e.target.value)}>
          <option value="">All Cities</option>
          <option value="Ahmedabad">Ahmedabad</option>
          <option value="Gandhinagar">Gandhinagar</option>
        </select>
        <span style={{ fontSize: 12, color: 'var(--ink-3)', marginLeft: 8 }}>{filtered.length} projects</span>
      </div>

      {/* Cards Grid */}
      <div className="pcard-grid">
        {filtered.map((p, idx) => (
          <div key={p.id} className="pcard">
            {/* Cover */}
            <div className="pcard-cover" style={{ background: PROJECT_GRADIENTS[idx % PROJECT_GRADIENTS.length] }}>
              <div style={{
                position: 'absolute', inset: 0,
                background: 'rgba(0,0,0,0.2)',
                backgroundImage: 'repeating-linear-gradient(45deg, rgba(255,255,255,.03) 0px, rgba(255,255,255,.03) 1px, transparent 0, transparent 50%)',
                backgroundSize: '20px 20px',
              }} />
              <div className="pcard-cover-label">
                <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 4 }}>{p.name}</div>
                <div style={{ fontSize: 12, fontWeight: 400, opacity: 0.9 }}>{p.area}, {p.city}</div>
              </div>
              <span className="badge b-pos" style={{ position: 'absolute', top: 12, right: 12, background: 'rgba(255,255,255,0.15)', color: '#fff', border: '1px solid rgba(255,255,255,0.3)' }}>
                Active
              </span>
            </div>

            {/* Body */}
            <div className="pcard-body">
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
                <span className="badge b-neutral">{p.type}</span>
                <span className="badge b-brand">{p.config}</span>
              </div>
              <div className="pcard-stats">
                {[
                  { label: 'Total Views', value: (p.kpis.visits * 12).toLocaleString() },
                  { label: 'Lead Inquiries', value: p.kpis.leads.toLocaleString() },
                  { label: 'Shortlisted', value: Math.round(p.kpis.leads * 0.14).toString() },
                  { label: 'Brochures', value: Math.round(p.kpis.leads * 0.38).toString() },
                ].map(s => (
                  <div key={s.label}>
                    <div className="pcard-stat-label">{s.label}</div>
                    <div className="pcard-stat-val">{s.value}</div>
                  </div>
                ))}
              </div>
              <div style={{ fontSize: 12, color: 'var(--ink-3)', marginBottom: 4 }}>
                <strong style={{ color: 'var(--pos)' }}>{p.soldUnits}</strong> sold of {p.totalUnits} units · possession {p.possession}
              </div>
              <div style={{ height: 4, borderRadius: 99, background: 'var(--bg-2)', overflow: 'hidden', marginBottom: 0 }}>
                <div style={{ height: '100%', width: `${(p.soldUnits / p.totalUnits) * 100}%`, background: 'var(--brand)', borderRadius: 99 }} />
              </div>
            </div>

            {/* Footer */}
            <div className="pcard-foot">
              <button className="btn btn-primary btn-sm" style={{ flex: 1 }}>View Project</button>
              <button className="btn btn-ghost btn-sm" onClick={() => { setEditModal(p); setEditStep(1) }}>
                Edit
              </button>
              <div style={{ position: 'relative' }}>
                <button
                  className="btn btn-ghost btn-sm"
                  onClick={() => setMenuOpen(menuOpen === p.id ? null : p.id)}
                  style={{ padding: '5px 10px' }}
                >
                  ⋯
                </button>
                {menuOpen === p.id && (
                  <div style={{
                    position: 'absolute', bottom: '100%', right: 0, marginBottom: 4,
                    background: 'var(--surface)', border: '1px solid var(--line)',
                    borderRadius: 'var(--r-md)', boxShadow: 'var(--shadow-pop)',
                    zIndex: 50, minWidth: 180, overflow: 'hidden',
                  }}>
                    {['Update Project', 'Manage Media', 'Manage Documents', 'Manage Team', 'Archive Project'].map(action => (
                      <div
                        key={action}
                        style={{
                          padding: '9px 14px', fontSize: 13, cursor: 'pointer',
                          color: action === 'Archive Project' ? 'var(--neg)' : 'var(--ink-2)',
                          transition: 'background 0.1s',
                        }}
                        onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg)')}
                        onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                        onClick={() => setMenuOpen(null)}
                      >
                        {action}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Edit Modal */}
      {editModal && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setEditModal(null)}>
          <div className="modal" style={{ maxWidth: 580 }}>
            <div className="modal-head">
              <div>
                <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--ink)' }}>Edit Project</div>
                <div style={{ fontSize: 12.5, color: 'var(--ink-3)', marginTop: 2 }}>Step {editStep} of 3</div>
              </div>
              <button onClick={() => setEditModal(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--ink-3)', fontSize: 20 }}>×</button>
            </div>

            {/* Step Indicator */}
            <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid var(--line)' }}>
              {['Basic Info', 'Configuration', 'Media & Docs'].map((s, i) => (
                <div
                  key={s}
                  style={{
                    flex: 1, padding: '10px', textAlign: 'center', fontSize: 12.5, fontWeight: 600,
                    color: editStep === i + 1 ? 'var(--brand)' : 'var(--ink-3)',
                    borderBottom: editStep === i + 1 ? '2px solid var(--brand)' : '2px solid transparent',
                    cursor: 'pointer',
                  }}
                  onClick={() => setEditStep(i + 1)}
                >
                  {s}
                </div>
              ))}
            </div>

            <div className="modal-body">
              {editStep === 1 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <ModalFormRow label="Project Name">
                    <input className="field-input" style={{ flex: 1 }} defaultValue={editModal.name} />
                  </ModalFormRow>
                  <ModalFormRow label="City">
                    <select className="field-select" style={{ flex: 1 }} defaultValue={editModal.city}>
                      <option>Ahmedabad</option>
                      <option>Gandhinagar</option>
                    </select>
                  </ModalFormRow>
                  <ModalFormRow label="Area / Locality">
                    <input className="field-input" style={{ flex: 1 }} defaultValue={editModal.area} />
                  </ModalFormRow>
                  <ModalFormRow label="Project Type">
                    <input className="field-input" style={{ flex: 1 }} defaultValue={editModal.type} />
                  </ModalFormRow>
                  <ModalFormRow label="Possession Date">
                    <input className="field-input" style={{ flex: 1 }} defaultValue={editModal.possession} />
                  </ModalFormRow>
                  <ModalFormRow label="RERA No.">
                    <input className="field-input" style={{ flex: 1 }} defaultValue={editModal.reraNo} />
                  </ModalFormRow>
                </div>
              )}
              {editStep === 2 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <ModalFormRow label="Configurations">
                    <input className="field-input" style={{ flex: 1 }} defaultValue={editModal.config} />
                  </ModalFormRow>
                  <ModalFormRow label="Total Units">
                    <input className="field-input" style={{ flex: 1 }} defaultValue={String(editModal.totalUnits)} />
                  </ModalFormRow>
                  {editModal.configMix.map((cfg, i) => (
                    <div key={i} style={{ background: 'var(--surface-2)', border: '1px solid var(--line-2)', borderRadius: 'var(--r-sm)', padding: '10px 14px', fontSize: 13, color: 'var(--ink-2)' }}>
                      {cfg.type} · {cfg.area} · {cfg.price}
                    </div>
                  ))}
                </div>
              )}
              {editStep === 3 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'center' }}>
                  <div style={{ border: '2px dashed var(--line-strong)', borderRadius: 'var(--r-md)', padding: '40px', textAlign: 'center', width: '100%', color: 'var(--ink-3)', fontSize: 13 }}>
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ margin: '0 auto 12px', display: 'block' }}>
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                      <polyline points="17 8 12 3 7 8"/>
                      <line x1="12" y1="3" x2="12" y2="15"/>
                    </svg>
                    Drop files here or click to upload
                  </div>
                </div>
              )}
            </div>

            <div className="modal-foot">
              <button className="btn btn-ghost" onClick={() => setEditModal(null)}>Cancel</button>
              {editStep > 1 && <button className="btn btn-ghost" onClick={() => setEditStep(s => s - 1)}>Back</button>}
              {editStep < 3
                ? <button className="btn btn-primary" onClick={() => setEditStep(s => s + 1)}>Continue</button>
                : <button className="btn btn-primary" onClick={() => setEditModal(null)}>Save Changes</button>
              }
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function ModalFormRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <div style={{ width: 130, fontSize: 13, color: 'var(--ink-2)', flexShrink: 0 }}>{label}</div>
      {children}
    </div>
  )
}
