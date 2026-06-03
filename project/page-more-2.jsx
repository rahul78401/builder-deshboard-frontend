/* AddressBox — Reports, Settings */
const { useState:useStateM2 } = React;
const Im2 = window.I;
const ABm2 = window.AB;
const { Card:CardM2, Avatar:AvatarM2, Bar:BarM2 } = window.UI;

/* ===================== REPORTS ===================== */
function PageReports({ p }){
  const templates=[
    { name:'Sales Performance', desc:'Bookings, revenue & velocity across the period.', ic:Im2.trendUp, bg:'var(--brand-soft)', c:'var(--brand)' },
    { name:'Lead Funnel Report', desc:'Stage-wise conversion & drop-off analysis.', ic:Im2.funnel, bg:'var(--info-soft)', c:'var(--info)' },
    { name:'Inventory Status', desc:'Unit availability, absorption & holds.', ic:Im2.building, bg:'var(--pos-soft)', c:'var(--pos)' },
    { name:'Marketing ROI', desc:'Channel spend, CPL & return on ad spend.', ic:Im2.mega, bg:'var(--purple-soft)', c:'var(--purple)' },
    { name:'Team Productivity', desc:'Agent-level activity & closures.', ic:Im2.trophy, bg:'var(--warn-soft)', c:'#E8A013' },
    { name:'Executive Summary', desc:'One-page board-ready portfolio snapshot.', ic:Im2.doc, bg:'#EAF6F5', c:'var(--teal)' },
  ];
  const scheduled=[
    { name:'Weekly Sales Digest', freq:'Every Monday · 9:00 AM', to:'Leadership · 4 recipients', fmt:'PDF', status:'Active' },
    { name:'Monthly Board Pack', freq:'1st of month · 8:00 AM', to:'Board · 7 recipients', fmt:'PDF + Excel', status:'Active' },
    { name:'Daily Lead Summary', freq:'Daily · 7:30 PM', to:'Sales team · 12 recipients', fmt:'Email', status:'Active' },
    { name:'Channel Spend Alert', freq:'When 80% budget spent', to:'Marketing · 3 recipients', fmt:'Email', status:'Paused' },
  ];
  return (
    <div className="fade-in">
      <div className="page-head">
        <div>
          <div className="crumb"><Im2.report size={14}/> Operations <Im2.chevRight size={12}/> <b>Reports</b></div>
          <h1 className="page-title">Reports</h1>
          <p className="page-sub">Generate, schedule & export business reports for {p.portfolio?'your portfolio':p.name}</p>
        </div>
        <div className="ph-actions">
          <button className="btn"><Im2.cal size={16}/> Schedule</button>
          <button className="btn btn-primary"><Im2.plus size={16}/> Build report</button>
        </div>
      </div>

      <div className="grid" style={{gridTemplateColumns:'repeat(3,1fr)', marginBottom:18}}>
        {templates.map((t,i)=>(
          <div key={i} className="card" style={{padding:'20px', cursor:'pointer'}}>
            <div className="row between" style={{marginBottom:14}}>
              <div className="kpi-ico" style={{width:42,height:42,borderRadius:12,background:t.bg,color:t.c}}><t.ic size={21}/></div>
              <button className="icon-btn" style={{width:32,height:32}}><Im2.download size={16}/></button>
            </div>
            <div style={{fontSize:15,fontWeight:700,color:'var(--ink)',marginBottom:4}}>{t.name}</div>
            <p style={{fontSize:12.5,color:'var(--ink-3)',margin:0,lineHeight:1.5}}>{t.desc}</p>
            <div className="row gap-8" style={{marginTop:16,paddingTop:14,borderTop:'1px solid var(--line-2)'}}>
              <button className="btn btn-sm" style={{flex:1,justifyContent:'center'}}>Generate</button>
              <span className="ins-act" style={{fontSize:12}}>Preview <Im2.arrowRight size={13}/></span>
            </div>
          </div>
        ))}
      </div>

      <CardM2 title="Scheduled Reports" sub="Automated delivery to your stakeholders" icon={Im2.clock} pad={false}>
        <table className="tbl">
          <thead><tr><th>Report</th><th>Schedule</th><th>Recipients</th><th>Format</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {scheduled.map((s,i)=>(
              <tr key={i}>
                <td className="t-strong">{s.name}</td>
                <td className="t-muted">{s.freq}</td>
                <td className="t-muted">{s.to}</td>
                <td><span className="badge b-neutral">{s.fmt}</span></td>
                <td><span className={`badge ${s.status==='Active'?'b-pos':'b-neutral'}`}><span className="dotb" style={{background:s.status==='Active'?'var(--pos)':'var(--ink-4)'}}></span>{s.status}</span></td>
                <td className="num"><button className="icon-btn" style={{width:30,height:30}}><Im2.dots size={16}/></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardM2>
    </div>
  );
}

/* ===================== SETTINGS ===================== */
function PageSettings({ p }){
  const [tab,setTab]=useStateM2('Profile');
  const tabs=['Profile','Projects','Team & Roles','Integrations','Billing','Notifications'];
  return (
    <div className="fade-in">
      <div className="page-head">
        <div>
          <div className="crumb"><Im2.cog size={14}/> <b>Settings</b></div>
          <h1 className="page-title">Settings</h1>
          <p className="page-sub">Manage your organisation, team & platform preferences</p>
        </div>
      </div>
      <div className="grid" style={{gridTemplateColumns:'220px 1fr', alignItems:'start'}}>
        <div className="card" style={{padding:8}}>
          {tabs.map(t=>(
            <button key={t} className="nav-item" onClick={()=>setTab(t)} style={{color: tab===t?'var(--brand)':'var(--ink-2)', background: tab===t?'var(--brand-soft)':'transparent'}}>{t}</button>
          ))}
        </div>
        <CardM2 title={tab} sub="Update your organisation details" icon={Im2.cog}>
          {tab==='Billing' ? (
            <div>
              <div className="row between" style={{padding:'16px', borderRadius:'var(--r-md)', background:'linear-gradient(120deg,#F26722,#C2480C)', color:'#fff', marginBottom:18}}>
                <div><div style={{fontSize:11,fontWeight:700,letterSpacing:'.06em',opacity:.85}}>CURRENT PLAN</div><div style={{fontSize:20,fontWeight:700}}>Pro · ₹24,000/mo</div><div style={{fontSize:12.5,opacity:.9}}>5 projects · 25 team seats · billed annually</div></div>
              <button className="btn" style={{background:'#fff',color:'var(--brand-700)',borderColor:'#fff'}}>Upgrade to Scale</button>
              </div>
              <div className="row between mrow"><span className="muted2 fw6">Next invoice</span><span className="fw7">₹2,88,000 · 01 Jul 2026</span></div>
              <div className="row between mrow"><span className="muted2 fw6">Payment method</span><span className="fw7">HDFC •••• 4821</span></div>
              <div className="row between mrow"><span className="muted2 fw6">Billing email</span><span className="fw7">accounts@shilpgroup.in</span></div>
            </div>
          ) : (
            <div>
              {[
                ['Organisation name','Shilp Group Developers'],
                ['Primary contact','Rajan Mehta'],
                ['Email','rajan@shilpgroup.in'],
                ['Phone','+91 98250 11234'],
                ['RERA registration','PR/GJ/AHMEDABAD/2024/01892'],
                ['Default city','Ahmedabad, Gujarat'],
              ].map((f,i)=>(
                <div key={i} style={{marginBottom:16}}>
                  <label style={{fontSize:12,fontWeight:700,color:'var(--ink-2)',display:'block',marginBottom:6}}>{f[0]}</label>
                  <input defaultValue={f[1]} style={{width:'100%',padding:'10px 13px',borderRadius:'var(--r-sm)',border:'1px solid var(--line)',fontSize:13.5,fontFamily:'var(--font)',color:'var(--ink)',background:'var(--surface-2)'}}/>
                </div>
              ))}
              <div className="row gap-10" style={{marginTop:8}}>
                <button className="btn btn-primary">Save changes</button>
                <button className="btn">Cancel</button>
              </div>
            </div>
          )}
        </CardM2>
      </div>
    </div>
  );
}

window.PageReports = PageReports;
window.PageSettings = PageSettings;
