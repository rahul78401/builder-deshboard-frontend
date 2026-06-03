/* AddressBox app shell: sidebar, topbar, project selector */
const { useState: useStateSh, useRef: useRefSh, useEffect: useEffectSh } = React;
const Ish = window.I;
const ABsh = window.AB;
const { Avatar: AvatarSh } = window.UI;

const NAV = [
{ group: 'Overview', items: [
  { id: 'dashboard', label: 'Dashboard', icon: Ish.grid },
  { id: 'analytics', label: 'Analytics', icon: Ish.chart }]
},
{ group: 'Sales', items: [
  { id: 'inquiries', label: 'My Inquiries', icon: Ish.inbox },
  { id: 'leads', label: 'Addressbox Lead', icon: Ish.users, badge: '32' },
  { id: 'inventory', label: 'Projects', icon: Ish.building },
  { id: 'interaction', label: 'Interaction', icon: Ish.swap },
  { id: 'marketing', label: 'Marketing', icon: Ish.mega }]
},
{ group: 'Operations', items: [
  { id: 'team', label: 'Team Management', icon: Ish.users },
  { id: 'tenders', label: 'Property Tenders', icon: Ish.doc },
  { id: 'ai', label: 'AI Features', icon: Ish.spark },
  { id: 'subscription', label: 'Subscription', icon: Ish.shield },
  { id: 'reports', label: 'Reports', icon: Ish.report }]
}];


function Sidebar({ route, setRoute }) {
  return (
    <aside className="sidebar">
      <div className="sb-brand">
        <img src={(window.__resources&&window.__resources.logo)||"assets/addressbox-logo.png"} alt="AddressBox" />
      </div>
      <div className="sb-scroll">
        {NAV.map((g) =>
        <div key={g.group}>
            <div className="sb-group-label">{g.group}</div>
            {g.items.map((it) =>
          <button key={it.id} className={`nav-item ${route === it.id ? 'active' : ''}`} onClick={() => setRoute(it.id)}>
                <it.icon />
                <span style={{ fontFamily: "Arial" }}>{it.label}</span>
                {it.badge && <span className="nav-badge">{it.badge}</span>}
              </button>
          )}
          </div>
        )}
      </div>
      <div className="sb-user">
        <AvatarSh name="Rajan Mehta" color="#F26722" size={36} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="su-name">Rajan Mehta</div>
          <div className="su-role">Shilp Group · Admin</div>
        </div>
        <Ish.chevDown size={16} style={{ color: '#7E91A1' }} />
      </div>
    </aside>);

}

/* ---- Project Selector ---- */
function projIcon(type) {
  if (/villa|plot/i.test(type)) return Ish.home;
  if (/township|mixed/i.test(type)) return Ish.layers;
  return Ish.building;
}
function ProjectSelector({ projects, agg, current, onSelect }) {
  const [open, setOpen] = useStateSh(false);
  const ref = useRefSh(null);
  useEffectSh(() => {
    const h = (e) => {if (ref.current && !ref.current.contains(e.target)) setOpen(false);};
    document.addEventListener('mousedown', h);return () => document.removeEventListener('mousedown', h);
  }, []);
  const cur = current;
  const initials = cur.portfolio ? '◆' : cur.name.split(' ').map((w) => w[0]).slice(0, 2).join('');
  return (
    <div className="proj-sel" data-open={open} ref={ref} onClick={() => setOpen((o) => !o)} style={{ cursor: 'pointer' }}>
      <div className="proj-thumb proj-thumb-icon">
        <Ish.building size={19} />
      </div>
      <div className="pmeta">
        <div className="pname">{cur.name}</div>
        <div className="ploc">{cur.portfolio ? <span>{cur.area}</span> : <React.Fragment><Ish.pin size={12} /> {cur.city} · {cur.area}</React.Fragment>}</div>
      </div>
      <span className="chev"><Ish.chevDown size={18} /></span>

      {open &&
      <div className="proj-pop" onClick={(e) => e.stopPropagation()}>
          <div className="pop-head">Switch Project</div>
          {projects.map((p) =>
        <div key={p.id} className={`proj-opt ${cur.id === p.id ? 'sel' : ''}`} onClick={() => {onSelect(p.id);setOpen(false);}}>
              <div className="proj-thumb proj-thumb-icon">
                {React.createElement(projIcon(p.type), { size: 18 })}
              </div>
              <div className="po-meta">
                <div className="po-name">{p.name}</div>
                <div className="po-sub">{p.city} · {p.type}</div>
              </div>
              <div className="po-stat">
                <div className="po-val">{ABsh.inrStr(p.kpis.revenue)}</div>
                <div className="po-lab">{p.inventory.sold}/{p.inventory.total} sold</div>
              </div>
              {cur.id === p.id && <span className="check" style={{ marginLeft: 8 }}><Ish.check size={16} /></span>}
            </div>
        )}
          <div style={{ padding: '8px 6px 4px' }}>
            <button className="btn btn-sm" style={{ width: '100%', justifyContent: 'center' }}><Ish.plus size={15} /> Add new project</button>
          </div>
        </div>
      }
    </div>);

}

