/* AddressBox — Projects portfolio management */
const { useState:useStateInv, useMemo:useMemoInv, useEffect:useEffectInv } = React;
const Iinv = window.I;
const ABinv = window.AB;
const { Card:CardInv, Bar:BarInv, Menu:MenuInv } = window.UI;
const ProjectWizard = window.ProjectWizard;

/* per-project portfolio metrics */
const PMETA = {
  shilp:  { status:'Under Construction', ptype:'Residential', stage:'Selling',    views:48200, clicks:12400, shortlisted:840,  brochures:1260, construction:58, marketing:88, updated:'2d ago',  upd:2   },
  aurum:  { status:'Active',             ptype:'Residential', stage:'Selling',    views:31600, clicks:8100,  shortlisted:520,  brochures:870,  construction:68, marketing:74, updated:'5d ago',  upd:5   },
  marina: { status:'Under Construction', ptype:'Residential', stage:'New Launch', views:62400, clicks:18200, shortlisted:1140, brochures:1840, construction:42, marketing:91, updated:'1d ago',  upd:1   },
  orchid: { status:'Ready to Move',      ptype:'Mixed Use',   stage:'Closing',    views:44800, clicks:11000, shortlisted:690,  brochures:1020, construction:92, marketing:69, updated:'4d ago',  upd:4   },
  vatika: { status:'Upcoming',           ptype:'Residential', stage:'Pre-Launch', views:71200, clicks:21400, shortlisted:1320, brochures:2100, construction:28, marketing:84, updated:'6h ago',  upd:0.3 },
};
const STATUS_DOT = { 'Active':'#119C6A', 'Under Construction':'#E8A013', 'Ready to Move':'#F26722', 'Upcoming':'#7C5CE0' };

const MENU_ITEMS = [
  { lab:'Update Project', ic:Iinv.cog },
  { lab:'Manage Media', ic:Iinv.eye },
  { lab:'Manage Documents', ic:Iinv.doc },
  { lab:'Manage Team', ic:Iinv.users },
];

function projects(){ return ABinv.projects.map(p=>({ ...p, ...PMETA[p.id], leads:p.kpis.leads })); }

/* ---------- KPI ROW ---------- */
function KpiRow(){
  const list=projects();
  const sum=(k)=>list.reduce((a,p)=>a+p[k],0);
  const cards=[
    { icon:Iinv.layers, label:'Active Projects', value:list.length, sub:'+1 added this quarter' },
    { icon:Iinv.users,  label:'Lead Inquiries',  value:ABinv.num(sum('leads')), sub:'+18% vs last month' },
    { icon:Iinv.eye,    label:'Project Views',   value:ABinv.num(sum('views')), sub:'+12% vs last month' },
    { icon:Iinv.trendUp,label:'User Clicks',     value:ABinv.num(sum('clicks')), sub:'+9% vs last month' },
  ];
  return (
    <div className="grid" style={{gridTemplateColumns:'repeat(4,1fr)', marginBottom:24}}>
      {cards.map((c,i)=>(
        <div key={i} className="pkpi">
          <div className="pkpi-top"><span className="pkpi-ico"><c.icon size={19}/></span><span className="pkpi-label">{c.label}</span></div>
          <div className="pkpi-val tnum">{c.value}</div>
          <div className="pkpi-sub"><span style={{color:'var(--pos)'}}>↑</span> {c.sub}</div>
        </div>
      ))}
    </div>
  );
}

