/* AddressBox — Subscription & Billing */
const { useState: useStateSub, useMemo: useMemoSub } = React;
const Isub = window.I;
const { Card: CardSub, Bar: BarSub, Menu: MenuSub, Delta: DeltaSub } = window.UI;
const { AreaChart: AreaSub, Bars: BarsSub, Spark: SparkSub } = window.Charts;

/* days-remaining ring */
function Ring({ value, total, label }) {
  const r = 52,c = 2 * Math.PI * r,pct = value / total;
  const [v, setV] = useStateSub(0);
  React.useEffect(() => {const t = setTimeout(() => setV(pct), 150);return () => clearTimeout(t);}, [pct]);
  return (
    <div className="ring">
      <svg width="118" height="118" style={{ transform: 'rotate(-90deg)' }}>
        <circle cx="59" cy="59" r={r} fill="none" stroke="rgba(255,255,255,.14)" strokeWidth="9" />
        <circle cx="59" cy="59" r={r} fill="none" stroke="#F26722" strokeWidth="9" strokeLinecap="round"
        strokeDasharray={c} strokeDashoffset={c * (1 - v)} style={{ transition: 'stroke-dashoffset 1.1s cubic-bezier(.4,0,.2,1)' }} />
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <div className="ring-c tnum">{value}</div>
        <div className="ring-l">{label}</div>
      </div>
    </div>);

}

function PlanHero() {
  const meta = [
  ['Status', <span className="sub-badge"><span className="sd"></span>Active</span>],
  ['Billing Cycle', 'Annual Plan'],
  ['Renewal Date', '14 May 2027'],
  ['Member Since', '14 May 2026']];

  return (
    <div className="sub-hero">
      <div className="sub-hero-inner">
        <div className="sub-plan-ico"><img src={window.__resources && window.__resources.subshield || 'assets/sub-shield.png'} alt="Plan" style={{ borderStyle: "solid", borderWidth: "0px", borderRadius: "0px", margin: "0px", padding: "0px", height: "135px", width: "157px" }} /></div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="row gap-10" style={{ alignItems: 'center', flexWrap: 'wrap' }}>
            <h2 style={{ whiteSpace: 'nowrap' }}>Platinum Plan</h2>
          </div>
          <div className="sub-meta">
            {meta.map((m, i) =>
            <div key={i} className="sub-meta-item">
                <div className="sm-lab">{m[0]}</div>
                <div className="sm-val">{m[1]}</div>
              </div>
            )}
          </div>
        </div>
        <div className="sub-ring-wrap">
          <Ring value={345} total={365} label="Days Left" />
          <div className="sub-cta">
            <button className="btn btn-primary"><Isub.upgrade size={16} /> Upgrade Plan</button>
            <button className="btn btn-glass"><Isub.layers size={15} /> Compare Plans</button>
          </div>
        </div>
      </div>
    </div>);

}

function UsageKpis() {
  const cards = [
  { icon: Isub.layers, label: 'Active Services', value: '3', sub: 'all systems operational' },
  { icon: Isub.bolt, label: 'Total Credits Used', value: '1,284', sub: 'this billing cycle' },
  { icon: Isub.spark, label: 'Credits Remaining', value: '3,716', sub: '74% of allocation left' },
  { icon: Isub.rupee, label: 'Current Plan Value', value: '₹2.4 L', sub: 'billed annually' }];

  return (
    <div className="grid" style={{ gridTemplateColumns: 'repeat(4,1fr)', marginBottom: 24 }}>
      {cards.map((c, i) =>
      <div key={i} className="pkpi">
          <div className="pkpi-top"><span className="pkpi-ico"><c.icon size={18} /></span><span className="pkpi-label">{c.label}</span></div>
          <div className="pkpi-val tnum">{c.value}</div>
          <div className="pkpi-sub">{c.sub}</div>
        </div>
      )}
    </div>);

}

const SERVICES = [
{ id: 'leads', ic: Isub.users, bg: 'var(--brand-soft)', c: 'var(--brand)', name: 'AddressBox Leads', sub: 'Lead marketplace access', used: null, unlimited: true, pct: 0, last: 'Today, 9:42 AM', status: ['Unlimited', 'b-brand'] },
{ id: 'call', ic: Isub.phone, bg: 'var(--info-soft)', c: 'var(--info)', name: 'AI Calling', sub: 'Voice agent minutes', used: 17, total: 50, last: 'Yesterday, 4:10 PM', status: ['Active', 'b-pos'] },
{ id: 'video', ic: Isub.video, bg: 'var(--purple-soft)', c: 'var(--purple)', name: 'AI Video', sub: 'Property video credits', used: 12, total: 12, last: '28 May 2026', status: ['Exhausted', 'b-neg'] }];

