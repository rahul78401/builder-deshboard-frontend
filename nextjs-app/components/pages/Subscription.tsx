'use client'
import Image from 'next/image'
import { billingHistory } from '@/lib/data'
import { formatDate } from '@/lib/utils'

const PLAN_FEATURES = [
  '5 Active Projects',
  '50 Lead Credits / month',
  '12 Team Members',
  'AI Features Access',
  'Advanced Analytics',
  'Property Tenders',
  'Priority Support',
  'API Access',
]

const SERVICES = [
  {
    name: 'Lead Credits',
    used: 17,
    total: 50,
    unit: 'credits',
    color: '#F26722',
    bg: '#FEF0E7',
  },
  {
    name: 'AI Voice Calls',
    used: 284,
    total: 500,
    unit: 'minutes',
    color: '#3B7DD8',
    bg: '#E8F0FB',
  },
  {
    name: 'Bulk Messages',
    used: 1840,
    total: 5000,
    unit: 'messages',
    color: '#119C6A',
    bg: '#E4F6EE',
  },
]

const SUPPORT_CARDS = [
  { icon: '✉', title: 'Email Support', desc: 'support@addressbox.in', badge: '24h response' },
  { icon: '📞', title: 'Phone Support', desc: '+91 79 4800 0000', badge: '9am–6pm' },
  { icon: '📚', title: 'Documentation', desc: 'docs.addressbox.in', badge: 'Always available' },
  { icon: '👥', title: 'Community', desc: 'community.addressbox.in', badge: '2,400 members' },
]

