'use client'
import { useState } from 'react'
import { useApp } from '@/contexts/AppContext'
import { MONTHS } from '@/lib/data'
import { greeting } from '@/lib/utils'
import { Seg, KpiCard, Badge } from '@/components/ui'
import { AreaChart, Sparkline } from '@/components/charts'

const QUICK_ACTIONS = [
  {
    id: 'projects',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#F26722" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
        <polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
    iconBg: '#FEF0E7',
    count: '5',
    title: 'Total Projects',
    desc: 'Manage all your active projects',
  },
  {
    id: 'tenders',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#3B7DD8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <polyline points="14 2 14 8 20 8"/>
        <line x1="16" y1="13" x2="8" y2="13"/>
        <line x1="16" y1="17" x2="8" y2="17"/>
      </svg>
    ),
    iconBg: '#E8F0FB',
    count: '312',
    title: 'Property Tenders',
    desc: 'Active government tenders in Gujarat',
  },
  {
    id: 'leads',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#119C6A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    iconBg: '#E4F6EE',
    count: '840',
    title: 'Lead Pipeline',
    desc: 'Total leads across all projects',
  },
  {
    id: 'marketing',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7C5CE0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
      </svg>
    ),
    iconBg: '#EEEAFB',
    count: '6',
    title: 'Marketing Hub',
    desc: 'Active campaigns across channels',
  },
]

const PROJECT_COLORS: Record<string, string> = {
  p1: 'linear-gradient(135deg, #F26722 0%, #C2480C 100%)',
  p2: 'linear-gradient(135deg, #119C6A 0%, #0D8058 100%)',
  p3: 'linear-gradient(135deg, #3B7DD8 0%, #2563C4 100%)',
  p4: 'linear-gradient(135deg, #7C5CE0 0%, #6040C8 100%)',
  p5: 'linear-gradient(135deg, #11A8A0 0%, #0D8A82 100%)',
}