function ServiceCard({ s }) {
  const pct = s.unlimited ? 100 : Math.round(s.used / s.total * 100);
  const barColor = s.unlimited ? 'var(--brand)' : pct >= 100 ? 'var(--neg)' : pct >= 75 ? '#E8A013' : 'var(--pos)';
  return (
    <div className="svc-card">
      <div className="svc-top">
        <div className="svc-ico" style={{ background: s.bg, color: s.c }}><s.ic size={22} /></div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="svc-name">{s.name}</div>
          <div className="svc-sub">{s.sub}</div>
        </div>
        <span className={`badge ${s.status[1]}`}>{s.status[0]}</span>
      </div>
      <div className="svc-usage">
        {s.unlimited ?
        <span className="su-big">Unlimited</span> :

        <React.Fragment>
            <span className="su-big tnum">{s.used}</span>
            <span className="su-small">/ {s.total} credits used</span>
          </React.Fragment>
        }
        {!s.unlimited && <span className="svc-pct" style={{ color: barColor }}>{pct}%</span>}
      </div>
      <BarSub pct={pct} color={barColor} lg />
      {!s.unlimited && <div className="svc-last" style={{ marginTop: 8 }}>{s.total - s.used} credits remaining</div>}
      <div className="svc-last">Last used · {s.last}</div>
      <div className="svc-foot">
        <button className="btn btn-primary btn-sm"><Isub.plus size={14} /> Buy More</button>
        <button className="btn btn-sm"><Isub.clock size={14} /> View History</button>
      </div>
    </div>);

}

function Analytics() {
  const months = ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'];
  const credits = [680, 740, 820, 910, 1040, 1284];
  const callSeries = [8, 11, 9, 14, 16, 17];
  const leadSeries = [120, 160, 180, 210, 240, 286];
  const videoSeries = [6, 8, 10, 9, 11, 12];
  const mini = [
  { name: 'AI Calling Usage', cur: '17', last: '14', growth: '+21%', series: callSeries, color: '#3B7DD8' },
  { name: 'Lead Consumption', cur: '286', last: '240', growth: '+19%', series: leadSeries, color: '#F26722' },
  { name: 'Video Usage', cur: '12', last: '11', growth: '+9%', series: videoSeries, color: '#7C5CE0' }];

  return (
    <div className="grid" style={{ gridTemplateColumns: '1.7fr 1fr', marginBottom: 24, alignItems: 'stretch' }}>
      <CardSub title="Monthly Credit Usage" sub="Total credits consumed over the last 6 months" icon={Isub.chart}
      actions={<span className="badge b-pos"><Isub.trendUp size={13} /> +23% vs last period</span>}>
        <AreaSub data={credits} labels={months} color="#F26722" height={232} fmt={(v) => Math.round(v)} compare={credits.map((v, i) => i === 0 ? v * 0.9 : credits[i - 1])} />
      </CardSub>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {mini.map((m, i) =>
        <div key={i} className="card" style={{ padding: '15px 18px', flex: 1 }}>
            <div className="row between" style={{ marginBottom: 4 }}>
              <span style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--ink-2)' }}>{m.name}</span>
              <span className="badge b-pos" style={{ fontSize: 10.5 }}>{m.growth}</span>
            </div>
            <div className="row gap-12" style={{ alignItems: 'flex-end' }}>
              <div><div className="disp tnum" style={{ fontSize: 22, fontWeight: 700, color: 'var(--ink)', lineHeight: 1 }}>{m.cur}</div><div style={{ fontSize: 11, color: 'var(--ink-4)', marginTop: 3 }}>this month · was {m.last}</div></div>
              <div style={{ marginLeft: 'auto' }}><SparkSub data={m.series} color={m.color} w={92} h={36} /></div>
            </div>
          </div>
        )}
      </div>
    </div>);

}

const INVOICES = [
{ no: 'INV-2026-0512', date: '14 May 2026', plan: 'Platinum · Annual', amt: '₹2,40,000', status: ['Paid', 'b-pos'] },
{ no: 'INV-2026-0388', date: '14 Apr 2026', plan: 'Gold · Top-up Credits', amt: '₹18,000', status: ['Paid', 'b-pos'] },
{ no: 'INV-2026-0241', date: '14 Mar 2026', plan: 'Gold · Monthly', amt: '₹22,000', status: ['Paid', 'b-pos'] },
{ no: 'INV-2026-0117', date: '14 Feb 2026', plan: 'Gold · Monthly', amt: '₹22,000', status: ['Paid', 'b-pos'] },
{ no: 'INV-2026-0042', date: '14 Jan 2026', plan: 'Silver · Monthly', amt: '₹12,000', status: ['Refunded', 'b-neutral'] }];

