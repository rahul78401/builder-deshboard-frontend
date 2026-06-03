/* AddressBox — Dashboard page */
const { useState:useStateDash, useMemo:useMemoDash } = React;
const Id = window.I;
const ABd = window.AB;
const { AreaChart:AreaChartD, Donut:DonutD, Gauge:GaugeD, BarList:BarListD, Spark:SparkD } = window.Charts;
const { Kpi:KpiD, Card:CardD, Delta:DeltaD, Seg:SegD, Menu:MenuD, Bar:BarD, Avatar:AvatarD, SPill:SPillD } = window.UI;

function greeting(){ const h=new Date().getHours(); return h<12?'Good morning':h<17?'Good afternoon':'Good evening'; }

function HeroBanner({ p }){
  const k=p.kpis;
  return (
    <div className="card" style={{padding:0, overflow:'hidden', marginBottom:18}}>
      <div style={{display:'grid', gridTemplateColumns:'1.32fr 1fr'}}>
        {/* left */}
        <div style={{padding:'30px 30px', position:'relative', display:'flex', flexDirection:'column', justifyContent:'center'}}>
          <div style={{fontSize:13.5, color:'var(--ink-3)', fontWeight:600}}>{greeting()}, Rajan</div>
          <h1 style={{fontFamily:'var(--display)', fontSize:31, fontWeight:700, color:'var(--ink)', margin:'5px 0 4px', letterSpacing:'-.01em'}}>
            {p.name}
          </h1>
          <div className="row gap-8" style={{margin:'2px 0 12px', color:'var(--ink-3)', fontSize:13, fontWeight:600, whiteSpace:'nowrap'}}>
            <span className="row gap-4" style={{flexShrink:0}}><Id.pin size={14}/> {p.area}, {p.city}</span>
            <span className="dot-sep"></span>
            <span style={{flexShrink:0}}>{p.type}</span>
          </div>
          <p style={{fontSize:14, color:'var(--ink-2)', margin:0, maxWidth:480, lineHeight:1.55}}>
            {`${p.config} · possession ${p.possession}. ${k.bookings} bookings and ${ABd.num(k.leads)} leads tracked this period.`}
          </p>
          <div className="row gap-10 wrap" style={{marginTop:20}}>
            <button className="btn btn-primary"><Id.building size={16}/> View project</button>
            <button className="btn"><Id.download size={16}/> Export Snapshot</button>
          </div>
        </div>
        {/* right — project image, softly blended into the hero */}
        <div style={{position:'relative', minHeight:268, background:`linear-gradient(135deg,${p.color},${p.color2})`}}>
          <image-slot
            id={`hero-${p.id}`}
            key={p.id}
            shape="rect"
            fit="cover"
            placeholder={`Drop a render of ${p.name}`}
            style={{position:'absolute', inset:0, width:'100%', height:'100%'}}>
          </image-slot>
          {/* bottom legibility gradient — sits BELOW the feather */}
          <div style={{position:'absolute', left:0, right:0, bottom:0, height:120, background:'linear-gradient(0deg, rgba(20,32,42,.5), transparent)', pointerEvents:'none'}}></div>
          {/* left feather on top — dissolves the seam consistently from top to bottom */}
          <div style={{position:'absolute', inset:0, background:'linear-gradient(90deg, var(--surface) 0%, rgba(255,255,255,0) 30%)', pointerEvents:'none'}}></div>
          {/* label sits bottom-right, clear of the feather */}
          <div style={{position:'absolute', right:24, bottom:18, textAlign:'right', pointerEvents:'none'}}>
            <div style={{fontFamily:'var(--display)', fontSize:17, fontWeight:700, color:'#fff', textShadow:'0 1px 6px rgba(0,0,0,.4)'}}>{p.name}</div>
            <div style={{fontSize:12, color:'rgba(255,255,255,.9)', fontWeight:600, textShadow:'0 1px 6px rgba(0,0,0,.4)'}}>{p.city} · {p.config}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function QuickActions({ p, onNav }){
  const leadCount = ABd.leadsAll.filter(l=>l.project===p.id).length;
  const cards=[
    { icon:Id.building, iconBg:'var(--brand-soft)', iconColor:'var(--brand)', count:ABd.projects.length, title:'Total Projects', desc:'View & manage every project', go:'inventory' },
    { icon:Id.doc, iconBg:'var(--info-soft)', iconColor:'var(--info)', count:8, title:'Property Tenders', desc:'Browse & bid on open tenders', go:'tenders' },
    { icon:Id.users, iconBg:'var(--purple-soft)', iconColor:'var(--purple)', count:leadCount, title:'Lead Pipeline', desc:'Track & convert active leads', go:'leads' },
    { icon:Id.mega, iconBg:'var(--warn-soft)', iconColor:'#E8A013', count:p.channels.length, title:'Marketing Hub', desc:'Campaigns & channel reach', go:'marketing' },
  ];
  return (
    <div className="qa-grid">
      {cards.map((c,i)=>(
        <button key={i} className="qa-card" onClick={()=>onNav && onNav(c.go)}>
          <div className="qa-ico" style={{background:c.iconBg, color:c.iconColor}}><c.icon/></div>
          <div className="qa-body">
            <div className="qa-count tnum">{ABd.num(c.count)}</div>
            <div className="qa-title">{c.title}</div>
            <div className="qa-desc">{c.desc}</div>
          </div>
          <span className="qa-arrow"><Id.arrowRight size={17}/></span>
        </button>
      ))}
    </div>
  );
}

window.DashParts1 = { HeroBanner, QuickActions, greeting };
