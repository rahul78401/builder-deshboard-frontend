/* AddressBox — Dashboard analytics rows + composed page */
const { useState: useStateD2 } = React;
const Id2 = window.I;
const ABd2 = window.AB;
const { AreaChart: AreaChartD2, Donut: DonutD2, BarList: BarListD2 } = window.Charts;
const { Card: CardD2, Seg: SegD2, Bar: BarD2, Delta: DeltaD2 } = window.UI;
const { HeroBanner: HeroBannerD2, QuickActions: QuickActionsD2 } = window.DashParts1;

const insIcon = { opp: Id2.trendUp, risk: Id2.flag, ai: Id2.bolt };
const insColor = { opp: { bg: 'var(--pos-soft)', c: 'var(--pos)' }, risk: { bg: 'var(--warn-soft)', c: '#E8A013' }, ai: { bg: 'var(--brand-soft)', c: 'var(--brand)' } };

function TrendAndAI({ p }) {
  const [mode, setMode] = useStateD2('Revenue');
  const series = mode === 'Revenue' ? p.revSeries : mode === 'Leads' ? p.leadSeries : p.visitSeries;
  const prev = series.map((v, i) => i === 0 ? v * 0.94 : series[i - 1] * 0.98);
  const color = mode === 'Revenue' ? '#F26722' : mode === 'Leads' ? '#3B7DD8' : '#E8A013';
  const fmt = mode === 'Revenue' ? (v) => (v / 1e7).toFixed(1) + 'Cr' : (v) => Math.round(v);
  const valLab = mode === 'Revenue' ? '₹' : '';
  return (
    <CardD2 pad={false} className="section-gap">
      <div className="card-head">
        <div>
          <h3 className="ch-title">Performance Trend</h3>
          <p className="ch-sub">Last 12 months · {p.portfolio ? 'all projects' : p.name}</p>
        </div>
        <div className="ch-actions">
          <SegD2 options={['Revenue', 'Leads', 'Visits']} value={mode} onChange={setMode} />
        </div>
      </div>
      <div style={{ padding: '18px 18px 10px' }}>
        <AreaChartD2 data={series} labels={ABd2.months} color={color} height={300} fmt={fmt} valLabel={valLab} compare={prev} />
        <div className="row gap-16" style={{ padding: '4px 8px 4px', marginTop: 4 }}>
          <span className="row gap-6" style={{ fontSize: 12, color: 'var(--ink-2)', fontWeight: 600 }}><span style={{ width: 18, height: 3, borderRadius: 3, background: color, display: 'inline-block' }}></span>This period</span>
          <span className="row gap-6" style={{ fontSize: 12, color: 'var(--ink-3)', fontWeight: 600 }}><span style={{ width: 18, height: 3, borderRadius: 3, background: '#C7D0D8', display: 'inline-block' }}></span>Previous</span>
        </div>
      </div>
    </CardD2>);

}

function Funnel({ p }) {
  const f = p.funnel;
  const maxN = f[0].n;
  return (
    <CardD2 title="Lead Conversion Funnel" sub={`${ABd2.num(f[0].n)} leads → ${f[f.length - 1].n} booked`} icon={Id2.funnel}>
      <div className="funnel">
        {f.map((s, i) => {
          const w = 30 + s.n / maxN * 70;
          const conv = i > 0 ? Math.round(s.n / f[i - 1].n * 100) : 100;
          return (
            <div key={i} className="fstage">
              <div className="fbar" style={{ width: `${w}%`, background: s.color }}>
                <span className="fname">{s.stage}</span>
                <span className="fcount">{ABd2.num(s.n)}</span>
              </div>
              {i > 0 && <div className="fconv">{conv}% from {f[i - 1].stage}</div>}
            </div>);

        })}
      </div>
    </CardD2>);

}

