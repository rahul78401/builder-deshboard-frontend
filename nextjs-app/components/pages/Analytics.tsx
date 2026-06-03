'use client'
import { useState } from 'react'
import { useApp } from '@/contexts/AppContext'
import { MONTHS } from '@/lib/data'
import { Seg, KpiCard } from '@/components/ui'
import { AreaChart, DonutChart, BarList } from '@/components/charts'

export default function AnalyticsPage() {
  const { currentProject } = useApp()
  const [period, setPeriod] = useState('Monthly')

  const sourceData = currentProject.channels.map(ch => ({
    label: ch.name,
    value: ch.leads,
    color: ch.color,
  }))

  const conversionSteps = currentProject.funnel.map(f => ({
    label: f.label,
    value: f.pct,
    color: f.color,
    suffix: '%',
  }))

  const performanceRows = [
    { metric: 'Total Leads', current: currentProject.kpis.leads, prev: Math.round(currentProject.kpis.leads * 0.88), change: '+12.4%', pos: true },
    { metric: 'Site Visits', current: currentProject.kpis.visits, prev: Math.round(currentProject.kpis.visits * 0.94), change: '+6.1%', pos: true },
    { metric: 'Bookings', current: currentProject.kpis.bookings, prev: Math.round(currentProject.kpis.bookings * 1.08), change: '-7.4%', pos: false },
    { metric: 'Avg CPL', current: currentProject.kpis.cpl, prev: '₹1,960', change: '-7.1%', pos: true },
    { metric: 'Conv. Rate', current: currentProject.kpis.convRate, prev: '6.9%', change: '+0.7pp', pos: true },
    { metric: 'Revenue', current: currentProject.kpis.revenue, prev: '₹33.8 Cr', change: '+13.6%', pos: true },
  ]

  return (
    <div className="page-inner">
      <div className="page-head">
        <div>
          <div className="page-title">Analytics</div>
          <div className="page-sub">In-depth performance metrics for {currentProject.name}</div>
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <Seg options={['Monthly', 'Quarterly', 'Yearly']} value={period} onChange={setPeriod} />
          <button className="btn btn-ghost">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            Export
          </button>
        </div>
      </div>

      {/* KPI Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
        <KpiCard label="Total Revenue" value={currentProject.kpis.revenue} delta={13.6} deltaLabel="vs prev period" sparkData={currentProject.revSeries} sparkColor="#F26722" />
        <KpiCard label="Total Leads" value={currentProject.kpis.leads} delta={12.4} deltaLabel="this period" sparkData={currentProject.leadSeries} sparkColor="#3B7DD8" />
        <KpiCard label="Bookings" value={currentProject.kpis.bookings} delta={-7.4} deltaLabel="this period" sparkData={currentProject.visitSeries} sparkColor="#7C5CE0" />
        <KpiCard label="Avg CPL" value={currentProject.kpis.cpl} delta={7.1} deltaLabel="cost reduction" />
      </div>

      {/* Revenue Trend */}
      <div className="card" style={{ marginBottom: 24 }}>
        <div className="card-head">
          <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--ink)' }}>Revenue Trend</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 12, color: 'var(--ink-3)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <span style={{ width: 16, height: 2, background: 'var(--brand)', display: 'inline-block' }} />
              Current
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <span style={{ width: 16, height: 2, background: '#D8DEE4', display: 'inline-block', borderTop: '2px dashed #D8DEE4' }} />
              Previous
            </span>
          </div>
        </div>
        <div style={{ padding: '20px 20px 8px' }}>
          <AreaChart
            data={currentProject.revSeries}
            prevData={currentProject.prevRevSeries}
            labels={MONTHS}
            height={200}
          />
        </div>
      </div>

      {/* Two column */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
        {/* Lead Sources Donut */}
        <div className="card">
          <div className="card-head">
            <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--ink)' }}>Lead Sources</div>
          </div>
          <div className="card-pad" style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
            <DonutChart
              segments={currentProject.channels.map(ch => ({
                value: ch.leads,
                color: ch.color,
                label: ch.name,
              }))}
              size={140}
              thickness={28}
            />
            <div style={{ flex: 1 }}>
              {currentProject.channels.map(ch => (
                <div key={ch.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '5px 0', borderBottom: '1px solid var(--line-2)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 13 }}>
                    <span style={{ width: 8, height: 8, borderRadius: '50%', background: ch.color, flexShrink: 0 }} />
                    {ch.name}
                  </div>
                  <div style={{ display: 'flex', gap: 12, fontSize: 12 }}>
                    <span style={{ fontWeight: 600, color: 'var(--ink)' }}>{ch.leads}</span>
                    <span style={{ color: 'var(--ink-3)' }}>{((ch.leads / currentProject.kpis.leads) * 100).toFixed(1)}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Conversion Funnel */}
        <div className="card">
          <div className="card-head">
            <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--ink)' }}>Conversion Funnel</div>
          </div>
          <div className="card-pad">
            <div className="funnel">
              {currentProject.funnel.map((stage, i) => (
                <div key={i} className="fstage">
                  <div className="fstage-label">{stage.label}</div>
                  <div className="fbar">
                    <div className="fbar-fill" style={{ width: `${stage.pct}%`, background: stage.color, opacity: 0.85 }} />
                  </div>
                  <div className="fstage-count">{stage.count}</div>
                  <div className="fstage-pct">{stage.pct}%</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Performance Table */}
      <div className="card">
        <div className="card-head">
          <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--ink)' }}>Performance Summary</div>
          <span className="badge b-brand">vs previous period</span>
        </div>
        <table className="tbl">
          <thead>
            <tr>
              <th>Metric</th>
              <th>Current Period</th>
              <th>Previous Period</th>
              <th>Change</th>
              <th>Trend</th>
            </tr>
          </thead>
          <tbody>
            {performanceRows.map(row => (
              <tr key={row.metric}>
                <td style={{ fontWeight: 600, color: 'var(--ink)' }}>{row.metric}</td>
                <td style={{ fontWeight: 700, color: 'var(--ink)', fontFamily: 'Space Grotesk, sans-serif' }}>{row.current}</td>
                <td style={{ color: 'var(--ink-3)' }}>{row.prev}</td>
                <td>
                  <span style={{ color: row.pos ? 'var(--pos)' : 'var(--neg)', fontWeight: 600, fontSize: 12.5 }}>
                    {row.pos ? '↑' : '↓'} {row.change}
                  </span>
                </td>
                <td>
                  <div style={{ width: 60, height: 24 }}>
                    <svg width="60" height="24" viewBox="0 0 60 24">
                      <polyline
                        points={Array.from({ length: 6 }, (_, i) => `${i * 12},${12 + (Math.random() - 0.5) * 10}`).join(' ')}
                        fill="none"
                        stroke={row.pos ? 'var(--pos)' : 'var(--neg)'}
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