/* ---------- HERO ---------- */
function PortfolioHero({ onAdd }){
  return (
    <div style={{display:'flex', alignItems:'center', gap:18, padding:'18px 24px', marginBottom:20, borderRadius:'var(--r-lg)', background:'linear-gradient(120deg, var(--brand-soft), var(--surface) 58%)', border:'1px solid var(--brand-soft-2)', boxShadow:'var(--shadow-xs)'}}>
      <div style={{flex:1,minWidth:0}}>
        <h3 style={{margin:0,fontSize:16,fontWeight:700,color:'var(--ink)',fontFamily:'var(--display)'}}>Grow your project portfolio</h3>
        <p style={{margin:'2px 0 0',fontSize:13,color:'var(--ink-2)'}}>Add more projects to reach more buyers and maximize visibility across AddressBox.</p>
      </div>
      <div className="row gap-10" style={{flexShrink:0}}>
        <button className="btn btn-primary" onClick={onAdd}><Iinv.plus size={16}/> Add New Project</button>
        <button className="btn">Learn More</button>
      </div>
    </div>
  );
}

/* ---------- PROJECT CARD ---------- */
function ProjectCard({ p, onNav, onEdit, menuOpen, setMenuOpen }){
  const stats=[
    { ic:Iinv.eye,      val:ABinv.num(p.views),       lab:'Total Views' },
    { ic:Iinv.users,    val:ABinv.num(p.leads),       lab:'Lead Inquiries' },
    { ic:Iinv.star,     val:ABinv.num(p.shortlisted), lab:'Shortlisted' },
    { ic:Iinv.download, val:ABinv.num(p.brochures),   lab:'Brochures' },
  ];
  return (
    <div className="pcard">
      <div className="pcard-cover" style={{background:`linear-gradient(135deg,${p.color},${p.color2})`}}>
        <image-slot id={`cover-${p.id}`} shape="rect" fit="cover" placeholder="Add cover image"
          style={{position:'absolute', inset:0, width:'100%', height:'100%'}}></image-slot>
        <div className="pc-grad"></div>
        <div className="pc-name">
          <div style={{fontFamily:'var(--display)', fontSize:18, fontWeight:700, color:'#fff', textShadow:'0 1px 6px rgba(0,0,0,.4)'}}>{p.name}</div>
          <div className="row gap-4" style={{fontSize:12, color:'rgba(255,255,255,.9)', fontWeight:600, textShadow:'0 1px 6px rgba(0,0,0,.4)'}}><Iinv.pin size={12}/> {p.area}, {p.city}</div>
        </div>
      </div>
      <div className="pcard-body">
        <div className="pcard-stats">
          {stats.map((s,i)=>(
            <div key={i} className="pstat">
              <span className="ps-ico"><s.ic size={16}/></span>
              <div><div className="ps-val">{s.val}</div><div className="ps-lab">{s.lab}</div></div>
            </div>
          ))}
        </div>
        <div className="pcard-foot">
          <button className="btn btn-primary btn-sm" style={{flex:1, justifyContent:'center'}} onClick={()=>onNav && onNav('dashboard')}><Iinv.eye size={15}/> View Project</button>
          <button className="btn btn-sm" onClick={()=>onEdit && onEdit(p)}><Iinv.cog size={15}/> Edit</button>
          <button className="btn btn-sm btn-icon-only" onClick={()=>setMenuOpen(menuOpen===p.id?null:p.id)}><Iinv.dots size={16}/></button>
          {menuOpen===p.id && (
            <React.Fragment>
              <div className="menu-backdrop" onClick={()=>setMenuOpen(null)}></div>
              <div className="pcard-menu">
                {MENU_ITEMS.map((m,i)=>(
                  <button key={i} onClick={()=>{ setMenuOpen(null); if(m.lab==='Update Project') onEdit && onEdit(p); }}><m.ic size={15}/> {m.lab}</button>
                ))}
                <div style={{height:1, background:'var(--line-2)', margin:'4px 0'}}></div>
                <button className="danger" onClick={()=>setMenuOpen(null)}><Iinv.flag size={15}/> Archive Project</button>
              </div>
            </React.Fragment>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------- PAGE ---------- */
function Inventory({ p, onNav }){
  const all=useMemoInv(()=>projects(),[]);
  const [q,setQ]=useStateInv('');
  const [status,setStatus]=useStateInv('All');
  const [ptype,setPtype]=useStateInv('All Types');
  const [city,setCity]=useStateInv('All Cities');
  const [stage,setStage]=useStateInv('All Stages');
  const [sort,setSort]=useStateInv('Recently Updated');
  const [menuOpen,setMenuOpen]=useStateInv(null);
  const [editProj,setEditProj]=useStateInv(null);

  const statuses=['All','Active','Under Construction','Ready to Move','Upcoming'];

  const rows=useMemoInv(()=>{
    let r=all.filter(p=>
      (status==='All'||p.status===status) &&
      (ptype==='All Types'||p.ptype===ptype) &&
      (city==='All Cities'||p.city===city) &&
      (stage==='All Stages'||p.stage===stage) &&
      (q===''||p.name.toLowerCase().includes(q.toLowerCase())||p.area.toLowerCase().includes(q.toLowerCase())||p.city.toLowerCase().includes(q.toLowerCase()))
    );
    const cmp={
      'Recently Updated':(a,b)=>a.upd-b.upd,
      'Most Viewed':(a,b)=>b.views-a.views,
      'Most Leads':(a,b)=>b.leads-a.leads,
      'Alphabetical':(a,b)=>a.name.localeCompare(b.name),
    }[sort];
    return [...r].sort(cmp);
  },[all,q,status,ptype,city,stage,sort]);

  return (
    <div className="fade-in">
      <div className="page-head">
        <div>
          <div className="crumb"><Iinv.building size={14}/> Sales <Iinv.chevRight size={12}/> <b>Projects</b></div>
          <h1 className="page-title">Projects</h1>
          <p className="page-sub">{all.length} projects · {ABinv.num(all.reduce((a,p)=>a+p.leads,0))} total inquiries this period</p>
        </div>
      </div>

      <PortfolioHero onAdd={()=>setEditProj(all[0])}/>
      <KpiRow/>

      <div className="row between" style={{marginBottom:16, alignItems:'flex-end'}}>
        <div>
          <h2 style={{fontFamily:'var(--display)', fontSize:20, fontWeight:700, color:'var(--ink)', margin:0}}>My Projects</h2>
          <p style={{fontSize:13, color:'var(--ink-3)', margin:'3px 0 0'}}>Manage all your active and upcoming projects from one place.</p>
        </div>
      </div>

      <div className="proj-toolbar">
        <div className="proj-search">
          <Iinv.search size={16}/>
          <input placeholder="Search projects…" value={q} onChange={e=>setQ(e.target.value)}/>
        </div>
        <div className="row gap-6" style={{marginLeft:'auto'}}>
          <MenuInv label="Type" value={ptype} options={['All Types','Residential','Commercial','Mixed Use']} onChange={setPtype} icon={Iinv.building}/>
          <MenuInv label="City" value={city} options={['All Cities','Ahmedabad','Gandhinagar']} onChange={setCity} icon={Iinv.pin}/>
        </div>
      </div>

      {rows.length===0 ? (
        <div className="card" style={{padding:0}}>
          <div className="empty" style={{padding:'64px 24px'}}>
            <div className="e-ico" style={{width:72,height:72,borderRadius:20,background:'var(--brand-soft)',color:'var(--brand)'}}><Iinv.building size={30}/></div>
            <h4 style={{fontSize:18}}>Launch Your First Project</h4>
            <p>Start showcasing your developments and connect with potential buyers across AddressBox.</p>
            <button className="btn btn-primary" onClick={()=>setEditProj(all[0])}><Iinv.plus size={16}/> Add First Project</button>
          </div>
        </div>
      ) : (
        <div className="pcard-grid">
          {rows.map(p=>(
            <ProjectCard key={p.id} p={p} onNav={onNav} onEdit={setEditProj} menuOpen={menuOpen} setMenuOpen={setMenuOpen}/>
          ))}
        </div>
      )}
      <ProjectWizard key={editProj?editProj.id:'none'} project={editProj} onClose={()=>setEditProj(null)}/>
    </div>
  );
}

window.PageInventory = Inventory;