function InventoryMix({ p }) {
  const inv = p.inventory;
  const segs = [
  { name: 'Sold', value: inv.sold, color: '#119C6A' },
  { name: 'Booked', value: inv.booked, color: '#F26722' },
  { name: 'Held', value: inv.held, color: '#E8A013' },
  { name: 'Available', value: inv.available, color: '#D8DEE4' }];

  const soldPct = Math.round((inv.sold + inv.booked) / inv.total * 100);
  return (
    <CardD2 title="Inventory Status" sub={`${inv.total} total units · ${soldPct}% absorbed`} icon={Id2.building}>
      <div className="row gap-16" style={{ alignItems: 'center' }}>
        <DonutD2 segments={segs} size={158} thickness={24}
        center={<React.Fragment><div className="disp" style={{ fontSize: 24, fontWeight: 700, color: '#1A2A36' }}>{soldPct}%</div><div style={{ fontSize: 10.5, color: '#9AA6B1', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.05em' }}>Absorbed</div></React.Fragment>} />
        <div style={{ flex: 1 }}>
          {segs.map((s, i) =>
          <div key={i} className="mrow" style={{ padding: '8px 0' }}>
              <span style={{ width: 10, height: 10, borderRadius: 3, background: s.color }}></span>
              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink-2)' }}>{s.name}</span>
              <span className="disp" style={{ marginLeft: 'auto', fontWeight: 700, color: 'var(--ink)' }}>{s.value}</span>
              <span style={{ fontSize: 11.5, color: 'var(--ink-4)', width: 38, textAlign: 'right' }}>{Math.round(s.value / p.inventory.total * 100)}%</span>
            </div>
          )}
        </div>
      </div>
    </CardD2>);

}

function Channels({ p }) {
  const items = p.channels.slice(0, 6).map((c) => ({ name: c.name, value: c.leads, color: c.color, sub: c.conv + '% conv' }));
  return (
    <CardD2 title="Lead Sources" sub="Leads & conversion by channel" icon={Id2.mega}
    actions={<button className="btn btn-sm btn-ghost">Details <Id2.chevRight size={14} /></button>}>
      <BarListD2 items={items} fmt={(v) => ABd2.num(v)} />
    </CardD2>);

}

function PerProject({ agg }) {
  return (
    <CardD2 title="Project Performance" sub="Bookings value, leads & health across your portfolio" icon={Id2.layers} pad={false}
    actions={<button className="btn btn-sm btn-ghost">View all <Id2.chevRight size={14} /></button>}>
      <table className="tbl">
        <thead><tr>
          <th>Project</th><th className="num">Bookings ₹</th><th className="num">Leads</th><th className="num">Conv.</th><th>Absorption</th><th className="num">Trend</th><th className="num">Health</th>
        </tr></thead>
        <tbody>
          {agg.perProject.map((pp) =>
          <tr key={pp.id} style={{ cursor: 'pointer' }}>
              <td>
                <div className="lead-cell">
                  <div className="proj-thumb" style={{ width: 34, height: 34, flex: '0 0 34px', fontSize: 12, background: `linear-gradient(135deg,${pp.color},${pp.color})` }}>{pp.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}</div>
                  <div className="lc-meta"><div className="lc-name">{pp.name}</div><div className="lc-sub">{pp.city}</div></div>
                </div>
              </td>
              <td className="num t-strong disp">{ABd2.inrStr(pp.revenue)}</td>
              <td className="num tnum">{ABd2.num(pp.leads)}</td>
              <td className="num tnum">{pp.conversion}%</td>
              <td style={{ minWidth: 130 }}>
                <div className="row gap-8">
                  <BarD2 pct={Math.round(pp.sold / pp.total * 100)} color={pp.color} />
                  <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink-2)', width: 34 }}>{Math.round(pp.sold / pp.total * 100)}%</span>
                </div>
              </td>
              <td className="num"><DeltaD2 v={pp.delta} vs="" /></td>
              <td className="num">
                <span className="score-pill" style={{ color: pp.health >= 85 ? '#119C6A' : pp.health >= 70 ? '#E8A013' : '#E04848', background: pp.health >= 85 ? 'var(--pos-soft)' : pp.health >= 70 ? 'var(--warn-soft)' : 'var(--neg-soft)' }}>{pp.health}</span>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </CardD2>);

}

function UpgradeBanner() {
  return (
    <div style={{ marginTop: 18, borderRadius: 'var(--r-lg)', overflow: 'hidden', background: 'linear-gradient(120deg,#F26722,#E2560F 60%,#C2480C)', position: 'relative', boxShadow: 'var(--shadow-md)' }}>
      <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '40%', background: 'radial-gradient(circle at 80% 50%, rgba(255,255,255,.18), transparent 60%)' }}></div>
      <div className="row between" style={{ padding: '24px 28px', position: 'relative', gap: "40px", opacity: "1" }}>
        <div className="row gap-16">
          <div style={{ width: 52, height: 52, borderRadius: 14, background: 'rgba(255,255,255,.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', flexShrink: 0 }}><Id2.bolt size={26} /></div>
          <div>
            <div className="row gap-8" style={{ marginBottom: 3 }}>
              <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: '#fff' }}>Scale across your entire portfolio</h3>
              <span style={{ fontSize: 10.5, fontWeight: 800, letterSpacing: '.06em', color: '#fff', background: 'rgba(255,255,255,.22)', padding: '3px 8px', borderRadius: 6 }}>SCALE PLAN</span>
            </div>
            <p style={{ margin: 0, fontSize: 13.5, color: 'rgba(255,255,255,.9)', maxWidth: 560, lineHeight: 1.5 }}>Unlock multi-project dashboards, automated stakeholder reports, and channel budget optimisation across every project you build.</p>
          </div>
        </div>
        <div className="row gap-10" style={{ flexShrink: 0 }}>
          <button className="btn" style={{ background: '#fff', borderColor: '#fff', color: 'var(--brand-700)' }}>Upgrade now</button>
          <button className="btn" style={{ background: 'rgba(255,255,255,.14)', borderColor: 'rgba(255,255,255,.3)', color: '#fff' }}>Book a demo</button>
        </div>
      </div>
    </div>);

}

