/* AddressBox — Property Tenders (row-based listing) */
const { useState:useStateTn, useMemo:useMemoTn } = React;
const Itn = window.I;
const { Menu:MenuTn } = window.UI;

const ACTIVE_COUNT = 312;

const TENDERS = [
  { price:92.22, emd:'₹10.00 Lac', id:96210090, corr:true, title:'Leasing Of Office Space At Different Floors In Ifsca Hq Building In Gift City', hi:['Office Space','Ifsca Hq Building','Gift City'], authority:'International Financial Services Centres Authority', loc:'Gandhinagar, Gujarat, India', city:'Gandhinagar', deadline:'04-01-2027', days:216, status:'Open' },
  { price:40.00, emd:'₹1.20 Lac', id:100429959, title:'Allotment Of Space For Ga Mro/Amo At Ankleshwar Airstrip In Gujarat', hi:['Ankleshwar Airstrip'], authority:'Gujarat State Aviation Infrastructure Company Limited', loc:'Ahmedabad, Gujarat, India', city:'Ahmedabad', deadline:'08-06-2026', days:6, status:'Closing Soon' },
  { price:33.60, emd:'₹13,440', id:100679548, title:'Leasing In Of Commercial Properties — Dcbo Amreli; Wet Lease (Maintenance To Be Borne By Lessor); Upto 20 Years; Ground Floor Or First Floor; As Per Tender Document', hi:['Commercial Properties','Wet Lease'], authority:'Employees State Insurance Corporation', loc:'Ahmedabad, Gujarat, India', city:'Ahmedabad', deadline:'08-06-2026', days:6, status:'Closing Soon' },
  { price:33.60, emd:'₹13,440', id:100679549, title:'Leasing In Of Commercial Properties — Dcbo Jamkhambhaliya; Wet Lease (Maintenance To Be Borne By Lessor); Upto 20 Years; Ground Floor Or First Floor; As Per Tender Document', hi:['Commercial Properties','Wet Lease'], authority:'Employees State Insurance Corporation', loc:'Ahmedabad, Gujarat, India', city:'Ahmedabad', deadline:'08-06-2026', days:6, status:'Closing Soon' },
  { price:33.60, emd:'₹13,440', id:100679550, title:'Leasing In Of Commercial Properties — Dcbo Palanpur; Wet Lease (Maintenance To Be Borne By Lessor); Upto 20 Years; Ground Floor Or First Floor; As Per Tender Documents', hi:['Commercial Properties','Wet Lease'], authority:'Employees State Insurance Corporation', loc:'Ahmedabad, Gujarat, India', city:'Ahmedabad', deadline:'08-06-2026', days:6, status:'Closing Soon' },
  { price:33.60, emd:'₹13,440', id:100679553, title:'Leasing In Of Commercial Properties — Dco Veraval; Wet Lease (Maintenance To Be Borne By Lessor); Upto 20 Years; Ground Floor Or First Floor; As Per Tender Documents', hi:['Commercial Properties','Wet Lease'], authority:'Employees State Insurance Corporation', loc:'Ahmedabad, Gujarat, India', city:'Ahmedabad', deadline:'08-06-2026', days:6, status:'Closing Soon' },
  { price:215.00, emd:'₹2.15 Lac', id:100711204, title:'Construction Of Multilevel Car Parking At Sabarmati Riverfront Phase 2', hi:['Multilevel Car Parking','Sabarmati Riverfront'], authority:'Ahmedabad Municipal Corporation', loc:'Ahmedabad, Gujarat, India', city:'Ahmedabad', deadline:'18-06-2026', days:16, status:'Open' },
  { price:1250.00, emd:'₹12.50 Lac', id:100698321, corr:true, title:'Development Of Integrated Township On PPP Basis At Sargasan Sector 7', hi:['Integrated Township','PPP Basis','Sargasan Sector 7'], authority:'Gandhinagar Urban Development Authority', loc:'Gandhinagar, Gujarat, India', city:'Gandhinagar', deadline:'12-07-2026', days:40, status:'Open' },
  { price:88.40, emd:'₹88,400', id:100655019, title:'Redevelopment Of Bus Terminal Complex On Design-Build-Operate Model', hi:['Bus Terminal Complex','Design-Build-Operate'], authority:'Gujarat State Road Transport Corporation', loc:'Gandhinagar, Gujarat, India', city:'Gandhinagar', deadline:'11-06-2026', days:9, status:'Closing Soon' },
  { price:148.00, emd:'₹1.48 Lac', id:100702887, title:'Slum Rehabilitation Housing — 1,200 Units Under PMAY At Vatva', hi:['Slum Rehabilitation Housing','PMAY','Vatva'], authority:'Gujarat Housing Board', loc:'Ahmedabad, Gujarat, India', city:'Ahmedabad', deadline:'09-07-2026', days:37, status:'Open' },
  { price:58.00, emd:'₹58,000', id:100688145, title:'Common Infrastructure Works For Industrial Park At Mahudi', hi:['Common Infrastructure Works','Industrial Park'], authority:'Gujarat Industrial Development Corporation', loc:'Gandhinagar, Gujarat, India', city:'Gandhinagar', deadline:'19-06-2026', days:17, status:'Open' },
  { price:41.00, emd:'₹41,000', id:100690772, title:'Augmentation Of Water Supply Distribution Network — North Zone', hi:['Water Supply Distribution Network'], authority:'Ahmedabad Municipal Corporation', loc:'Ahmedabad, Gujarat, India', city:'Ahmedabad', deadline:'28-06-2026', days:26, status:'Open' },
  { price:76.50, emd:'₹76,500', id:100671330, corr:true, title:'Mixed-Use Riverfront Parcel Development — Expression Of Interest', hi:['Mixed-Use Riverfront Parcel','Expression Of Interest'], authority:'Ahmedabad Urban Development Authority', loc:'Ahmedabad, Gujarat, India', city:'Ahmedabad', deadline:'30-06-2026', days:28, status:'Open' },
  { price:34.00, emd:'₹34,000', id:100665401, title:'Plotted Residential Development At Raysan Under Town Planning Scheme', hi:['Plotted Residential Development','Raysan'], authority:'Gandhinagar Urban Development Authority', loc:'Gandhinagar, Gujarat, India', city:'Gandhinagar', deadline:'25-06-2026', days:23, status:'Open' },
];

