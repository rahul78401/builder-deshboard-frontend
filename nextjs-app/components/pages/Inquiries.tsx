'use client'
import { useState, useMemo } from 'react'
import { inquiries } from '@/lib/data'
import { formatDate } from '@/lib/utils'
import { StatusPill, CloseBtn, Badge } from '@/components/ui'
import type { Inquiry } from '@/lib/types'

type Tab = 'fresh' | 'followup' | 'all'

const freshInquiries = inquiries.slice(0, 35)
const followupInquiries = inquiries.filter(i => i.status === 'Follow-up').slice(0, 40)

export default function InquiriesPage() {
  const [tab, setTab] = useState<Tab>('fresh')
  const [search, setSearch] = useState('')
  const [listingType, setListingType] = useState('')
  const [propertyType, setPropertyType] = useState('')
  const [locality, setLocality] = useState('')
  const [budget, setBudget] = useState('')
  const [drawerItem, setDrawerItem] = useState<Inquiry | null>(null)

  const baseList = tab === 'fresh' ? freshInquiries : tab === 'followup' ? followupInquiries : inquiries

  const filtered = useMemo(() => {
    return baseList.filter(item => {
      if (search && !item.contactName.toLowerCase().includes(search.toLowerCase()) && !item.id.toLowerCase().includes(search.toLowerCase())) return false
      if (listingType && item.type !== listingType) return false
      if (propertyType && item.propertyType !== propertyType) return false
      if (locality && !item.localities.includes(locality)) return false
      if (budget && item.budget !== budget) return false
      return true
    })
  }, [baseList, search, listingType, propertyType, locality, budget])

  const filterCount = [listingType, propertyType, locality, budget].filter(Boolean).length

  function clearAll() {
    setSearch('')
    setListingType('')
    setPropertyType('')
    setLocality('')
    setBudget('')
  }

  const STATUS_MAP = {
    Fresh: { bg: '#E8F0FB', color: '#3B7DD8' },
    'Follow-up': { bg: '#FBF1DC', color: '#E8A013' },
    'Site Visit': { bg: '#E4F6EE', color: '#119C6A' },
    'Closed': { bg: '#F4F6F8', color: '#7B8895' },
    'Not Interested': { bg: '#FCEAEA', color: '#E04848' },
  }

  return (
    <div className="page-inner">
      <div className="page-head">
        <div>
          <div className="page-title">My Inquiries</div>
          <div className="page-sub">Manage and follow up on all property inquiries assigned to you</div>
        </div>
      </div>

      {/* Tab Cards */}
      <div className="itabs">
        {[
          { id: 'fresh', label: 'Fresh Inquiries', count: 35, desc: 'New inquiries not yet contacted' },
          { id: 'followup', label: 'My Follow-ups', count: 40, desc: 'Inquiries requiring follow-up action' },
          { id: 'all', label: 'All Inquiries', count: 160, desc: 'Complete inquiry history' },
        ].map(t => (
          <div
            key={t.id}
            className={`itab ${tab === t.id ? 'active' : ''}`}
            onClick={() => setTab(t.id as Tab)}
          >
            <div className="itab-count">{t.count}</div>
            <div className="itab-name">{t.label}</div>
            <div className="itab-desc">{t.desc}</div>
          </div>
        ))}
      </div>

      {/* Table Card */}
      <div className="card">
        {/* Filter toolbar */}
        <div className="ifilter">
          <div className="search-wrap">
            <span className="search-icon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
            </span>
            <input
              className="field-input"
              style={{ width: 200 }}
              placeholder="Search by name or ID..."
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
            {['≤ 40 Lac', '≤ 50 Lac', '≤ 65 Lac', '≤ 75 Lac', '≤ 1 Cr', '1–1.5 Cr'].map(b => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>

          {filterCount > 0 && (
            <button className="btn btn-ghost btn-sm" onClick={clearAll}>
              Clear All
              <span className="badge b-brand" style={{ marginLeft: 4 }}>{filterCount}</span>
            </button>
          )}

          <span style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--ink-3)' }}>
            {filtered.length} records
          </span>
        </div>

        {/* Table */}
        <div style={{ overflowX: 'auto' }}>
          <table className="tbl tbl-leads">
            <thead>
              <tr>
                <th>#</th>
                <th>Status</th>
                <th>Lead ID</th>
                <th>Type</th>
                <th>Property Type</th>
                <th>Locality</th>
                <th>Budget</th>
                <th>Area</th>
                {tab === 'followup' && <th>Follow-up Date</th>}
                <th>Contact</th>
                <th>Contact No.</th>
                <th>Source</th>
                <th>Inquiry Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.slice(0, 50).map((row, i) => (
                <tr key={row.id}>
                  <td style={{ color: 'var(--ink-3)', fontSize: 12 }}>{i + 1}</td>
                  <td>
                    <StatusPill status={row.status} />
                  </td>
                  <td style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 12, fontWeight: 600, color: 'var(--ink)' }}>
                    {row.id}
                  </td>
                  <td>
                    <span className={`badge ${row.type === 'Buy' ? 'b-brand' : 'b-info'}`}>{row.type}</span>
                  </td>
                  <td style={{ color: 'var(--ink)', fontWeight: 500 }}>{row.propertyType}</td>
                  <td>
                    <div style={{ fontSize: 13, color: 'var(--ink)' }}>{row.localities[0]}</div>
                    <div style={{ fontSize: 11, color: 'var(--ink-3)' }}>{row.city}</div>
                  </td>
                  <td style={{ fontWeight: 600, color: 'var(--ink)', whiteSpace: 'nowrap' }}>{row.budget}</td>
                  <td style={{ fontSize: 12, color: 'var(--ink-2)', whiteSpace: 'nowrap' }}>{row.area}</td>
                  {tab === 'followup' && (
                    <td style={{ fontSize: 12, color: 'var(--warn)', fontWeight: 600 }}>
                      {row.followUpDate ? formatDate(row.followUpDate) : '—'}
                    </td>
                  )}
                  <td style={{ fontWeight: 500, color: 'var(--ink)' }}>{row.contactName}</td>
                  <td style={{ fontFamily: 'monospace', fontSize: 12.5 }}>
                    {row.contactNo.slice(0, 5)}XXXXX
                  </td>
                  <td>
                    <span style={{ fontSize: 12, color: 'var(--ink-3)' }}>{row.source}</span>
                  </td>
                  <td style={{ fontSize: 12, color: 'var(--ink-3)', whiteSpace: 'nowrap' }}>
                    {formatDate(row.inquiryDate)}
                  </td>
                  <td>
                    <button
                      className="btn btn-ghost btn-sm"
                      onClick={() => setDrawerItem(row)}
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Drawer */}
      {drawerItem && (
        <>
          <div className="drawer-overlay" onClick={() => setDrawerItem(null)} />
          <div className="drawer">
            <div className="drawer-head">
              <div>
                <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--ink)' }}>Inquiry Details</div>
                <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>{drawerItem.id}</div>
              </div>
              <CloseBtn onClick={() => setDrawerItem(null)} />
            </div>
            <div className="drawer-body">
              {/* Next Action */}
              <div style={{ background: 'var(--brand-soft)', border: '1px solid var(--brand-soft-2)', borderRadius: 'var(--r-md)', padding: '12px 14px', marginBottom: 20 }}>
                <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.06em', color: 'var(--brand)', marginBottom: 4 }}>
                  Next Recommended Action
                </div>
                <div style={{ fontSize: 13.5, color: 'var(--ink)', fontWeight: 500 }}>
                  {drawerItem.status === 'Fresh' ? 'Call the lead and introduce the project' :
                   drawerItem.status === 'Follow-up' ? 'Schedule a site visit this week' :
                   drawerItem.status === 'Site Visit' ? 'Send pricing proposal and floor plans' :
                   'Follow up on final decision'}
                </div>
              </div>

              {/* Buyer Info */}
              <DrawerSection title="Buyer Information">
                <DrawerRow label="Contact Name" value={drawerItem.contactName} />
                <DrawerRow label="Phone" value={drawerItem.contactNo.slice(0, 5) + 'XXXXX'} />
                <DrawerRow label="Status" value={<StatusPill status={drawerItem.status} />} />
                <DrawerRow label="Source" value={drawerItem.source} />
              </DrawerSection>

              {/* Project Info */}
              <DrawerSection title="Inquiry Requirements">
                <DrawerRow label="Listing Type" value={<span className={`badge ${drawerItem.type === 'Buy' ? 'b-brand' : 'b-info'}`}>{drawerItem.type}</span>} />
                <DrawerRow label="Property Type" value={drawerItem.propertyType} />
                <DrawerRow label="Localities" value={drawerItem.localities.join(', ')} />
                <DrawerRow label="Budget" value={drawerItem.budget} />
                <DrawerRow label="Area" value={drawerItem.area} />
                <DrawerRow label="City" value={drawerItem.city} />
                <DrawerRow label="Inquiry Date" value={formatDate(drawerItem.inquiryDate)} />
              </DrawerSection>

              {/* Activity Timeline */}
              <DrawerSection title="Activity Timeline">
                {drawerItem.activityTimeline?.map((act, i) => (
                  <div key={i} style={{ display: 'flex', gap: 12, marginBottom: 14, position: 'relative' }}>
                    <div style={{ width: 8, height: 8, background: 'var(--brand)', borderRadius: '50%', marginTop: 5, flexShrink: 0, zIndex: 1 }} />
                    {i < (drawerItem.activityTimeline?.length ?? 0) - 1 && (
                      <div style={{ position: 'absolute', left: 3.5, top: 14, bottom: -14, width: 1, background: 'var(--line)' }} />
                    )}
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>{act.type}</div>
                      <div style={{ fontSize: 12, color: 'var(--ink-3)', margin: '2px 0' }}>{act.note}</div>
                      <div style={{ fontSize: 11, color: 'var(--ink-4)' }}>{formatDate(act.date)} · by {act.by}</div>
                    </div>
                  </div>
                ))}
              </DrawerSection>

              <div style={{ marginTop: 20, display: 'flex', gap: 10 }}>
                <button className="btn btn-primary" style={{ flex: 1 }}>Log Activity</button>
                <button className="btn btn-ghost" style={{ flex: 1 }}>Schedule Visit</button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

function DrawerSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.07em', color: 'var(--ink-3)', marginBottom: 10 }}>
        {title}
      </div>
      <div style={{ background: 'var(--surface-2)', border: '1px solid var(--line-2)', borderRadius: 'var(--r-md)', overflow: 'hidden' }}>
        {children}
      </div>
    </div>
  )
}

function DrawerRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', padding: '9px 14px', borderBottom: '1px solid var(--line-2)' }}>
      <div style={{ width: 130, fontSize: 12, color: 'var(--ink-3)', flexShrink: 0 }}>{label}</div>
      <div style={{ fontSize: 13, color: 'var(--ink)', fontWeight: 500 }}>{value}</div>
    </div>
  )
}
