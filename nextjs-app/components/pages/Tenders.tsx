'use client'
import { useState, useMemo } from 'react'
import { tenders } from '@/lib/data'

export default function TendersPage() {
  const [cityFilter, setCityFilter] = useState('')
  const [sortBy, setSortBy] = useState('deadline')

  const TOTAL_LIVE_VALUE = '₹1,184 Cr'

  const statCards = [
    { label: 'Active Tenders', value: '312', icon: '📋', color: 'var(--brand-soft)', iconColor: 'var(--brand)' },
    { label: 'Closing This Week', value: '8', icon: '⏰', color: '#FCEAEA', iconColor: '#E04848' },
    { label: 'In Your Cities', value: '47', icon: '📍', color: '#E8F0FB', iconColor: '#3B7DD8' },
    { label: 'Total Live Value', value: TOTAL_LIVE_VALUE, icon: '₹', color: '#E4F6EE', iconColor: '#119C6A' },
  ]

  const filtered = useMemo(() => {
    let list = [...tenders]
    if (cityFilter) list = list.filter(t => t.city === cityFilter)
    if (sortBy === 'price') list.sort((a, b) => parseFloat(b.price.replace(/[^\d.]/g, '')) - parseFloat(a.price.replace(/[^\d.]/g, '')))
    else if (sortBy === 'deadline') list.sort((a, b) => a.daysLeft - b.daysLeft)
    return list
  }, [cityFilter, sortBy])

  function deadlineBadge(days: number) {
    if (days <= 7) return { text: `${days}d left`, bg: '#FCEAEA', color: '#E04848' }
    if (days <= 30) return { text: `${days}d left`, bg: '#FBF1DC', color: '#E8A013' }
    return { text: `${days}d left`, bg: '#E4F6EE', color: '#119C6A' }
  }

  return (
    <div className="page-inner">
      <div className="page-head">
        <div>
          <div className="page-title">Property Tenders</div>
          <div className="page-sub">Government and private tenders in Ahmedabad & Gandhinagar</div>
        </div>
      </div>

      {/* Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
        {statCards.map(s => (
          <div className="kpi" key={s.label}>
            <div className="kpi-top">
              <div>
                <div className="kpi-label">{s.label}</div>
                <div className="kpi-val" style={{ fontSize: s.value.length > 6 ? 20 : 28 }}>{s.value}</div>
              </div>
              <div style={{ width: 42, height: 42, background: s.color, borderRadius: 'var(--r-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, color: s.iconColor }}>
                {s.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tender List Card */}
      <div className="card">
        {/* Toolbar */}
        <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--line)', display: 'flex', alignItems: 'center', gap: 12 }}>
          <div className="tender-tab">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
            </svg>
            Active Tenders ({filtered.length})
          </div>

          <div style={{ flex: 1 }} />

          <select className="field-select" value={cityFilter} onChange={e => setCityFilter(e.target.value)}>
            <option value="">All Cities</option>
            <option value="Ahmedabad">Ahmedabad</option>
            <option value="Gandhinagar">Gandhinagar</option>
          </select>

          <select className="field-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
            <option value="deadline">Sort: Deadline</option>
            <option value="price">Sort: Value</option>
          </select>
        </div>

        {/* Tender Rows */}
        {filtered.map((t, idx) => {
          const badge = deadlineBadge(t.daysLeft)
          return (
            <div key={t.id} className="trow">
              {/* Index */}
              <div style={{ width: 28, textAlign: 'center', fontSize: 12, color: 'var(--ink-4)', fontWeight: 600, paddingTop: 2, flexShrink: 0 }}>
                {idx + 1}
              </div>

              {/* Main content */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="trow-meta">
                  <span style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 14, fontWeight: 700, color: 'var(--brand)' }}>
                    {t.price}
                  </span>
                  <span style={{ background: 'var(--bg-2)', color: 'var(--ink-3)', fontSize: 11, fontWeight: 600, padding: '1px 7px', borderRadius: 4 }}>
                    EMD: {t.emd}
                  </span>
                  <span style={{ fontSize: 11, color: 'var(--ink-4)', fontFamily: 'monospace' }}>
                    {t.tenderId}
                  </span>
                  {t.corrigendum && (
                    <span style={{ background: '#FBF1DC', color: '#E8A013', fontSize: 11, fontWeight: 600, padding: '1px 7px', borderRadius: 4 }}>
                      Corrigendum: {t.corrigendum}
                    </span>
                  )}
                </div>

                <div className="trow-title">
                  {highlightKeywords(t.title, ['Construction', 'Residential', 'Commercial', 'Infrastructure', 'Allotment', 'Development'])}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 12, color: 'var(--ink-3)' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="3" width="18" height="18" rx="2"/>
                      <path d="M3 9h18M9 3v18"/>
                    </svg>
                    {t.authority}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                    </svg>
                    {t.location}
                  </span>
                </div>
              </div>

              {/* Right */}
              <div className="trow-right">
                <div style={{ fontSize: 12, color: 'var(--ink-3)', textAlign: 'right' }}>Submission Deadline</div>
                <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--ink)' }}>
                  {new Date(t.deadline).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                </div>
                <span
                  style={{
                    background: badge.bg,
                    color: badge.color,
                    fontSize: 11.5,
                    fontWeight: 700,
                    padding: '3px 10px',
                    borderRadius: 99,
                    display: 'inline-block',
                  }}
                >
                  {badge.text}
                </span>
                <button className="btn btn-primary btn-sm" style={{ marginTop: 4 }}>
                  View Details
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function highlightKeywords(text: string, keywords: string[]): React.ReactNode {
  const parts = text.split(new RegExp(`(${keywords.join('|')})`, 'g'))
  return (
    <>
      {parts.map((part, i) =>
        keywords.includes(part) ? <mark key={i}>{part}</mark> : part
      )}
    </>
  )
}