function Billing() {
  const [q, setQ] = useStateSub('');
  const [status, setStatus] = useStateSub('All');
  const rows = INVOICES.filter((v) => (status === 'All' || v.status[0] === status) && (q === '' || v.no.toLowerCase().includes(q.toLowerCase()) || v.plan.toLowerCase().includes(q.toLowerCase())));
  return (
    <CardSub pad={false} className="section-gap">
      <div className="card-head">
        <div><h3 className="ch-title">Billing History</h3><p className="ch-sub">All invoices and payment records</p></div>
        <div className="ch-actions">
          <div className="proj-search" style={{ width: 210 }}><Isub.search size={15} /><input placeholder="Search invoices…" value={q} onChange={(e) => setQ(e.target.value)} /></div>
          <MenuSub label="Status" value={status === 'All' ? null : status} options={['All', 'Paid', 'Refunded']} onChange={setStatus} icon={Isub.filter} />
          <button className="btn btn-sm"><Isub.download size={15} /> Export</button>
        </div>
      </div>
      <div style={{ overflowX: 'auto' }}>
        <table className="tbl">
          <thead><tr><th>Invoice Number</th><th>Date</th><th>Plan</th><th className="num">Amount</th><th>Payment Status</th><th className="num">Invoice</th></tr></thead>
          <tbody>
            {rows.map((v, i) =>
            <tr key={i}>
                <td className="t-strong" style={{ fontFamily: 'var(--display)' }}>{v.no}</td>
                <td className="t-muted">{v.date}</td>
                <td>{v.plan}</td>
                <td className="num t-strong disp">{v.amt}</td>
                <td><span className={`badge ${v.status[1]}`}>{v.status[0]}</span></td>
                <td className="num"><button className="btn btn-sm"><Isub.download size={14} /> PDF</button></td>
              </tr>
            )}
          </tbody>
        </table>
        {rows.length === 0 && <div className="empty"><div className="e-ico"><Isub.doc size={26} /></div><h4>No invoices found</h4><p>Try a different search or filter.</p></div>}
      </div>
    </CardSub>);

}

function CompanyProfile() {
  const rows = [
  ['Account Owner', 'Rajan Mehta'],
  ['Email', 'accounts@shilpgroup.in'],
  ['Phone', '+91 98250 11234'],
  ['Address', 'Shilp Corporate House, SG Highway, Ahmedabad 380015'],
  ['GSTIN', '24AABCS1234F1Z5']];

  return (
    <CardSub title="Company Profile" sub="Billing & account information" icon={Isub.building}>
      <div className="row gap-12" style={{ marginBottom: 6 }}>
        <div className="co-logo">SG</div>
        <div><div style={{ fontSize: 16, fontWeight: 700, color: 'var(--ink)' }}>Shilp Group Developers</div><div style={{ fontSize: 12.5, color: 'var(--ink-3)' }}>Enterprise Account · Ahmedabad</div></div>
      </div>
      <div className="divider"></div>
      {rows.map((r, i) =>
      <div key={i} className="co-row"><span className="co-lab">{r[0]}</span><span className="co-val">{r[1]}</span></div>
      )}
      <div className="row gap-8 wrap" style={{ marginTop: 16 }}>
        <button className="btn btn-sm"><Isub.cog size={14} /> Edit Information</button>
        <button className="btn btn-sm"><Isub.users size={14} /> Manage Team</button>
        <button className="btn btn-sm"><Isub.mail size={14} /> Billing Contact</button>
      </div>
    </CardSub>);

}

function Support() {
  const items = [
  { ic: Isub.user, h: 'Account Manager', p: 'Priya Nair · responds in ~2h' },
  { ic: Isub.doc, h: 'Raise Billing Ticket', p: 'Get help with invoices & credits' },
  { ic: Isub.chat, h: 'Live Chat', p: 'Avg. wait under 3 minutes' },
  { ic: Isub.help, h: 'Knowledge Base', p: 'Guides, FAQs & best practices' }];

  return (
    <CardSub pad={false}>
      <div className="card-head">
        <div><h3 className="ch-title">Need Help?</h3><p className="ch-sub">Priority support included with Platinum</p></div>
        <div className="ch-actions"><span className="badge b-pos"><Isub.shield size={13} /> Priority Support Active</span></div>
      </div>
      <div className="card-pad">
        <div className="sup-grid">
          {items.map((s, i) =>
          <div key={i} className="sup-card">
              <div className="sup-ico"><s.ic size={20} /></div>
              <div><h5>{s.h}</h5><p>{s.p}</p></div>
            </div>
          )}
        </div>
      </div>
    </CardSub>);

}

function PageSubscription({ p, onNav }) {
  return (
    <div className="fade-in">
      <div className="page-head">
        <div>
          <div className="crumb"><Isub.shield size={14} /> Operations <Isub.chevRight size={12} /> <b>Subscription &amp; Billing</b></div>
          <h1 className="page-title">Subscription &amp; Billing</h1>
          <p className="page-sub">Manage your plan, monitor usage, purchase credits, view invoices, and control your AddressBox services.</p>
        </div>
        <div className="ph-actions">
          <button className="btn"><Isub.download size={16} /> Download Invoice</button>
          <button className="btn"><Isub.help size={16} /> Contact Support</button>
        </div>
      </div>

      <PlanHero />
      <UsageKpis />

      <div className="ai-head" style={{ textAlign: 'left', margin: '0 0 16px', maxWidth: 'none' }}>
        <h2 style={{ fontSize: 19, margin: 0 }}>Service Usage</h2>
        <p style={{ margin: '3px 0 0' }}>Track consumption and top up credits across your active AI services.</p>
      </div>
      <div className="svc-grid">
        {SERVICES.map((s) => <ServiceCard key={s.id} s={s} />)}
      </div>

      <Billing />

      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', alignItems: 'start' }}>
        <CompanyProfile />
        <Support />
      </div>
    </div>);

}

window.PageSubscription = PageSubscription;