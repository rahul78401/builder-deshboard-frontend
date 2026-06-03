'use client'
import { useState } from 'react'

const REPORT_TEMPLATES = [
  { id: 'r1', name: 'Lead Performance Report', desc: 'Leads by source, status, conversion rates across all projects', icon: '👤', category: 'Sales', lastGenerated: '2 days ago' },
  { id: 'r2', name: 'Revenue Summary Report', desc: 'Monthly revenue breakdown, bookings, and collection summary', icon: '₹', category: 'Finance', lastGenerated: '1 week ago' },
  { id: 'r3', name: 'Project Analytics Report', desc: 'Views, inquiries, and booking metrics by project', icon: '🏗', category: 'Projects', lastGenerated: '3 days ago' },
  { id: 'r4', name: 'Team Performance Report', desc: 'Individual and team-level activity, conversions, and follow-ups', icon: '👥', category: 'HR', lastGenerated: '5 days ago' },
  { id: 'r5', name: 'Marketing ROI Report', desc: 'Campaign spend, CPL, and ROI analysis by channel', icon: '📊', category: 'Marketing', lastGenerated: '1 day ago' },
  { id: 'r6', name: 'Site Visit Summary', desc: 'Scheduled, completed, and cancelled site visits with conversion', icon: '📍', category: 'Sales', lastGenerated: '4 days ago' },
  { id: 'r7', name: 'Tender Activity Report', desc: 'Tenders viewed, tracked, and bid on with status updates', icon: '📋', category: 'Operations', lastGenerated: '1 week ago' },
  { id: 'r8', name: 'Custom Date Range Report', desc: 'Build a fully customized report with your choice of metrics', icon: '🔧', category: 'Custom', lastGenerated: 'Never' },
]

const RECENT_REPORTS = [
  { id: 'rr1', name: 'Lead Performance Report – May 2024', format: 'PDF', size: '2.4 MB', generated: '2 days ago', status: 'Ready' },
  { id: 'rr2', name: 'Revenue Summary – Q1 2024', format: 'Excel', size: '1.1 MB', generated: '1 week ago', status: 'Ready' },
  { id: 'rr3', name: 'Marketing ROI – Apr 2024', format: 'PDF', size: '3.2 MB', generated: '1 day ago', status: 'Ready' },
  { id: 'rr4', name: 'Project Analytics – Jun 2024', format: 'PDF', size: '4.1 MB', generated: 'Just now', status: 'Processing' },
]

const CAT_COLORS: Record<string, string> = {
  Sales: '#FEF0E7',
  Finance: '#E4F6EE',
  Projects: '#E8F0FB',
  HR: '#EEEAFB',
  Marketing: '#FBF1DC',
  Operations: '#F4F6F8',
  Custom: '#F4F6F8',
}

const CAT_TEXT: Record<string, string> = {
  Sales: '#F26722',
  Finance: '#119C6A',
  Projects: '#3B7DD8',
  HR: '#7C5CE0',
  Marketing: '#E8A013',
  Operations: '#7B8895',
  Custom: '#7B8895',
}