export default function DashboardPage() {
  const { currentProject, setCurrentRoute } = useApp()
  const [trendSeg, setTrendSeg] = useState('Revenue')

  const trendData =
    trendSeg === 'Revenue' ? currentProject.revSeries :
    trendSeg === 'Leads' ? currentProject.leadSeries :
    currentProject.visitSeries

  const prevData =
    trendSeg === 'Revenue' ? currentProject.prevRevSeries : undefined

  const { funnel, channels, kpis } = currentProject

  return (
    <div className="page-inner">
      {/* Hero */}
      <div className="phero">
        <div className="phero-left">
          <div style={{ fontSize: 13, color: 'var(--ink-3)', marginBottom: 6 }}>
            {greeting()}, Rajan 👋
          </div>
          <h1 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 26, fontWeight: 800, color: 'var(--ink)', lineHeight: 1.15, marginBottom: 10 }}>
            {currentProject.name}
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8, flexWrap: 'wrap' }}>
            <span className="badge b-brand">{currentProject.type}</span>
            <span style={{ fontSize: 12, color: 'var(--ink-3)' }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: 3, verticalAlign: 'middle' }}>
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
              </svg>
              {currentProject.area}, {currentProject.city}
            </span>
          </div>
          <div style={{ fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.6, marginBottom: 20, maxWidth: 420 }}>
            {currentProject.config} · possession {currentProject.possession}. {currentProject.kpis.bookings} bookings confirmed.{' '}
            {currentProject.description.split('.').slice(2).join('.')}
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn btn-primary" onClick={() => setCurrentRoute('projects')}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
              </svg>
              View Project
            </button>
            <button className="btn btn-ghost">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              Export Snapshot
            </button>
          </div>
        </div>
        <div
          className="phero-right"
          style={{ background: PROJECT_COLORS[currentProject.id] || PROJECT_COLORS.p1 }}
        >
          <div className="phero-fade" />
          <div className="phero-label">{currentProject.name}</div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="qa-grid">
        {QUICK_ACTIONS.map(qa => (
          <div key={qa.id} className="qa-card" onClick={() => setCurrentRoute(qa.id as any)}>
            <div className="qa-icon" style={{ background: qa.iconBg }}>
              {qa.icon}
            </div>
            <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 22, fontWeight: 700, color: 'var(--ink)' }}>
              {qa.id === 'leads' ? kpis.leads.toLocaleString() : qa.count}
            </div>
            <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--ink)', marginBottom: 3 }}>{qa.title}</div>
            <div style={{ fontSize: 12, color: 'var(--ink-3)', marginBottom: 10 }}>{qa.desc}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--brand)', fontWeight: 600 }}>
              View details
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="m9 18 6-6-6-6"/>
              </svg>
            </div>
          </div>
        ))}
      </div>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
        <KpiCard
          label="Revenue"
          value={kpis.revenue}
          delta={12.4}
          deltaLabel="vs last period"
          sparkData={currentProject.revSeries}
          sparkColor="#F26722"
        />
        <KpiCard
          label="Total Leads"
          value={kpis.leads.toLocaleString()}
          delta={8.2}
          deltaLabel="this quarter"
          sparkData={currentProject.leadSeries}
          sparkColor="#3B7DD8"
        />
        <KpiCard
          label="Site Visits"
          value={kpis.visits.toLocaleString()}
          delta={5.6}
          deltaLabel="this month"
          sparkData={currentProject.visitSeries}
          sparkColor="#119C6A"
        />
        <KpiCard
          label="Bookings"
          value={`${kpis.bookings}/${currentProject.totalUnits}`}
          delta={-2.1}
          deltaLabel="conversion rate"
          sparkData={currentProject.revSeries.map((v, i) => Math.round(v * 0.15 + i * 0.3))}
          sparkColor="#7C5CE0"
        />
      </div>

      {/* Performance Trend */}
      <div className="card" style={{ marginBottom: 24 }}>
        <div className="card-head">
          <div>
            <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--ink)' }}>Performance Trend</div>
            <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2 }}>12-month view · Jul – Jun</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 12, color: 'var(--ink-3)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <span style={{ width: 20, height: 2, background: 'var(--brand)', display: 'inline-block', borderRadius: 2 }} />
                This period
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <span style={{ width: 20, height: 2, background: '#D8DEE4', display: 'inline-block', borderRadius: 2, borderTop: '2px dashed #D8DEE4' }} />
                Previous
              </span>
            </div>
            <Seg
              options={['Revenue', 'Leads', 'Visits']}
              value={trendSeg}
              onChange={setTrendSeg}
            />
          </div>
        </div>
        <div style={{ padding: '20px 20px 8px' }}>
          <AreaChart
            data={trendData}
            prevData={prevData}
            labels={MONTHS}
            height={200}
          />
        </div>
      </div>

      {/* Two column row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Funnel */}
        <div className="card">
          <div className="card-head">
            <div>
              <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--ink)' }}>Lead Conversion Funnel</div>
              <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2 }}>Current project pipeline</div>
            </div>
            <Badge variant="brand">{funnel[0].count} total</Badge>
          </div>
          <div className="card-pad">
            <div className="funnel">
              {funnel.map((stage, i) => (
                <div key={i} className="fstage">
                  <div className="fstage-label">{stage.label}</div>
                  <div className="fbar">
                    <div
                      className="fbar-fill"
                      style={{
                        width: `${stage.pct}%`,
                        background: stage.color,
                        opacity: 0.85,
                      }}
                    />
                  </div>
                  <div className="fstage-count">{stage.count}</div>
                  <div className="fstage-pct">{stage.pct}%</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Channels */}
        <div className="card">
          <div className="card-head">
            <div>
              <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--ink)' }}>Lead Channels</div>
              <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2 }}>Source-wise breakdown</div>
            </div>
          </div>
          <div className="card-pad">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr auto auto auto', gap: '0 12px', marginBottom: 8 }}>
              {['Channel', 'Leads', 'CPL', 'Conv.'].map(h => (
                <div key={h} style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.06em', color: 'var(--ink-3)', paddingBottom: 8, borderBottom: '1px solid var(--line-2)' }}>
                  {h}
                </div>
              ))}
            </div>
            {channels.map((ch, i) => (
              <div key={i} className="channel-row" style={{ display: 'grid', gridTemplateColumns: '1fr auto auto auto', gap: '0 12px', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div className="channel-dot" style={{ background: ch.color }} />
                  <span style={{ fontSize: 13, color: 'var(--ink-2)' }}>{ch.name}</span>
                </div>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)', textAlign: 'right' }}>{ch.leads}</div>
                <div style={{ fontSize: 12, color: 'var(--ink-3)', textAlign: 'right' }}>{ch.cpl}</div>
                <div>
                  <span className="badge b-pos" style={{ fontSize: 11 }}>{ch.conv}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