const SORTS = ['Price: High to Low','Price: Low to High','Deadline: Soonest','Recently Added'];

function fmtPrice(v){ return '₹'+v.toLocaleString('en-IN',{minimumFractionDigits:2, maximumFractionDigits:2})+' Lac'; }

function HiTitle({ title, hi }){
  if(!hi || !hi.length) return <span>{title}</span>;
  const esc=hi.map(w=>w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));
  const re=new RegExp('('+esc.join('|')+')','gi');
  const set=new Set(hi.map(w=>w.toLowerCase()));
  const parts=title.split(re);
  return <span>{parts.map((part,i)=> set.has(part.toLowerCase()) ? <span key={i} className="hl">{part}</span> : <span key={i}>{part}</span>)}</span>;
}

function TenderRow({ t, no, onView }){
  const daysCls = t.days<=0 ? {color:'var(--ink-4)',background:'var(--bg-2)'} : t.days<=7 ? {color:'var(--neg)',background:'var(--neg-soft)'} : t.days<=30 ? {color:'#B97A06',background:'var(--warn-soft)'} : {color:'var(--ink-2)',background:'var(--bg-2)'};
  return (
    <div className="trow" onClick={onView}>
      <div className="trow-no">{no}.</div>
      <div className="trow-main">
        <div className="trow-meta">
          <span className="price">{fmtPrice(t.price)}</span>
          <span className="sep"></span>
          <span>EMD: <b>{t.emd}</b></span>
          <span className="sep"></span>
          <span>Tender ID: <b>{t.id}</b></span>
        </div>
        <div className="trow-title">
          {t.corr && <span className="corr">Corrigendum : </span>}
          <HiTitle title={t.title} hi={t.hi}/>
        </div>
        <div className="trow-sub">
          <span className="auth"><Itn.building size={14}/>{t.authority}</span>
          <span className="loc"><Itn.pin size={14}/>{t.loc}</span>
        </div>
      </div>
      <div className="trow-right">
        <div><span className="dl-label">Submission Deadline: </span><span className="dl-date">{t.deadline}</span></div>
        <div className="dl-days" style={daysCls}>{t.days<=0?'Closed':`${t.days} Days Left`}</div>
      </div>
    </div>
  );
}