export default function ReportsPage() {
  const [scheduleModal, setScheduleModal] = useState(false)
  const [search, setSearch] = useState('')
  const [catFilter, setCatFilter] = useState('')

  const filtered = REPORT_TEMPLATES.filter(t => {
    if (search && !t.name.toLowerCase().includes(search.toLowerCase())) return false
    if (catFilter && t.category !== catFilter) return false
    return true
  })

  return (
    <div className="page-inner">
      <div className="page-head">
        <div>
          <div className="page-title">Reports</div>
          <div className="page-sub">Generate, schedule, and download comprehensive business reports</div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn btn-ghost" onClick={() => setScheduleModal(true)}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
            Schedule Report
          </button>
          <button className="btn btn-primary">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Generate Report
          </button>
        </div>
      </div>

      {/* Toolbar */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 20, alignItems: 'center' }}>
        <div className="search-wrap" style={{ flex: 1, maxWidth: 300 }}>
          <span className="search-icon">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
          </span>
          <input
            className="field-input"
            style={{ width: '100%' }}
            placeholder="Search templates..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <select className="field-select" value={catFilter} onChange={e => setCatFilter(e.target.value)}>
          <option value="">All Categories</option>
          {['Sales', 'Finance', 'Projects', 'HR', 'Marketing', 'Operations', 'Custom'].map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {/* Report Templates */}
      <div style={{ marginBottom: 28 }}>
        <div className="section-title">Report Templates</div>
        <div className="card">
          {filtered.map((t, i) => (
            <div key={t.id} className="report-template">
              <div style={{ fontSize: 24, width: 40, textAlign: 'center', flexShrink: 0 }}>{t.icon}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink)', marginBottom: 3 }}>{t.name}</div>
                <div style={{ fontSize: 12.5, color: 'var(--ink-3)', lineHeight: 1.4 }}>{t.desc}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
                <span style={{ background: CAT_COLORS[t.category], color: CAT_TEXT[t.category], fontSize: 11, fontWeight: 600, padding: '2px 8px', borderRadius: 99 }}>
                  {t.category}
                </span>
                <span style={{ fontSize: 11.5, color: 'var(--ink-4)', whiteSpace: 'nowrap' }}>
                  Last: {t.lastGenerated}
                </span>
                <button className="btn btn-primary btn-sm">Generate</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Reports */}
      <div>
        <div className="section-title">Recent Reports</div>
        <div className="card">
          <table className="tbl">
            <thead>
              <tr>
                <th>Report Name</th>
                <th>Format</th>
                <th>Size</th>
                <th>Generated</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {RECENT_REPORTS.map(r => (
                <tr key={r.id}>
                  <td>
                    <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--ink)' }}>{r.name}</div>
                  </td>
                  <td>
                    <span style={{
                      background: r.format === 'PDF' ? '#FCEAEA' : '#E4F6EE',
                      color: r.format === 'PDF' ? '#E04848' : '#119C6A',
                      fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 4,
                    }}>
                      {r.format}
                    </span>
                  </td>
                  <td style={{ color: 'var(--ink-3)', fontSize: 12.5 }}>{r.size}</td>
                  <td style={{ color: 'var(--ink-3)', fontSize: 12.5 }}>{r.generated}</td>
                  <td>
                    {r.status === 'Ready'
                      ? <span className="badge b-pos">Ready</span>
                      : <span className="badge b-warn">Processing...</span>
                    }
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button className="btn btn-ghost btn-sm" disabled={r.status !== 'Ready'}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                          <polyline points="7 10 12 15 17 10"/>
                          <line x1="12" y1="15" x2="12" y2="3"/>
                        </svg>
                        Download
                      </button>
                      <button className="btn btn-ghost btn-sm">Share</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Schedule Modal */}
      {scheduleModal && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setScheduleModal(false)}>
          <div className="modal">
            <div className="modal-head">
              <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--ink)' }}>Schedule a Report</div>
              <button onClick={() => setScheduleModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--ink-3)', fontSize: 20 }}>×</button>
            </div>
            <div className="modal-body">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div>
                  <label style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--ink-2)', display: 'block', marginBottom: 6 }}>Report Template</label>
                  <select className="field-select" style={{ width: '100%' }}>
                    {REPORT_TEMPLATES.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--ink-2)', display: 'block', marginBottom: 6 }}>Frequency</label>
                  <select className="field-select" style={{ width: '100%' }}>
                    <option>Daily</option>
                    <option>Weekly</option>
                    <option selected>Monthly</option>
                    <option>Quarterly</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--ink-2)', display: 'block', marginBottom: 6 }}>Delivery Email</label>
                  <input className="field-input" style={{ width: '100%' }} defaultValue="rajan.mehta@shilpgroup.com" />
                </div>
                <div>
                  <label style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--ink-2)', display: 'block', marginBottom: 6 }}>Format</label>
                  <div style={{ display: 'flex', gap: 10 }}>
                    {['PDF', 'Excel', 'CSV'].map(fmt => (
                      <label key={fmt} style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer', fontSize: 13.5 }}>
                        <input type="radio" name="format" value={fmt} defaultChecked={fmt === 'PDF'} />
                        {fmt}
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-foot">
              <button className="btn btn-ghost" onClick={() => setScheduleModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => setScheduleModal(false)}>Schedule Report</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