export default function SubscriptionPage() {
  const renewalDate = '15 June 2025'
  const daysLeft = 12
  const totalDays = 365

  return (
    <div className="page-inner">
      <div className="page-head">
        <div>
          <div className="page-title">Subscription & Billing</div>
          <div className="page-sub">Manage your plan, usage, and billing information</div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn btn-ghost">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            Download Invoice
          </button>
          <button className="btn btn-ghost">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
            Contact Support
          </button>
        </div>
      </div>

      {/* Plan Hero */}
      <div className="plan-hero" style={{ marginBottom: 24 }}>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 20 }}>
            <Image src="/sub-shield.png" alt="Plan Shield" width={64} height={64} style={{ objectFit: 'contain' }} />
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginBottom: 4 }}>
                Current Plan
              </div>
              <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 30, fontWeight: 800, color: '#fff', lineHeight: 1.1 }}>
                Platinum Plan
              </div>
              <span style={{ background: '#E4F6EE', color: '#119C6A', fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 99, display: 'inline-block', marginTop: 6 }}>
                Active
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 32, marginBottom: 24 }}>
            <div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 4 }}>Renewal Date</div>
              <div style={{ fontSize: 15, fontWeight: 700, color: '#fff' }}>{renewalDate}</div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 4 }}>Days Remaining</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ position: 'relative', width: 44, height: 44 }}>
                  <svg viewBox="0 0 44 44" width="44" height="44" style={{ transform: 'rotate(-90deg)' }}>
                    <circle cx="22" cy="22" r="18" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="4" />
                    <circle
                      cx="22" cy="22" r="18"
                      fill="none"
                      stroke="#F26722"
                      strokeWidth="4"
                      strokeDasharray={`${(daysLeft / totalDays) * 113.1} 113.1`}
                    />
                  </svg>
                  <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 800, color: '#fff' }}>
                    {daysLeft}
                  </div>
                </div>
                <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)' }}>days left</div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.07em', color: 'rgba(255,255,255,0.5)', marginBottom: 12 }}>
            Plan Features
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px 24px' }}>
            {PLAN_FEATURES.map(f => (
              <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'rgba(255,255,255,0.85)' }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#F26722" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                {f}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Usage KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
        {[
          { label: 'Active Projects', value: '∞', sub: 'Unlimited', color: 'var(--brand-soft)', iconColor: 'var(--brand)' },
          { label: 'Lead Access', value: '17/50', sub: '33 credits left', color: '#E8F0FB', iconColor: '#3B7DD8' },
          { label: 'Team Members', value: '12/12', sub: 'At limit', color: '#FCEAEA', iconColor: '#E04848' },
          { label: 'API Calls', value: '4,280', sub: 'This month', color: '#E4F6EE', iconColor: '#119C6A' },
        ].map(k => (
          <div className="kpi" key={k.label}>
            <div className="kpi-top">
              <div>
                <div className="kpi-label">{k.label}</div>
                <div className="kpi-val" style={{ fontSize: 24 }}>{k.value}</div>
              </div>
              <div style={{ width: 40, height: 40, background: k.color, borderRadius: 'var(--r-md)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={k.iconColor} strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              </div>
            </div>
            <div className="kpi-foot">{k.sub}</div>
          </div>
        ))}
      </div>

      {/* Service Usage */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 24 }}>
        {SERVICES.map(s => (
          <div className="card card-pad" key={s.name}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
              <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--ink)' }}>{s.name}</div>
              <span style={{ background: s.bg, color: s.color, fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 99 }}>
                {Math.round((s.used / s.total) * 100)}% used
              </span>
            </div>
            <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 24, fontWeight: 700, color: 'var(--ink)', marginBottom: 4 }}>
              {s.used.toLocaleString()}
              <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--ink-3)' }}> / {s.total.toLocaleString()} {s.unit}</span>
            </div>
            <div style={{ height: 8, borderRadius: 99, background: 'var(--bg-2)', overflow: 'hidden', marginTop: 10 }}>
              <div style={{ height: '100%', width: `${(s.used / s.total) * 100}%`, background: s.color, borderRadius: 99 }} />
            </div>
          </div>
        ))}
      </div>

      {/* Billing History */}
      <div className="card" style={{ marginBottom: 24 }}>
        <div className="card-head">
          <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--ink)' }}>Billing History</div>
          <button className="btn btn-ghost btn-sm">View All</button>
        </div>
        <table className="tbl">
          <thead>
            <tr>
              <th>Invoice No.</th>
              <th>Date</th>
              <th>Plan</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {billingHistory.map(b => (
              <tr key={b.id}>
                <td style={{ fontFamily: 'monospace', fontSize: 12.5, color: 'var(--ink)' }}>{b.invoiceNo}</td>
                <td>{formatDate(b.date)}</td>
                <td>{b.plan}</td>
                <td style={{ fontWeight: 700, color: 'var(--ink)', fontFamily: 'Space Grotesk, sans-serif' }}>{b.amount}</td>
                <td>
                  <span className="badge b-pos">{b.status}</span>
                </td>
                <td>
                  <button className="btn btn-ghost btn-sm">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                      <polyline points="7 10 12 15 17 10"/>
                      <line x1="12" y1="15" x2="12" y2="3"/>
                    </svg>
                    Download
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Bottom Row: Support + Company Profile */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Support */}
        <div className="card card-pad">
          <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--ink)', marginBottom: 14 }}>Need Help?</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {SUPPORT_CARDS.map(s => (
              <div
                key={s.title}
                style={{
                  border: '1px solid var(--line)',
                  borderRadius: 'var(--r-md)',
                  padding: '12px 14px',
                  cursor: 'pointer',
                  transition: 'box-shadow 0.12s',
                }}
                onMouseEnter={e => (e.currentTarget.style.boxShadow = 'var(--shadow-md)')}
                onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}
              >
                <div style={{ fontSize: 20, marginBottom: 6 }}>{s.icon}</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)', marginBottom: 2 }}>{s.title}</div>
                <div style={{ fontSize: 11.5, color: 'var(--ink-3)', marginBottom: 6 }}>{s.desc}</div>
                <span style={{ background: 'var(--bg-2)', color: 'var(--ink-3)', fontSize: 10.5, fontWeight: 600, padding: '2px 7px', borderRadius: 99 }}>
                  {s.badge}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Company Profile */}
        <div className="card card-pad">
          <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--ink)', marginBottom: 14 }}>Company Profile</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18 }}>
            <div style={{ width: 52, height: 52, borderRadius: 'var(--r-md)', background: 'var(--brand)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 20, fontWeight: 800 }}>
              S
            </div>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--ink)' }}>Shilp Group</div>
              <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>Real Estate Developer · Gujarat</div>
            </div>
          </div>
          {[
            { label: 'Registered Name', value: 'Shilp Buildcon Pvt. Ltd.' },
            { label: 'GSTIN', value: '24AABCS1234A1Z1' },
            { label: 'Address', value: 'B-204, Mondeal Heights, SG Highway, Ahmedabad 380054' },
            { label: 'Contact Email', value: 'admin@shilpgroup.com' },
          ].map(f => (
            <div key={f.label} style={{ display: 'flex', gap: 12, padding: '8px 0', borderBottom: '1px solid var(--line-2)', alignItems: 'flex-start' }}>
              <div style={{ width: 130, fontSize: 12, color: 'var(--ink-3)', flexShrink: 0 }}>{f.label}</div>
              <div style={{ fontSize: 13, color: 'var(--ink)', fontWeight: 500 }}>{f.value}</div>
            </div>
          ))}
          <button className="btn btn-ghost btn-sm" style={{ marginTop: 14 }}>Edit Profile</button>
        </div>
      </div>
    </div>
  )
}
