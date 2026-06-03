'use client'
import { useState, useMemo } from 'react'
import { inquiries } from '@/lib/data'
import { formatDate } from '@/lib/utils'

type Tab = 'contacted' | 'shortlisted'

const contactedItems = inquiries.filter(i => ['Site Visit', 'Follow-up', 'Closed'].includes(i.status)).slice(0, 18)
const shortlistedItems = inquiries.filter(i => i.status === 'Follow-up').slice(0, 12)

export default function InteractionPage() {
  const [tab, setTab] = useState<Tab>('contacted')
  const [search, setSearch] = useState('')
  const [location, setLocation] = useState('')
  const [propType, setPropType] = useState('')
  const [budgetFilter, setBudgetFilter] = useState('')

  const filteredContacted = useMemo(() => contactedItems.filter(i => {
    if (search && !i.contactName.toLowerCase().includes(search.toLowerCase())) return false
    if (location && !i.localities.includes(location)) return false
    if (propType && i.propertyType !== propType) return false
    if (budgetFilter && i.budget !== budgetFilter) return false
    return true
  }), [search, location, propType, budgetFilter])

  const filteredShortlisted = useMemo(() => shortlistedItems.filter(i => {
    if (search && !i.contactName.toLowerCase().includes(search.toLowerCase())) return false
    return true
  }), [search])

  const SELL_COLORS = {
    'Buy': { bg: '#FEF0E7', color: '#F26722' },
    'Rent': { bg: '#E8F0FB', color: '#3B7DD8' },
  }

  return (
    <div className="page-inner">
      {/* Sticky Header */}
      <div style={{
        background: 'var(--surface)',
        border: '1px solid var(--line)',
        borderRadius: 'var(--r-lg)',
        padding: '16px 20px',
        marginBottom: 20,
        boxShadow: 'var(--shadow-sm)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
          <div>
            <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 19, fontWeight: 700, color: 'var(--ink)' }}>Interaction</div>
            <div style={{ fontSize: 12.5, color: 'var(--ink-3)' }}>Track contacted leads and shortlisted properties</div>
          </div>
          <div className="seg">
            {[
              { id: 'contacted', label: 'Contacted', count: contactedItems.length },
              { id: 'shortlisted', label: 'Shortlisted', count: shortlistedItems.length },
            ].map(t => (
              <button
                key={t.id}
                className={`seg-btn ${tab === t.id ? 'active' : ''}`}
                onClick={() => setTab(t.id as Tab)}
              >
                {t.label}
                <span style={{
                  marginLeft: 6,
                  background: tab === t.id ? 'var(--brand)' : 'var(--line-strong)',
                  color: tab === t.id ? '#fff' : 'var(--ink-3)',
                  fontSize: 10, fontWeight: 700, padding: '1px 5px', borderRadius: 99,
                }}>
                  {t.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
          <div className="search-wrap">
            <span className="search-icon">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
            </span>
            <input
              className="field-input"
              style={{ width: 200 }}
              placeholder="Search by name..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <select className="field-select" value={location} onChange={e => setLocation(e.target.value)}>
            <option value="">Location</option>
            {['SG Highway', 'Prahlad Nagar', 'Bodakdev', 'Kudasan', 'Sargasan'].map(l => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
          <select className="field-select" value={propType} onChange={e => setPropType(e.target.value)}>
            <option value="">Property Type</option>
            {['1 BHK', '2 BHK', '3 BHK', '4 BHK', 'Villa'].map(t => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          <select className="field-select" value={budgetFilter} onChange={e => setBudgetFilter(e.target.value)}>
            <option value="">Budget</option>
            {['≤ 50 Lac', '≤ 75 Lac', '≤ 1 Cr', '1–1.5 Cr'].map(b => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
          {(search || location || propType || budgetFilter) && (
            <button
              className="btn btn-ghost btn-sm"
              onClick={() => { setSearch(''); setLocation(''); setPropType(''); setBudgetFilter('') }}
            >
              Clear Filters
            </button>
          )}
        </div>
      </div>

      {/* Content */}
      {tab === 'contacted' ? (
        <div>
          <div style={{ fontSize: 12, color: 'var(--ink-3)', marginBottom: 12 }}>
            Showing {filteredContacted.length} contacted leads
          </div>
          {filteredContacted.map((item, i) => (
            <div key={item.id} className="int-card">
              {/* Lead Info */}
              <div>
                <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--ink)', marginBottom: 3 }}>{item.contactName}</div>
                <div style={{ fontSize: 12, color: 'var(--ink-3)', marginBottom: 4 }}>{item.id}</div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  <span className="badge b-neutral" style={{ fontSize: 11 }}>{item.propertyType}</span>
                  <span style={{ fontSize: 12, color: 'var(--ink-3)' }}>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ verticalAlign: 'middle', marginRight: 2 }}>
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                    </svg>
                    {item.localities[0]}, {item.city}
                  </span>
                </div>
              </div>

              {/* Property */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                  <span
                    style={{
                      background: SELL_COLORS[item.type].bg,
                      color: SELL_COLORS[item.type].color,
                      fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 99,
                    }}
                  >
                    {item.type}
                  </span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>{item.propertyType}</span>
                </div>
                <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--ink)', fontFamily: 'Space Grotesk, sans-serif' }}>
                  {item.budget}
                </div>
                <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2 }}>{item.area}</div>
              </div>

              {/* Contact */}
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)', marginBottom: 2 }}>
                  {item.assignedTo || 'Rajan Mehta'}
                </div>
                <div style={{ fontSize: 12, color: 'var(--ink-3)', marginBottom: 4 }}>
                  {item.contactNo.slice(0, 5)}XXXXX
                </div>
                <div style={{ fontSize: 11, color: 'var(--ink-4)' }}>
                  Contacted: {formatDate(item.inquiryDate)}
                </div>
              </div>

              {/* Action */}
              <div>
                <button
                  className="btn btn-ghost btn-sm"
                  style={{ display: 'flex', alignItems: 'center', gap: 4, whiteSpace: 'nowrap' }}
                >
                  Open Lead
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="m9 18 6-6-6-6"/>
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div>
          <div style={{ fontSize: 12, color: 'var(--ink-3)', marginBottom: 12 }}>
            Showing {filteredShortlisted.length} shortlisted leads
          </div>
          {filteredShortlisted.map((item, i) => (
            <div
              key={item.id}
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--line)',
                borderRadius: 'var(--r-md)',
                padding: '12px 16px',
                display: 'grid',
                gridTemplateColumns: '2fr 2fr 1.5fr auto',
                gap: 16,
                alignItems: 'center',
                marginBottom: 8,
                transition: 'box-shadow 0.12s',
              }}
              onMouseEnter={e => (e.currentTarget.style.boxShadow = 'var(--shadow-md)')}
              onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}
            >
              <div>
                <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--ink)' }}>{item.contactName}</div>
                <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>{item.id}</div>
              </div>
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--ink)' }}>{item.propertyType}</div>
                <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>{item.localities[0]}, {item.city}</div>
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, fontFamily: 'Space Grotesk, sans-serif', color: 'var(--brand)' }}>{item.budget}</div>
                <div style={{ fontSize: 11, color: 'var(--ink-4)' }}>Shortlisted {formatDate(item.inquiryDate)}</div>
              </div>
              <button className="btn btn-ghost btn-sm" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                Open Project →
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
