'use client'
import { useState, useMemo } from 'react'
import { teamMembers } from '@/lib/data'
import type { TeamMember } from '@/lib/types'
import { Avatar, CloseBtn } from '@/components/ui'

type DrawerType = 'permissions' | 'activity' | null

const ROLE_PRESETS = [
  { id: 'super', name: 'Super Admin', desc: 'Full access to all features' },
  { id: 'admin', name: 'Admin', desc: 'Manage everything except billing' },
  { id: 'sm', name: 'Sales Manager', desc: 'Sales, leads, projects' },
  { id: 'crm', name: 'CRM Executive', desc: 'Leads and inquiries only' },
  { id: 'mkt', name: 'Marketing Exec', desc: 'Marketing and analytics' },
  { id: 'pm', name: 'Project Manager', desc: 'Project management' },
  { id: 'svc', name: 'Site Coordinator', desc: 'Site visits and tours' },
  { id: 'cs', name: 'Customer Success', desc: 'Post-booking support' },
]

const PERMISSION_GROUPS = [
  { id: 'dashboard', label: 'Dashboard', desc: 'View KPIs and overview' },
  { id: 'analytics', label: 'Analytics', desc: 'Access detailed reports' },
  { id: 'sales', label: 'Sales Pipeline', desc: 'Manage sales funnel' },
  { id: 'inquiries', label: 'My Inquiries', desc: 'View and manage leads' },
  { id: 'leads', label: 'Addressbox Leads', desc: 'Access marketplace leads' },
  { id: 'projects', label: 'Projects', desc: 'Manage project data' },
  { id: 'marketing', label: 'Marketing', desc: 'Run campaigns' },
]

const AVATAR_COLORS = ['#F26722', '#3B7DD8', '#119C6A', '#7C5CE0', '#11A8A0', '#E8A013', '#E04848', '#1B2A36']

function StatusDot({ status }: { status: TeamMember['status'] }) {
  const colors = { active: '#119C6A', inactive: '#9AA6B1', pending: '#E8A013' }
  return <span style={{ width: 8, height: 8, borderRadius: '50%', background: colors[status], display: 'inline-block' }} />
}