function Tenders({ p, onNav }){
  const [sort,setSort]=useStateTn('Price: High to Low');
  const [loc,setLoc]=useStateTn('');

  const rows=useMemoTn(()=>{
    let r=TENDERS.filter(t=>loc===''||t.city===loc);
    const cmp={
      'Price: High to Low':(a,b)=>b.price-a.price,
      'Price: Low to High':(a,b)=>a.price-b.price,
      'Deadline: Soonest':(a,b)=>a.days-b.days,
      'Recently Added':(a,b)=>b.id-a.id,
    }[sort];
    return [...r].sort(cmp);
  },[sort,loc]);

  const totalCr=(TENDERS.reduce((a,t)=>a+t.price,0)/100);
  const stats=[
    { label:'Active Tenders', value:ACTIVE_COUNT, icon:Itn.doc, sub:'live opportunities' },
    { label:'Closing This Week', value:TENDERS.filter(t=>t.days<=7).length, icon:Itn.clock, sub:'submit before deadline' },
    { label:'In Your Cities', value:TENDERS.length, icon:Itn.pin, sub:'Ahmedabad & Gandhinagar' },
    { label:'Total Live Value', value:'₹'+totalCr.toFixed(0)+' Cr', icon:Itn.rupee, sub:'across active tenders' },
  ];

  return (
    <div className="fade-in">
      <div className="page-head">
        <div>
          <div className="crumb"><Itn.doc size={14}/> Operations <Itn.chevRight size={12}/> <b>Property Tenders</b></div>
          <h1 className="page-title">Property Tenders</h1>
          <p className="page-sub">Government & development tenders across Ahmedabad and Gandhinagar</p>
        </div>
        <div className="ph-actions">
          <button className="btn"><Itn.cal size={16}/> Deadlines</button>
          <button className="btn btn-primary"><Itn.plus size={16}/> New bid</button>
        </div>
      </div>

      {/* matched-tenders highlight */}
      <div style={{display:'flex', alignItems:'center', gap:14, padding:'14px 18px', marginBottom:18, borderRadius:'var(--r-lg)', border:'1px solid var(--brand-soft-2)', background:'var(--brand-soft)'}}>
        <div className="ni-ico" style={{width:38,height:38,flex:'0 0 38px',background:'#fff',color:'var(--brand)'}}><Itn.bolt size={19}/></div>
        <div style={{flex:1}}>
          <div style={{fontSize:13.5, fontWeight:700, color:'var(--ink)'}}>6 tenders match your project types this week</div>
          <div style={{fontSize:12.5, color:'var(--ink-2)'}}>Residential & mixed-use opportunities in your active micro-markets.</div>
        </div>
        <button className="btn btn-sm" style={{background:'#fff'}}>View matches <Itn.arrowRight size={14}/></button>
      </div>

      <div className="grid" style={{gridTemplateColumns:'repeat(4,1fr)', marginBottom:18}}>
        {stats.map((s,i)=>(
          <div key={i} className="pkpi">
            <div className="pkpi-top"><span className="pkpi-ico"><s.icon size={18}/></span><span className="pkpi-label">{s.label}</span></div>
            <div className="pkpi-val tnum">{s.value}</div>
            <div className="pkpi-sub">{s.sub}</div>
          </div>
        ))}
      </div>

      {/* listing */}
      <div className="card" style={{padding:0, overflow:'hidden'}}>
        <div className="tender-bar">
          <span className="tender-tab">Active Tenders <span className="tt-count">{ACTIVE_COUNT}</span></span>
          <div className="row gap-6" style={{marginLeft:'auto', paddingBottom:6}}>
            {['','Ahmedabad','Gandhinagar'].map(c=>(
              <button key={c||'all'} className={`chip ${loc===c?'on':''}`} onClick={()=>setLoc(c)} style={{padding:'6px 12px'}}>{c||'All Cities'}</button>
            ))}
            <MenuTn label="Sort" value={sort} options={SORTS} onChange={setSort} icon={Itn.sortArrows}/>
          </div>
        </div>

        <div>
          {rows.map((t,i)=>(
            <TenderRow key={t.id} t={t} no={i+1} onView={()=>onNav && onNav('tenders')}/>
          ))}
        </div>

        <div className="row between" style={{padding:'14px 20px', borderTop:'1px solid var(--line-2)'}}>
          <span style={{fontSize:12.5,color:'var(--ink-3)',fontWeight:600}}>Showing {rows.length} of {ACTIVE_COUNT} active tenders</span>
          <button className="btn btn-sm">Load more <Itn.chevDown size={14}/></button>
        </div>
      </div>
    </div>
  );
}

window.PageTenders = Tenders;