const HL_BOOKINGS = [
{ unit: 'B-1204', cfg: '3 BHK', proj: 'Marina Heights', amt: 32500000, who: 'Anita Rao', time: '2h ago', color: '#3B7DD8' },
{ unit: 'A-806', cfg: '2 BHK', proj: 'Shilp Skyline', amt: 7200000, who: 'Mohit Jain', time: '5h ago', color: '#F26722' },
{ unit: 'N-04', cfg: '4 BHK Villa', proj: 'Aurum Greens', amt: 23800000, who: 'Priyanka S', time: 'Yesterday', color: '#119C6A' },
{ unit: 'RF-A-1102', cfg: '3 BHK', proj: 'Vatika Riverfront', amt: 8600000, who: 'Rajesh Kumar', time: 'Yesterday', color: '#11A8A0' }];


function RecentBookings({ p }) {
  const rows = p.portfolio ? HL_BOOKINGS : HL_BOOKINGS.filter(() => true).map((b) => ({ ...b, proj: p.name, color: p.color }));
  return (
    <CardD2 title="Recent Bookings" sub="Latest confirmed sales across the pipeline" icon={Id2.checkCirc} pad={false}
    actions={<button className="btn btn-sm btn-ghost">View all <Id2.chevRight size={14} /></button>}>
      <div style={{ padding: '4px 8px' }}>
        {rows.map((b, i) =>
        <div key={i} className="mrow" style={{ padding: '12px 14px' }}>
            <div className="ni-ico" style={{ width: 36, height: 36, flex: '0 0 36px', background: 'var(--pos-soft)', color: 'var(--pos)' }}><Id2.checkCirc size={18} /></div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--ink)' }}>Unit {b.unit} · {b.cfg}</div>
              <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>{b.proj} · closed by {b.who}</div>
            </div>
            <div className="tright">
              <div className="disp" style={{ fontSize: 14, fontWeight: 700, color: 'var(--ink)' }}>{ABd2.inrStr(b.amt)}</div>
              <div style={{ fontSize: 11, color: 'var(--ink-4)' }}>{b.time}</div>
            </div>
          </div>
        )}
      </div>
    </CardD2>);

}

function Dashboard({ p, onNav }) {
  return (
    <div className="fade-in">
      <HeroBannerD2 p={p} />
      <QuickActionsD2 p={p} onNav={onNav} />
      <TrendAndAI p={p} />
      {p.portfolio ?
      <React.Fragment>
          <div className="grid" style={{ gridTemplateColumns: '1.1fr 1fr', marginBottom: 18 }}>
            <Funnel p={p} />
            <InventoryMix p={p} />
          </div>
          <PerProject agg={p} />
          <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', marginTop: 18 }}>
            <Channels p={p} />
            <RecentBookings p={p} />
          </div>
        </React.Fragment> :

      <React.Fragment>
          <div className="grid" style={{ gridTemplateColumns: '1.1fr 1fr 1fr', marginBottom: 18 }}>
            <Funnel p={p} />
            <InventoryMix p={p} />
            <Channels p={p} />
          </div>
          <RecentBookings p={p} />
        </React.Fragment>
      }
      <UpgradeBanner />
    </div>);

}

window.PageDashboard = Dashboard;