export default function TeamPage() {
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [drawerMember, setDrawerMember] = useState<TeamMember | null>(null)
  const [drawerType, setDrawerType] = useState<DrawerType>(null)
  const [addModalOpen, setAddModalOpen] = useState(false)
  const [permissions, setPermissions] = useState<Record<string, Record<string, boolean>>>({})

  const filtered = useMemo(() => teamMembers.filter(m => {
    if (search && !m.name.toLowerCase().includes(search.toLowerCase()) && !m.email.toLowerCase().includes(search.toLowerCase())) return false
    if (roleFilter && m.role !== roleFilter) return false
    if (statusFilter && m.status !== statusFilter) return false
    return true
  }), [search, roleFilter, statusFilter])

  const kpis = [
    { label: 'Total Members', value: teamMembers.length, color: '#FEF0E7', iconColor: '#F26722' },
    { label: 'Active', value: teamMembers.filter(m => m.status === 'active').length, color: '#E4F6EE', iconColor: '#119C6A' },
    { label: 'Pending Invites', value: teamMembers.filter(m => m.status === 'pending').length, color: '#FBF1DC', iconColor: '#E8A013' },
    { label: 'Admin Users', value: teamMembers.filter(m => ['Admin', 'Super Admin'].includes(m.role)).length, color: '#E8F0FB', iconColor: '#3B7DD8' },
    { label: '30-Day Activity', value: '94%', color: '#EEEAFB', iconColor: '#7C5CE0' },
  ]

  function getMemberPermissions(member: TeamMember) {
    return permissions[member.id] ?? member.permissions
  }

  function togglePermission(memberId: string, permId: string) {
    setPermissions(prev => ({
      ...prev,
      [memberId]: {
        ...getMemberPermissions(teamMembers.find(m => m.id === memberId)!),
        ...(prev[memberId] || {}),
        [permId]: !(prev[memberId]?.[permId] ?? teamMembers.find(m => m.id === memberId)?.permissions[permId]),
      }
    }))
  }

  return (
    <div className="page-inner">
      <div className="page-head">
        <div>
          <div className="page-title">Team Management</div>
          <div className="page-sub">Manage team members, roles, and access permissions</div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn btn-ghost">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            Export Members
          </button>
          <button className="btn btn-primary" onClick={() => setAddModalOpen(true)}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Add Team Member
          </button>
        </div>
      </div>

      {/* KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 14, marginBottom: 24 }}>
        {kpis.map(k => (
          <div className="kpi" key={k.label} style={{ padding: '16px' }}>
            <div className="kpi-label">{k.label}</div>
            <div className="kpi-val" style={{ fontSize: 24 }}>{k.value}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 20, alignItems: 'center' }}>
        <div className="search-wrap" style={{ flex: 1, maxWidth: 280 }}>
          <span className="search-icon">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
          </span>
          <input
            className="field-input"
            style={{ width: '100%' }}
            placeholder="Search members..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <select className="field-select" value={roleFilter} onChange={e => setRoleFilter(e.target.value)}>
          <option value="">All Roles</option>
          {['Admin', 'Sales Manager', 'CRM Executive', 'Marketing Executive', 'Sales Executive', 'Analytics Lead', 'Project Manager'].map(r => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
        <select className="field-select" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
          <option value="">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
          <option value="pending">Pending</option>
        </select>
        <span style={{ fontSize: 12, color: 'var(--ink-3)', marginLeft: 4 }}>{filtered.length} members</span>
      </div>

      {/* Member Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
        {filtered.map((m, idx) => (
          <div key={m.id} className="member-card">
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
              <Avatar initials={m.initials} color={AVATAR_COLORS[idx % AVATAR_COLORS.length]} size={44} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--ink)' }}>{m.name}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 3 }}>
                  <span className="badge b-neutral" style={{ fontSize: 11 }}>{m.role}</span>
                  <StatusDot status={m.status} />
                </div>
              </div>
            </div>

            <div style={{ fontSize: 12.5, color: 'var(--ink-3)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{m.email}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.36 12 19.79 19.79 0 0 1 1.21 3.18 2 2 0 0 1 3.22 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.41a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21 16z"/>
                </svg>
                {m.phone.slice(0, 5)}XXXXX
              </div>
            </div>

            <div style={{ fontSize: 11.5, color: 'var(--ink-3)' }}>
              <div>
                <span style={{ color: m.lastActive === 'Online now' ? 'var(--pos)' : 'var(--ink-4)', fontWeight: 600 }}>●</span>
                {' '}Last active: {m.lastActive}
              </div>
              <div style={{ marginTop: 2 }}>Joined: {new Date(m.joinedDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</div>
            </div>

            <div className="member-card-foot">
              <button
                className="btn btn-ghost btn-sm"
                style={{ flex: 1 }}
                onClick={() => { setDrawerMember(m); setDrawerType('permissions') }}
              >
                Permissions
              </button>
              <button
                className="btn btn-ghost btn-sm"
                style={{ flex: 1 }}
                onClick={() => { setDrawerMember(m); setDrawerType('activity') }}
              >
                Activity
              </button>
              <button className="btn btn-ghost btn-sm" style={{ padding: '5px 8px' }}>⋯</button>
            </div>
          </div>
        ))}
      </div>

      {/* Permissions / Activity Drawer */}
      {drawerMember && drawerType && (
        <>
          <div className="drawer-overlay" onClick={() => { setDrawerMember(null); setDrawerType(null) }} />
          <div className="drawer">
            <div className="drawer-head">
              <div>
                <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--ink)' }}>
                  {drawerType === 'permissions' ? 'Permissions' : 'Activity Log'}
                </div>
                <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>{drawerMember.name}</div>
              </div>
              <CloseBtn onClick={() => { setDrawerMember(null); setDrawerType(null) }} />
            </div>
            <div className="drawer-body">
              {drawerType === 'permissions' ? (
                <>
                  {/* Role Presets */}
                  <div style={{ marginBottom: 20 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.07em', color: 'var(--ink-3)', marginBottom: 10 }}>
                      Role Presets
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                      {ROLE_PRESETS.map(rp => (
                        <div
                          key={rp.id}
                          style={{
                            border: `1.5px solid ${drawerMember.role === rp.name ? 'var(--brand)' : 'var(--line)'}`,
                            background: drawerMember.role === rp.name ? 'var(--brand-soft)' : 'var(--surface)',
                            borderRadius: 'var(--r-sm)',
                            padding: '8px 10px',
                            cursor: 'pointer',
                            transition: 'all 0.12s',
                          }}
                        >
                          <div style={{ fontSize: 12.5, fontWeight: 600, color: drawerMember.role === rp.name ? 'var(--brand)' : 'var(--ink)' }}>{rp.name}</div>
                          <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 1 }}>{rp.desc}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Permission Toggles */}
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.07em', color: 'var(--ink-3)', marginBottom: 10 }}>
                      Module Permissions
                    </div>
                    {PERMISSION_GROUPS.map(pg => {
                      const enabled = getMemberPermissions(drawerMember)[pg.id] ?? false
                      return (
                        <div key={pg.id} style={{
                          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                          padding: '11px 14px', borderBottom: '1px solid var(--line-2)',
                        }}>
                          <div>
                            <div style={{ fontSize: 13.5, fontWeight: 500, color: 'var(--ink)' }}>{pg.label}</div>
                            <div style={{ fontSize: 11.5, color: 'var(--ink-3)' }}>{pg.desc}</div>
                          </div>
                          <button
                            onClick={() => togglePermission(drawerMember.id, pg.id)}
                            style={{
                              width: 40, height: 22,
                              borderRadius: 99,
                              background: enabled ? 'var(--brand)' : 'var(--line-strong)',
                              border: 'none',
                              cursor: 'pointer',
                              position: 'relative',
                              transition: 'background 0.2s',
                              flexShrink: 0,
                            }}
                          >
                            <span style={{
                              position: 'absolute',
                              top: 3, left: enabled ? 20 : 4,
                              width: 16, height: 16,
                              borderRadius: '50%',
                              background: '#fff',
                              transition: 'left 0.2s',
                              boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
                            }} />
                          </button>
                        </div>
                      )
                    })}
                  </div>
                  <div style={{ marginTop: 20, display: 'flex', gap: 10 }}>
                    <button className="btn btn-primary" style={{ flex: 1 }}>Save Permissions</button>
                    <button className="btn btn-ghost" style={{ flex: 1 }} onClick={() => { setDrawerMember(null); setDrawerType(null) }}>Cancel</button>
                  </div>
                </>
              ) : (
                <>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                    {[
                      { action: 'Logged in', time: '10 min ago', icon: '🔑' },
                      { action: 'Viewed Lead IQ2043', time: '25 min ago', icon: '👁' },
                      { action: 'Updated status: Follow-up', time: '1 hour ago', icon: '✏️' },
                      { action: 'Scheduled site visit for Priya Patel', time: '3 hours ago', icon: '📅' },
                      { action: 'Added note to IQ2031', time: '5 hours ago', icon: '📝' },
                      { action: 'Logged in', time: 'Yesterday 9:12 AM', icon: '🔑' },
                      { action: 'Exported leads report', time: 'Yesterday 11:30 AM', icon: '📊' },
                      { action: 'Viewed project: Shilp Skyline', time: '2 days ago', icon: '🏗' },
                    ].map((a, i) => (
                      <div key={i} style={{ display: 'flex', gap: 12, padding: '11px 0', borderBottom: '1px solid var(--line-2)' }}>
                        <span style={{ fontSize: 16 }}>{a.icon}</span>
                        <div>
                          <div style={{ fontSize: 13.5, color: 'var(--ink)', fontWeight: 500 }}>{a.action}</div>
                          <div style={{ fontSize: 11.5, color: 'var(--ink-4)', marginTop: 2 }}>{a.time}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </>
      )}

      {/* Add Member Modal */}
      {addModalOpen && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setAddModalOpen(false)}>
          <div className="modal">
            <div className="modal-head">
              <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--ink)' }}>Add Team Member</div>
              <button onClick={() => setAddModalOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--ink-3)', fontSize: 20 }}>×</button>
            </div>
            <div className="modal-body">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {[
                  { label: 'Full Name', placeholder: 'Enter full name', type: 'text' },
                  { label: 'Email Address', placeholder: 'email@company.com', type: 'email' },
                  { label: 'Phone Number', placeholder: '+91 9XXXXXXXXX', type: 'tel' },
                  { label: 'Department', placeholder: 'e.g., Sales', type: 'text' },
                ].map(f => (
                  <div key={f.label} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    <label style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--ink-2)' }}>{f.label}</label>
                    <input className="field-input" style={{ width: '100%' }} placeholder={f.placeholder} type={f.type} />
                  </div>
                ))}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <label style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--ink-2)' }}>Role</label>
                  <select className="field-select" style={{ width: '100%' }}>
                    <option value="">Select role</option>
                    {ROLE_PRESETS.map(r => <option key={r.id} value={r.name}>{r.name}</option>)}
                  </select>
                </div>
              </div>
            </div>
            <div className="modal-foot">
              <button className="btn btn-ghost" onClick={() => setAddModalOpen(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => setAddModalOpen(false)}>Send Invitation</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
