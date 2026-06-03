'use client'
import { useState, useMemo } from 'react'
import { marketplaceLeads } from '@/lib/data'
import { formatDate } from '@/lib/utils'
import type { Lead } from '@/lib/types'

type ModalState = 'closed' | 'confirm' | 'success'

export default function LeadsPage() {
  const [search, setSearch] = useState('')
  const [listingType, setListingType] = useState('')
  const [propertyType, setPropertyType] = useState('')
  const [locality, setLocality] = useState('')
  const [budget, setBudget] = useState('')
  const [modalState, setModalState] = useState<ModalState>('closed')
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null)

  const filtered = useMemo(() => {
    return marketplaceLeads.filter(item => {
      if (search && !item.contactName.toLowerCase().includes(search.toLowerCase()) && !item.contactNo.includes(search)) return false
      if (listingType && item.type !== listingType) return false
      if (propertyType && item.propertyType !== propertyType) return false
      if (locality && !item.localities.some(l => l.includes(locality))) return false
      if (budget && item.budget !== budget) return false
      return true
    })
  }, [search, listingType, propertyType, locality, budget])

  function handleShowInterest(lead: Lead) {
    setSelectedLead(lead)
    setModalState('confirm')
  }

  function handleConfirm() {
    setModalState('success')
  }

  function handleClose() {
    setModalState('closed')
    setSelectedLead(null)
  }

  const filterCount = [listingType, propertyType, locality, budget].filter(Boolean).length

  return (
    <div className="page-inner">
      <div className="page-head">
        <div>
          <div className="leads-title">AddressBox Leads ({marketplaceLeads.length})</div>
          <div className="page-sub">Browse marketplace leads and show interest to add them to your pipeline</div>
        </div>
      </div>

      {/* Filters */}
      <div className="filters-card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <span style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--ink)' }}>Filters</span>
          {filterCount > 0 && (
            <button
              className="btn btn-ghost btn-sm"
              onClick={() => { setListingType(''); setPropertyType(''); setLocality(''); setBudget('') }}
            >
              Clear ({filterCount})
            </button>
          )}
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
          <div className="search-wrap">
            <span className="search-icon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
            </span>
            <input
              className="field-input"
              style={{ width: 220 }}
              placeholder="Search by contact or phone..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <select className="field-select" value={listingType} onChange={e => setListingType(e.target.value)}>
            <option value="">Listing Type</option>
            <option value="Buy">Buy</option>
            <option value="Rent">Rent</option>
          </select>

          <select className="field-select" value={propertyType} onChange={e => setPropertyType(e.target.value)}>
            <option value="">Property Type</option>
            {['1 BHK', '2 BHK', '3 BHK', '4 BHK', 'Villa', 'Plot'].map(t => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>

          <select className="field-select" value={locality} onChange={e => setLocality(e.target.value)}>
            <option value="">Locality</option>
            {['SG Highway', 'Prahlad Nagar', 'Bodakdev', 'Thaltej', 'Satellite', 'Kudasan', 'Sargasan'].map(l => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>

          <select className="field-select" value={budget} onChange={e => setBudget(e.target.value)}>
            <option value="">Budget</option>
            {['≤ 40 Lac', '≤ 50 Lac', '≤ 65 Lac', '≤ 75 Lac', '≤ 1 Cr', '1–1.5 Cr', '2 Cr+'].map(b => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>

          <span style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--ink-3)' }}>
            {filtered.length} leads
          </span>
        </div>
      </div>

      {/* Table */}
      <div className="card">
        <div style={{ overflowX: 'auto' }}>
          <table className="tbl tbl-leads">
            <thead>
              <tr>
                <th>#</th>
                <th>Action</th>
                <th>Lead ID</th>
                <th>Type</th>
                <th>Property Type</th>
                <th>Locality</th>
                <th>Budget</th>
                <th>Area</th>
                <th>Contact Name</th>
                <th>Contact No.</th>
                <th>Inquiry Date</th>
              </tr>
            </thead>
            <tbody>
              {filtered.slice(0, 80).map((row, i) => (
                <tr key={row.id}>
                  <td style={{ color: 'var(--ink-3)', fontSize: 12 }}>{i + 1}</td>
                  <td>
                    <button
                      className="btn-interest"
                      onClick={() => handleShowInterest(row)}
                    >
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                        <polyline points="22 4 12 14.01 9 11.01"/>
                      </svg>
                      Show Interest
                    </button>
                  </td>
                  <td style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 12, fontWeight: 600, color: 'var(--ink)' }}>
                    {row.id}
                  </td>
                  <td>
                    <span className={`badge ${row.type === 'Buy' ? 'b-brand' : 'b-info'}`}>{row.type}</span>
                  </td>
                  <td style={{ color: 'var(--ink)', fontWeight: 500 }}>{row.propertyType}</td>
                  <td>
                    <div style={{ fontSize: 12, color: '#3B7DD8', fontWeight: 500 }}>
                      {row.localities.join(', ')}
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--ink-3)' }}>{row.city}</div>
                  </td>
                  <td style={{ fontWeight: 600, color: 'var(--ink)', whiteSpace: 'nowrap' }}>{row.budget}</td>
                  <td style={{ fontSize: 12, color: 'var(--ink-2)', whiteSpace: 'nowrap' }}>{row.area}</td>
                  <td style={{ fontWeight: 500, color: 'var(--ink)' }}>{row.contactName}</td>
                  <td style={{ fontFamily: 'monospace', fontSize: 12.5, letterSpacing: '.02em' }}>
                    {row.contactNo.slice(0, 3)}XXXXX{row.contactNo.slice(-2)}
                  </td>
                  <td style={{ fontSize: 12, color: 'var(--ink-3)', whiteSpace: 'nowrap' }}>
                    {formatDate(row.inquiryDate)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Show Interest Modal */}
      {modalState !== 'closed' && selectedLead && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && handleClose()}>
          <div className="modal">
            {modalState === 'confirm' ? (
              <>
                <div className="modal-head">
                  <div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--ink)' }}>AddressBox Leads</div>
                    <div style={{ fontSize: 12.5, color: 'var(--ink-3)', marginTop: 3 }}>
                      Review the lead details before showing interest.
                    </div>
                  </div>
                  <button onClick={handleClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--ink-3)', fontSize: 20 }}>×</button>
                </div>
                <div className="modal-body">
                  {/* Lead Summary Card */}
                  <div style={{ background: 'var(--surface-2)', border: '1px solid var(--line)', borderRadius: 'var(--r-md)', padding: '14px 16px', marginBottom: 16 }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                      <ModalField label="Lead ID" value={selectedLead.id} />
                      <ModalField label="Property Type" value={selectedLead.propertyType} />
                      <ModalField label="Listing Type" value={selectedLead.type} />
                      <ModalField label="Budget Range" value={selectedLead.budget} />
                      <ModalField label="Preferred Locality" value={selectedLead.localities.join(', ')} />
                      <ModalField label="Inquiry Date" value={formatDate(selectedLead.inquiryDate)} />
                    </div>
                  </div>

                  {/* Premium Metrics */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginBottom: 16 }}>
                    {[
                      { label: 'Match Score', value: '92%', color: '#119C6A', bg: '#E4F6EE' },
                      { label: 'Response Probability', value: 'High', color: '#3B7DD8', bg: '#E8F0FB' },
                      { label: 'Lead Quality', value: 'Premium', color: '#7C5CE0', bg: '#EEEAFB' },
                    ].map(m => (
                      <div key={m.label} style={{ background: m.bg, border: `1px solid ${m.color}22`, borderRadius: 'var(--r-sm)', padding: '10px 12px', textAlign: 'center' }}>
                        <div style={{ fontSize: 16, fontWeight: 700, color: m.color }}>{m.value}</div>
                        <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 2 }}>{m.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Info Banner */}
                  <div style={{ background: '#FBF1DC', border: '1px solid #E8A01322', borderRadius: 'var(--r-sm)', padding: '10px 14px', marginBottom: 16, fontSize: 12.5, color: '#6B4A00' }}>
                    <strong>Note:</strong> By proceeding, you are expressing interest in this lead. The lead details will be added to My Inquiries for follow-up.
                  </div>

                  {/* Value Props */}
                  <div style={{ marginBottom: 8 }}>
                    {[
                      'Lead is added to My Inquiries',
                      'Start follow-ups immediately',
                      'Track lead status',
                      'Schedule site visits',
                      'Manage through pipeline',
                    ].map((v, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '5px 0', fontSize: 13, color: 'var(--ink-2)' }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#119C6A" strokeWidth="2.5">
                          <polyline points="20 6 9 17 4 12"/>
                        </svg>
                        {v}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="modal-foot">
                  <button className="btn btn-ghost" onClick={handleClose}>Cancel</button>
                  <button className="btn btn-primary" onClick={handleConfirm}>
                    Show Interest & Add to My Inquiries
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="modal-body" style={{ textAlign: 'center', padding: '40px 32px' }}>
                  <div style={{ width: 64, height: 64, background: '#E4F6EE', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#119C6A" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  </div>
                  <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 20, fontWeight: 700, color: 'var(--ink)', marginBottom: 8 }}>
                    Interest Successfully Registered!
                  </div>
                  <div style={{ fontSize: 13.5, color: 'var(--ink-3)', marginBottom: 28, maxWidth: 320, margin: '0 auto 28px' }}>
                    Lead <strong>{selectedLead.id}</strong> has been added to your My Inquiries. You can now track and follow up.
                  </div>
                  <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
                    <button className="btn btn-primary" onClick={handleClose}>Go to My Inquiries</button>
                    <button className="btn btn-ghost" onClick={handleClose}>Continue Browsing Leads</button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

function ModalField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div style={{ fontSize: 11, color: 'var(--ink-3)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.04em', marginBottom: 2 }}>{label}</div>
      <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>{value}</div>
    </div>
  )
}
