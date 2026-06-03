/* AddressBox UI primitives */
const { useState: useStateUI, useRef: useRefUI, useEffect: useEffectUI } = React;
const Iui = window.I;
const { Spark: SparkUIc } = window.Charts;
const ABui = window.AB;

/* delta pill */
function Delta({ v, suffix = '%', vs = 'vs last mo' }) {
  const up = v > 0,flat = v === 0;
  const cls = flat ? 'flat' : up ? 'up' : 'down';
  const Ico = up ? Iui.arrowUp : flat ? null : Iui.arrowDown;
  return (
    <React.Fragment>
      <span className={`delta ${cls}`}>{Ico && <Ico size={13} />}{Math.abs(v)}{suffix}</span>
      {vs && <span className="vs">{vs}</span>}
    </React.Fragment>);

}

/* avatar with initials */
function Avatar({ name, color = '#F26722', size = 34, src }) {
  const initials = name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase();
  return (
    <div className="avatar" style={{ width: size, height: size, background: color, fontSize: size * 0.4 }}>
      {initials}
    </div>);

}

/* status pill with dot */
function SPill({ color, children }) {
  return <span className="spill"><span className="sd" style={{ background: color }}></span>{children}</span>;
}

/* KPI card */
function Kpi({ icon: Icon, iconBg, iconColor, label, value, unit, delta, deltaSuffix = '%', series, sparkColor, vs }) {
  return (
    <div className="kpi">
      <div className="kpi-top" style={{ fontFamily: "sans-serif" }}>
        <div className="kpi-ico" style={{ background: iconBg, color: iconColor }}><Icon size={19} /></div>
        <span className="kpi-label" style={{ fontFamily: "\"Hanken Grotesk\"" }}>{label}</span>
      </div>
      <div className="kpi-val tnum">{value}{unit && <span className="kunit">{unit}</span>}</div>
      <div className="kpi-foot">
        {delta !== undefined && <Delta v={delta} suffix={deltaSuffix} vs={vs || 'vs last mo'} />}
      </div>
      {series && <SparkUIc data={series} color={sparkColor || iconColor} w={118} h={42} />}
    </div>);

}

/* card shell */
function Card({ title, sub, actions, children, pad = true, className = '', icon: Icon, style }) {
  return (
    <div className={`card ${className}`} style={style}>
      {(title || actions) &&
      <div className="card-head">
          {Icon && <div className="kpi-ico" style={{ width: 34, height: 34, flex: '0 0 34px', background: 'var(--bg-2)', color: 'var(--ink-2)' }}><Icon size={18} /></div>}
          <div>
            {title && <h3 className="ch-title">{title}</h3>}
            {sub && <p className="ch-sub">{sub}</p>}
          </div>
          {actions && <div className="ch-actions">{actions}</div>}
        </div>
      }
      {pad ? <div className="card-pad">{children}</div> : children}
    </div>);

}

/* segmented control */
function Seg({ options, value, onChange }) {
  return (
    <div className="seg">
      {options.map((o) =>
      <button key={o} className={value === o ? 'on' : ''} onClick={() => onChange(o)}>{o}</button>
      )}
    </div>);

}

/* small dropdown menu (period selector etc) */
function Menu({ label, options, value, onChange, icon: Icon }) {
  const [open, setOpen] = useStateUI(false);
  const ref = useRefUI(null);
  useEffectUI(() => {
    const h = (e) => {if (ref.current && !ref.current.contains(e.target)) setOpen(false);};
    document.addEventListener('mousedown', h);return () => document.removeEventListener('mousedown', h);
  }, []);
  return (
    <div style={{ position: 'relative' }} ref={ref}>
      <button className="btn btn-sm" onClick={() => setOpen((o) => !o)}>
        {Icon && <Icon size={15} />}{value || label}<Iui.chevDown size={14} />
      </button>
      {open &&
      <div className="notif-pop" style={{ width: 180, right: 'auto', left: 0, padding: 6 }}>
          {options.map((o) =>
        <div key={o} className="proj-opt" style={{ padding: '8px 10px' }} onClick={() => {onChange(o);setOpen(false);}}>
              <span style={{ fontSize: 13, fontWeight: value === o ? 700 : 600, color: value === o ? 'var(--brand)' : 'var(--ink)' }}>{o}</span>
              {value === o && <span style={{ marginLeft: 'auto', color: 'var(--brand)' }}><Iui.check size={15} /></span>}
            </div>
        )}
        </div>
      }
    </div>);

}

/* progress bar */
function Bar({ pct, color = '#F26722', lg }) {
  return <div className={`bar ${lg ? 'bar-lg' : ''}`}><span style={{ width: `${Math.min(100, pct)}%`, background: color }}></span></div>;
}

/* score pill (lead quality) */
function Score({ v }) {
  const col = v >= 78 ? '#119C6A' : v >= 58 ? '#E8A013' : '#9AA6B1';
  const bg = v >= 78 ? 'var(--pos-soft)' : v >= 58 ? 'var(--warn-soft)' : 'var(--bg-2)';
  return <span className="score-pill" style={{ color: col, background: bg }}>
    <span style={{ width: 6, height: 6, borderRadius: '50%', background: col }}></span>{v}
  </span>;
}

window.UI = { Delta, Avatar, SPill, Kpi, Card, Seg, Menu, Bar, Score };