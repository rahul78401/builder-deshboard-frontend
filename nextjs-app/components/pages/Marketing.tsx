'use client'
import { useState } from 'react'
import { useApp } from '@/contexts/AppContext'

const CAMPAIGNS = [
  { id: 'c1', name: 'Festive Season Offer – Shilp Skyline', channel: 'Meta Ads', status: 'Active', budget: '₹45,000', spent: '₹32,400', leads: 142, cpl: '₹228', conv: '9.2%', start: '2024-06-01', end: '2024-06-30' },
  { id: 'c2', name: 'Aurum Greens Villa Launch', channel: 'Google Ads', status: 'Active', budget: '₹60,000', spent: '₹41,200', leads: 88, cpl: '₹468', conv: '7.1%', start: '2024-05-15', end: '2024-06-20' },
  { id: 'c3', name: 'Marina Heights Premium Branding', channel: 'Housing.com', status: 'Paused', budget: '₹80,000', spent: '₹56,000', leads: 210, cpl: '₹267', conv: '8.5%', start: '2024-04-01', end: '2024-05-31' },
  { id: 'c4', name: 'Orchid Square Bulk WhatsApp', channel: 'Bulk Messaging', status: 'Completed', budget: '₹12,000', spent: '₹11,800', leads: 340, cpl: '₹35', conv: '12.1%', start: '2024-03-10', end: '2024-04-10' },
  { id: 'c5', name: 'Vatika Riverfront Pre-Launch', channel: '99acres', status: 'Active', budget: '₹70,000', spent: '₹28,600', leads: 156, cpl: '₹183', conv: '6.8%', start: '2024-06-05', end: '2024-07-05' },
]

const CHANNELS_PERF = [
  { name: 'Housing.com', leads: 780, spend: '₹1.56 L', cpl: '₹200', roi: '3.8x', color: '#F26722' },
  { name: 'Meta Ads', leads: 662, spend: '₹98,600', cpl: '₹149', roi: '4.9x', color: '#3B7DD8' },
  { name: 'Google Ads', leads: 416, spend: '₹1.78 L', cpl: '₹428', roi: '2.4x', color: '#7C5CE0' },
  { name: '99acres', leads: 540, spend: '₹1.21 L', cpl: '₹224', roi: '3.2x', color: '#119C6A' },
  { name: 'Bulk Messaging', leads: 892, spend: '₹24,800', cpl: '₹28', roi: '11.4x', color: '#E8A013' },
  { name: 'MagicBricks', leads: 248, spend: '₹68,400', cpl: '₹276', roi: '2.8x', color: '#11A8A0' },
]

const STATUS_COLORS: Record<string, { bg: string; color: string }> = {
  Active: { bg: '#E4F6EE', color: '#119C6A' },
  Paused: { bg: '#FBF1DC', color: '#E8A013' },
  Completed: { bg: '#E8F0FB', color: '#3B7DD8' },
}