const NOTIFS = [
{ ico: Ish.fire, cls: 'b-brand', bg: 'var(--brand-soft)', col: 'var(--brand)', t: '5 hot leads need follow-up', s: 'Marina Heights · idle > 24h in Negotiation', time: '12m ago', unread: true },
{ ico: Ish.checkCirc, cls: 'b-pos', bg: 'var(--pos-soft)', col: 'var(--pos)', t: 'Unit B-1204 booked', s: 'Shilp Skyline · ₹1.18 Cr · by Anita Rao', time: '1h ago', unread: true },
{ ico: Ish.trendUp, cls: 'b-pos', bg: 'var(--pos-soft)', col: 'var(--pos)', t: 'Vatika Riverfront crossed 70 bookings', s: 'Fastest-selling project this quarter', time: '3h ago', unread: true },
{ ico: Ish.mega, cls: 'b-info', bg: 'var(--info-soft)', col: 'var(--info)', t: 'Google Ads budget 82% spent', s: 'Aurum Greens · ₹2.7L of ₹3.3L monthly cap', time: '5h ago', unread: false },
{ ico: Ish.report, cls: 'b-purple', bg: 'var(--purple-soft)', col: 'var(--purple)', t: 'Weekly performance report ready', s: 'Portfolio summary · May 25–31', time: '1d ago', unread: false }];


function Topbar({ projects, agg, current, onSelect }) {
  const [nOpen, setNOpen] = useStateSh(false);
  const nref = useRefSh(null);
  useEffectSh(() => {
    const h = (e) => {if (nref.current && !nref.current.contains(e.target)) setNOpen(false);};
    document.addEventListener('mousedown', h);return () => document.removeEventListener('mousedown', h);
  }, []);
  return (
    <header className="topbar">
      <ProjectSelector projects={projects} agg={agg} current={current} onSelect={onSelect} />
      <div className="top-spacer"></div>
      <button className="icon-btn"><Ish.help size={19} /></button>
      <div style={{ position: 'relative' }} ref={nref}>
        <button className="icon-btn" onClick={() => setNOpen((o) => !o)}><Ish.bell size={19} /><span className="dot"></span></button>
        {nOpen &&
        <div className="notif-pop">
            <div className="notif-head">
              <h5>Notifications</h5>
              <span className="badge b-brand" style={{ marginLeft: 10 }}>3 new</span>
              <button className="btn-ghost" style={{ marginLeft: 'auto', fontSize: 12, fontWeight: 700, color: 'var(--brand)', border: 'none', background: 'none' }}>Mark all read</button>
            </div>
            {NOTIFS.map((n, i) =>
          <div key={i} className={`notif-item ${n.unread ? 'unread' : ''}`}>
                <div className="ni-ico" style={{ background: n.bg, color: n.col }}><n.ico size={18} /></div>
                <div style={{ flex: 1 }}>
                  <h6>{n.t}</h6>
                  <p>{n.s}</p>
                  <div className="ni-time">{n.time}</div>
                </div>
                {n.unread && <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--brand)', flex: '0 0 8px', marginTop: 6 }}></span>}
              </div>
          )}
            <div style={{ padding: 12, textAlign: 'center', borderTop: '1px solid var(--line-2)' }}>
              <button className="btn-ghost" style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--ink-2)', border: 'none', background: 'none' }}>View all activity</button>
            </div>
          </div>
        }
      </div>
    </header>);

}

window.Shell = { Sidebar, Topbar, ProjectSelector };