export default function MarketingPage() {
  const { currentProject } = useApp()
  const [search, setSearch] = useState('')

  const kpis = [
    { label: 'Active Campaigns', value: '3', delta: '+1 this month', color: '#FEF0E7' },
    { label: 'Total Leads', value: '2,978', delta: '+18.2% MTD', color: '#E4F6EE' },
    { label: 'Total Ad Spend', value: '₹6.22 L', delta: 'This period', color: '#E8F0FB' },
    { label: 'Avg. CPL', value: '₹209', delta: '-12.4% vs prev', color: '#EEEAFB' },
  ]

  const funnelData = [
    { label: 'Impressions', value: 2840000, pct: 100, color: '#3B7DD8' },
    { label: 'Clicks', value: 42600, pct: 1.5, color: '#7C5CE0' },
    { label: 'Lead Forms', value: 2978, pct: 0.1, color: '#F26722' },
    { label: 'Qualified', value: 843, pct: 0.03, color: '#E8A013' },
    { label: 'Converted', value: 186, pct: 0.007, color: '#119C6A' },
  ]

  const filtered = CAMPAIGNS.filter(c =>
    !search || c.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="page-inner">
      <div className="page-head">
        <div>
          <div className="page-title">Marketing Hub</div>
          <div className="page-sub">Track campaigns, channel performance, and ROI across all projects</div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn btn-ghost">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/>
            </svg>
            Export Report
          </button>
          <button className="btn btn-primary">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            New Campaign
          </button>
        </div>
      </div>

      {/* KPI Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
        {kpis.map(k => (
          <div className="kpi" key={k.label}>
            <div className="kpi-label">{k.label}</div>
            <div className="kpi-val" style={{ fontSize: 24 }}>{k.value}</div>
            <div className="kpi-foot">{k.delta}</div>
          </div>
        ))}
      </div>

      {/* Two column */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
        {/* Channel Performance */}
        <div className="card">
          <div className="card-head">
            <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--ink)' }}>Channel Performance</div>
          </div>
          <div className="card-pad">
            <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr 1fr', gap: '0 12px', marginBottom: 8 }}>
              {['Channel', 'Leads', 'Spend', 'CPL', 'ROI'].map(h => (
                <div key={h} style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.06em', color: 'var(--ink-3)', paddingBottom: 8, borderBottom: '1px solid var(--line-2)' }}>
                  {h}
                </div>
              ))}
            </div>
            {CHANNELS_PERF.map((ch, i) => (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr 1fr', gap: '0 12px', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid var(--line-2)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: ch.color, flexShrink: 0 }} />
                  <span style={{ fontSize: 12.5, color: 'var(--ink-2)' }}>{ch.name}</span>
                </div>
                <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--ink)' }}>{ch.leads}</div>
                <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>{ch.spend}</div>
                <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>{ch.cpl}</div>
                <div>
                  <span className="badge b-pos" style={{ fontSize: 11 }}>{ch.roi}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Marketing Funnel */}
        <div className="card">
          <div className="card-head">
            <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--ink)' }}>Marketing Funnel</div>
            <span className="badge b-neutral">All campaigns</span>
          </div>
          <div className="card-pad">
            <div className="funnel">
              {funnelData.map((stage, i) => (
                <div key={i} className="fstage">
                  <div className="fstage-label">{stage.label}</div>
                  <div className="fbar">
                    <div
                      className="fbar-fill"
                      style={{
                        width: `${Math.max((stage.value / funnelData[0].value) * 100, 2)}%`,
                        background: stage.color,
                        opacity: 0.85,
                      }}
                    />
                  </div>
                  <div className="fstage-count" style={{ width: 70 }}>{stage.value.toLocaleString()}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Campaign Table */}
      <div className="card">
        <div className="card-head">
          <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--ink)' }}>Campaigns</div>
          <div className="search-wrap">
            <span className="search-icon">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
            </span>
            <input
              className="field-input"
              style={{ width: 200 }}
              placeholder="Search campaigns..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table className="tbl">
            <thead>
              <tr>
                <th>Campaign</th>
                <th>Channel</th>
                <th>Status</th>
                <th>Budget</th>
                <th>Spent</th>
                <th>Leads</th>
                <th>CPL</th>
                <th>Conv.</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(c => {
                const sc = STATUS_COLORS[c.status]
                const spentPct = parseInt(c.spent.replace(/[₹,]/g, '')) / parseInt(c.budget.replace(/[₹,]/g, '')) * 100
                return (
                  <tr key={c.id}>
                    <td>
                      <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--ink)', maxWidth: 200 }}>{c.name}</div>
                      <div style={{ fontSize: 11, color: 'var(--ink-3)' }}>{c.start} → {c.end}</div>
                    </td>
                    <td>
                      <span className="badge b-neutral">{c.channel}</span>
                    </td>
                    <td>
                      <span style={{ background: sc.bg, color: sc.color, fontSize: 11.5, fontWeight: 600, padding: '3px 10px', borderRadius: 99 }}>
                        {c.status}
                      </span>
                    </td>
                    <td style={{ fontWeight: 600, color: 'var(--ink)' }}>{c.budget}</td>
                    <td>
                      <div style={{ fontSize: 12.5, color: 'var(--ink)', marginBottom: 3 }}>{c.spent}</div>
                      <div style={{ height: 4, borderRadius: 99, background: 'var(--bg-2)', width: 60, overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: `${spentPct}%`, background: 'var(--brand)', borderRadius: 99 }} />
                      </div>
                    </td>
                    <td style={{ fontWeight: 700, color: 'var(--ink)', fontFamily: 'Space Grotesk, sans-serif' }}>{c.leads}</td>
                    <td style={{ color: 'var(--ink-2)' }}>{c.cpl}</td>
                    <td>
                      <span className="badge b-pos">{c.conv}</span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button className="btn btn-ghost btn-sm">View</button>
                        {c.status === 'Active' && <button className="btn btn-ghost btn-sm">Pause</button>}
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
