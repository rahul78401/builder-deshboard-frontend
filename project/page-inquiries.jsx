/* AddressBox — My Inquiries (inquiry management workspace) */
const { useState:useStateInq, useMemo:useMemoInq, useRef:useRefInq, useEffect:useEffectInq } = React;
const Iinq = window.I;
const ABinq = window.AB;
const { Card:CardInq, Avatar:AvatarInq, Menu:MenuInq } = window.UI;
const InquiryDrawerC = window.InquiryDrawer;

const STATUS = {
  'New Inquiry':        { dot:'#3B7DD8', soft:'var(--info-soft)',   ink:'var(--info)' },
  'Contacted':          { dot:'#7C5CE0', soft:'var(--purple-soft)', ink:'var(--purple)' },
  'Follow-up Scheduled':{ dot:'#E8A013', soft:'var(--warn-soft)',   ink:'#B97A06' },
  'Site Visit Planned': { dot:'#11A8A0', soft:'#E6F6F5',            ink:'#0C857F' },
  'Negotiation':        { dot:'#F26722', soft:'var(--brand-soft)',  ink:'var(--brand-700)' },
  'Booked':             { dot:'#119C6A', soft:'var(--pos-soft)',    ink:'var(--pos)' },
  'Closed':             { dot:'#9AA6B1', soft:'var(--bg-2)',        ink:'var(--ink-3)' },
  'Not Interested':     { dot:'#E04848', soft:'var(--neg-soft)',    ink:'var(--neg)' },
};
const STATUS_LIST = Object.keys(STATUS);
const LOCS = { Ahmedabad:['SG Highway','Prahlad Nagar','Bopal','Satellite','Sabarmati Riverfront','Shela'], Gandhinagar:['Kudasan','Sargasan','Raysan','GIFT City','Adalaj'] };
const FB=['Overdue','Today','Tomorrow','Upcoming'];
const NEXT={ 'New Inquiry':'Call buyer within 2 hours','Contacted':'Share shortlisted units & schedule a visit','Follow-up Scheduled':'Confirm the follow-up call slot','Site Visit Planned':'Send site-visit confirmation & directions','Negotiation':'Share final pricing & booking form','Booked':'Initiate documentation & payment','Closed':'Re-engage with a fresh offer','Not Interested':'Archive or nurture for future launches' };

function mapStatus(l){
  const m=l.id%8;
  if(l.stage==='Booked') return 'Booked';
  if(l.stage==='Negotiation') return m<6?'Negotiation':'Booked';
  if(l.stage==='Site Visit') return m<4?'Site Visit Planned':'Follow-up Scheduled';
  if(l.stage==='Contacted') return m<4?'Contacted':(m<6?'Follow-up Scheduled':'Not Interested');
  return m<6?'New Inquiry':(m<7?'Contacted':'Closed');
}

const INQUIRIES = ABinq.leadsAll.map(l=>{
  const status=mapStatus(l);
  const locs=LOCS[l.city]||['City Centre'];
  const special=/villa|plot|penthouse/i.test(l.config);
  const bed=(l.config.match(/(\d)/)||[])[1] || (special?4:3);
  const d=new Date(2026,5,1); d.setDate(d.getDate()-l.days);
  const hasFollow=(status==='Follow-up Scheduled'||status==='Site Visit Planned');
  const bucket=hasFollow?FB[l.id%4]:null;
  const followLabel=!bucket?null:{Overdue:'Overdue by '+(1+l.id%3)+'d',Today:'Today · '+['10:30 AM','2:00 PM','4:30 PM','6:00 PM'][l.id%4],Tomorrow:'Tomorrow · '+['11:00 AM','1:30 PM','3:00 PM'][l.id%3],Upcoming:'In '+(2+l.id%5)+' days'}[bucket];
  const dd=String(d.getDate()).padStart(2,'0'), mm=String(d.getMonth()+1).padStart(2,'0');
  const cat = /villa/i.test(l.config)?'Villa':/plot/i.test(l.config)?'Plot':/penthouse/i.test(l.config)?'Penthouse':'Flat';
  return {
    ...l,
    inqId:'INQ-'+l.id,
    leadNo: 140000 + (l.id*37 % 600000),
    status,
    project:l.projectName,
    propertyType: special?l.config:l.config+' Apartment',
    category: cat,
    bhk: /plot|shop/i.test(l.config)?'–':bed+' BHK',
    locality: locs[l.id%locs.length],
    budgetStr: ABinq.inrStr(l.budget),
    budgetBucket: l.budget<7500000?'< ₹75 L':l.budget<15000000?'₹75 L – 1.5 Cr':'> ₹1.5 Cr',
    bedrooms: bed,
    buyerName: l.name,
    contact: l.phone,
    listingType: (l.id%6===0)?'Rent':'Buy',
    inquiryDate: dd+'-'+mm+'-'+d.getFullYear(),
    note: ['–','Call back after 6 PM','Wants a corner unit','Comparing 2 projects','Site visit completed','–'][l.id%6],
    followBucket:bucket, followLabel,
    followTask: status==='Site Visit Planned'?'Site visit':'Follow-up call',
    nextAction: NEXT[status],
  };
});

/* ---------- HERO ---------- */
function InqHero({ onTab }){
  return (
    <div className="ihero">
      <div className="ihero-inner">
        <div className="ihero-ico"><Iinq.users size={24}/></div>
        <div>
          <h3>Stay Connected With Interested Buyers</h3>
          <p>Respond quickly, schedule follow-ups, and convert inquiries into site visits and bookings.</p>
        </div>
        <div className="ihero-cta">
          <button className="btn btn-primary" onClick={()=>onTab('followups')}><Iinq.cal size={16}/> View Follow-ups</button>
          <button className="btn" style={{background:'rgba(255,255,255,.1)',borderColor:'rgba(255,255,255,.22)',color:'#fff'}}>Explore Best Practices</button>
        </div>
      </div>
    </div>
  );
}

/* ---------- STATUS PILL (clickable to change) ---------- */
function StatusPill({ value, onChange }){
  const [open,setOpen]=useStateInq(false);
  const sm=STATUS[value];
  return (
    <span style={{position:'relative', display:'inline-block'}}>
      <span className="status-pill" style={{background:sm.soft,color:sm.ink}} onClick={()=>setOpen(o=>!o)}>
        <span className="sp-dot" style={{background:sm.dot}}></span>{value}<Iinq.chevDown size={12} className="sp-chev"/>
      </span>
      {open && (
        <React.Fragment>
          <div className="menu-backdrop" onClick={()=>setOpen(false)}></div>
          <div className="status-menu" style={{top:'calc(100% + 5px)', left:0}}>
            {STATUS_LIST.map(s=>(
              <button key={s} onClick={()=>{ onChange(s); setOpen(false); }}>
                <span className="sp-dot" style={{background:STATUS[s].dot}}></span>{s}
                {s===value && <span style={{marginLeft:'auto',color:'var(--brand)'}}><Iinq.check size={14}/></span>}
              </button>
            ))}
          </div>
        </React.Fragment>
      )}
    </span>
  );
}

/* ---------- ROW ACTIONS ---------- */
function RowActions({ onView, menuOpen, setMenuOpen, id }){
  const items=[
    { lab:'Schedule Follow-up', ic:Iinq.cal },
    { lab:'Add Note', ic:Iinq.doc },
    { lab:'Assign Team Member', ic:Iinq.users },
  ];
  return (
    <div className="row-actions" style={{position:'relative'}}>
      <button className="icon-btn" title="View details" onClick={onView}><Iinq.eye size={16}/></button>
      <button className="icon-btn" title="Call buyer"><Iinq.phone size={15}/></button>
      <button className="icon-btn" title="More" onClick={()=>setMenuOpen(menuOpen===id?null:id)}><Iinq.dots size={16}/></button>
      {menuOpen===id && (
        <React.Fragment>
          <div className="menu-backdrop" onClick={()=>setMenuOpen(null)}></div>
          <div className="pcard-menu" style={{top:'calc(100% + 4px)', bottom:'auto'}}>
            {items.map((m,i)=><button key={i} onClick={()=>setMenuOpen(null)}><m.ic size={15}/> {m.lab}</button>)}
          </div>
        </React.Fragment>
      )}
    </div>
  );
}

/* ---------- WIDGETS ---------- */
function Widgets({ data }){
  const ups=data.filter(i=>i.followBucket&&i.followBucket!=='Overdue').slice(0,4);
  const contacted=data.filter(i=>i.status==='Contacted').slice(0,4);
  const latest=[...data].sort((a,b)=>a.days-b.days).slice(0,4);
  const widgets=[
    { title:'Upcoming Follow-ups', ic:Iinq.cal, rows:ups.map(i=>({n:i.buyerName,s:i.followTask+' · '+i.project,t:i.followLabel?i.followLabel.split('·')[0].trim():'',c:i.owner.color})) },
    { title:'Recently Contacted', ic:Iinq.phone, rows:contacted.map(i=>({n:i.buyerName,s:i.project,t:i.days+'d ago',c:i.owner.color})) },
    { title:'Latest Inquiry Activity', ic:Iinq.spark, rows:latest.map(i=>({n:i.buyerName,s:'New inquiry · '+i.locality,t:i.days===0?'Today':i.days+'d ago',c:i.owner.color})) },
  ];
  return (
    <div>
      {widgets.map((w,i)=>(
        <div key={i} className="widget">
          <div className="widget-head"><span className="wh-ico"><w.ic size={16}/></span><h5>{w.title}</h5></div>
          {w.rows.length?w.rows.map((r,j)=>(
            <div key={j} className="widget-item">
              <AvatarInq name={r.n} color={r.c} size={32}/>
              <div style={{flex:1,minWidth:0}}><div className="wi-name">{r.n}</div><div className="wi-sub">{r.s}</div></div>
              <span className="wi-time">{r.t}</span>
            </div>
          )):<div style={{padding:'14px 16px',fontSize:12.5,color:'var(--ink-4)'}}>Nothing here yet.</div>}
        </div>
      ))}
      <div className="widget">
        <div className="widget-head"><span className="wh-ico"><Iinq.doc size={16}/></span><h5>Recent Notes</h5></div>
        <div style={{padding:'12px 16px'}}>
          <div className="note-card"><p>Buyer keen on higher floors with city view — ready to book in 2 weeks.</p><div className="nc-meta">Anita Rao · 1d ago</div></div>
          <div className="note-card" style={{marginBottom:0}}><p>Requested weekend site visit, bringing family.</p><div className="nc-meta">Rajesh Kumar · 2d ago</div></div>
        </div>
      </div>
    </div>
  );
}

/* ---------- FOLLOW-UPS VIEW ---------- */
function FollowUps({ data, onView }){
  const groups=FB.map(b=>({ name:b, color:{Overdue:'#E04848',Today:'#F26722',Tomorrow:'#E8A013',Upcoming:'#3B7DD8'}[b], items:data.filter(i=>i.followBucket===b) })).filter(g=>g.items.length);
  if(!groups.length) return <div className="card"><div className="empty"><div className="e-ico"><Iinq.cal size={26}/></div><h4>No follow-ups scheduled</h4><p>Schedule follow-ups from your inquiries and they'll show up here, organised by due date.</p></div></div>;
  return (
    <div>
      {groups.map(g=>(
        <div key={g.name}>
          <div className="fgroup-head"><span className="fg-dot" style={{background:g.color}}></span><span className="fg-name">{g.name}</span><span className="fg-count">{g.items.length}</span></div>
          {g.items.map(i=>(
            <div key={i.id} className={`fcard ${g.name==='Overdue'?'overdue':''}`}>
              <AvatarInq name={i.buyerName} color={i.owner.color} size={40}/>
              <div style={{flex:1,minWidth:0}}>
                <div className="fc-task">{i.followTask} · {i.buyerName}</div>
                <div className="fc-meta">{i.project} · {i.propertyType} · {i.locality}</div>
              </div>
              <div className="tright" style={{marginRight:6}}>
                <div style={{fontSize:12.5,fontWeight:700,whiteSpace:'nowrap',color:g.name==='Overdue'?'var(--neg)':'var(--ink)'}}>{i.followLabel}</div>
                <div style={{fontSize:11,color:'var(--ink-4)',whiteSpace:'nowrap'}}>{i.contact}</div>
              </div>
              <button className="btn btn-sm"><Iinq.phone size={14}/> Call</button>
              <button className="btn btn-sm btn-primary" onClick={()=>onView(i)}>View</button>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

/* ---------- READABLE INQUIRY TABLE ---------- */
function InqTable({ rows, tab, onView, onStatus }){
  const fu = tab==='followups';
  return (
    <table className="tbl tbl-inq">
      <thead><tr>
        <th>#</th><th>Status</th><th>Lead Id</th><th>Type</th><th>Property Type</th><th>Locality</th>
        <th className="num">Budget</th><th>Area</th><th>BHK</th><th>Property Details</th>
        <th>Contact Name</th><th>Contact No.</th><th>Source</th>
        <th>{fu?'Follow-up Date':'Inquiry Date'}</th>
        {fu && <th>Note</th>}
        <th className="num">Action</th>
      </tr></thead>
      <tbody>
        {rows.map((i,idx)=>(
          <tr key={i.id}>
            <td className="rownum">{idx+1}</td>
            <td><StatusPill value={i.status} onChange={s=>onStatus(i.id,s)}/></td>
            <td className="t-strong tnum">{i.leadNo}</td>
            <td>{i.listingType}</td>
            <td>{i.category}</td>
            <td><div style={{fontWeight:700,color:'var(--ink)'}}>{i.locality}</div><div style={{fontSize:11.5,color:'var(--ink-3)'}}>{i.city}</div></td>
            <td className="num t-strong disp">{i.budgetStr}</td>
            <td className="t-muted">–</td>
            <td>{i.bhk}</td>
            <td><span className="pd-link" onClick={()=>onView(i)}>{i.project}</span></td>
            <td className="t-strong">{i.buyerName}</td>
            <td className="t-muted">{i.contact}</td>
            <td className="t-muted">{i.source}</td>
            <td className="t-muted">{fu?i.followLabel:i.inquiryDate}</td>
            {fu && <td className="t-muted">{i.note}</td>}
            <td className="num"><button className="btn-view" onClick={()=>onView(i)}>View</button></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/* ---------- PAGE ---------- */
const SAVED=['Hot buyers (80+ score)','Site visits due','Premium budget','New this week'];

function Inquiries({ p, onNav }){
  const [data,setData]=useStateInq(INQUIRIES);
  const [tab,setTab]=useStateInq('fresh');
  const [q,setQ]=useStateInq('');
  const [focus,setFocus]=useStateInq(false);
  const [ptype,setPtype]=useStateInq('All Property');
  const [loc,setLoc]=useStateInq('All Localities');
  const [src,setSrc]=useStateInq('All Sources');
  const [budget,setBudget]=useStateInq('All Budgets');
  const [bed,setBed]=useStateInq('All BHK');
  const [listing,setListing]=useStateInq('Buy & Rent');
  const [menuOpen,setMenuOpen]=useStateInq(null);
  const [drawer,setDrawer]=useStateInq(null);

  const counts={ fresh:data.filter(i=>i.status==='New Inquiry').length, followups:data.filter(i=>i.followBucket).length, all:data.length };
  const setStatus=(id,s)=>setData(d=>d.map(i=>i.id===id?{...i,status:s,nextAction:NEXT[s]}:i));

  const activeFilters=[ptype!=='All Property',loc!=='All Localities',src!=='All Sources',budget!=='All Budgets',bed!=='All BHK',listing!=='Buy & Rent'].filter(Boolean).length;
  const clearAll=()=>{ setQ('');setPtype('All Property');setLoc('All Localities');setSrc('All Sources');setBudget('All Budgets');setBed('All BHK');setListing('Buy & Rent'); };

  const tabbed = tab==='fresh'?data.filter(i=>i.status==='New Inquiry') : tab==='followups'?data.filter(i=>i.followBucket) : data;
  const rows=tabbed.filter(i=>
    (ptype==='All Property'||i.propertyType.includes(ptype)) &&
    (loc==='All Localities'||i.locality===loc) &&
    (src==='All Sources'||i.source===src) &&
    (budget==='All Budgets'||i.budgetBucket===budget) &&
    (bed==='All BHK'||String(i.bedrooms)===bed[0]) &&
    (listing==='Buy & Rent'||i.listingType===listing) &&
    (q===''||[i.buyerName,i.project,i.locality,i.inqId].some(x=>x.toLowerCase().includes(q.toLowerCase())))
  );
  const suggestions = q.length>0 ? [...new Set(data.flatMap(i=>[i.project,i.locality,i.buyerName]).filter(x=>x.toLowerCase().includes(q.toLowerCase())))].slice(0,5) : [];

  const tabs=[
    { id:'fresh', name:'Fresh Inquiries', desc:'New inquiries received from your projects.', ic:Iinq.spark, count:counts.fresh },
    { id:'followups', name:'My Follow-ups', desc:'Inquiries with scheduled follow-up actions.', ic:Iinq.cal, count:counts.followups },
    { id:'all', name:'All Inquiries', desc:'Complete inquiry history across projects.', ic:Iinq.inbox, count:counts.all },
  ];

  return (
    <div className="fade-in">
      <div className="page-head">
        <div>
          <div className="crumb"><Iinq.inbox size={14}/> Sales <Iinq.chevRight size={12}/> <b>My Inquiries</b></div>
          <h1 className="page-title">My Inquiries</h1>
          <p className="page-sub">Manage all inquiries received across your projects and track buyer engagement efficiently.</p>
        </div>
        <div className="ph-actions">
          <button className="btn"><Iinq.download size={16}/> Export</button>
        </div>
      </div>

      <div className="itabs">
        {tabs.map(t=>(
          <button key={t.id} className={`itab ${tab===t.id?'on':''}`} onClick={()=>setTab(t.id)}>
            <div className="it-top"><span className="it-ico"><t.ic size={18}/></span><span className="it-name">{t.name}</span><span className="it-count tnum">{t.count}</span></div>
            <div className="it-desc">{t.desc}</div>
          </button>
        ))}
      </div>

      <div>
        <div>
          {/* filter toolbar */}
          <div className="ifilter">
            <div style={{position:'relative'}}>
              <div className="proj-search">
                <Iinq.search size={16}/>
                <input placeholder="Search inquiries…" value={q} onChange={e=>setQ(e.target.value)} onFocus={()=>setFocus(true)} onBlur={()=>setTimeout(()=>setFocus(false),150)}/>
              </div>
              {focus && suggestions.length>0 && (
                <div className="status-menu" style={{top:'calc(100% + 4px)', left:0, width:248}}>
                  {suggestions.map((s,i)=><button key={i} onMouseDown={()=>setQ(s)}><Iinq.search size={13}/> {s}</button>)}
                </div>
              )}
            </div>
            <MenuInq label="Listing" value={listing} options={['Buy & Rent','Buy','Rent']} onChange={setListing}/>
            <MenuInq label="Property" value={ptype} options={['All Property','2 BHK','3 BHK','4 BHK','Villa','Plot','Penthouse']} onChange={setPtype}/>
            <MenuInq label="Locality" value={loc} options={['All Localities',...new Set(data.map(i=>i.locality))]} onChange={setLoc}/>
            <MenuInq label="Budget" value={budget} options={['All Budgets','< ₹75 L','₹75 L – 1.5 Cr','> ₹1.5 Cr']} onChange={setBudget}/>
            <MenuInq label="BHK" value={bed} options={['All BHK','1 BHK','2 BHK','3 BHK','4 BHK']} onChange={setBed}/>
            <MenuInq label="Source" value={src} options={['All Sources',...new Set(data.map(i=>i.source))]} onChange={setSrc}/>
            <div className="row gap-6" style={{marginLeft:'auto'}}>
              <MenuInq label="Saved Filters" value="Saved Filters" options={SAVED} onChange={(v)=>{ if(v==='Premium budget')setBudget('> ₹1.5 Cr'); else if(v==='Site visits due')setTab('followups'); }} icon={Iinq.star}/>
              <button className="chip chip-clear" onClick={clearAll} style={{padding:'7px 12px'}}><Iinq.close size={13}/> Clear All{activeFilters>0&&<span className="filter-count">{activeFilters}</span>}</button>
            </div>
          </div>

          {/* content */}
          {tab==='fresh' && rows.length===0 ? (
            <div className="card" style={{borderRadius:'0 0 var(--r-md) var(--r-md)'}}>
              <div className="empty" style={{padding:'56px 24px'}}>
                <div className="e-ico" style={{width:68,height:68,borderRadius:18,background:'var(--info-soft)',color:'var(--info)'}}><Iinq.inbox size={28}/></div>
                <h4 style={{fontSize:17}}>No New Inquiries Yet</h4>
                <p>New inquiries from your projects will appear here automatically as buyers reach out.</p>
              </div>
            </div>
          ) : rows.length===0 ? (
            <div className="card" style={{borderRadius:'0 0 var(--r-md) var(--r-md)'}}><div className="empty"><div className="e-ico"><Iinq.search size={26}/></div><h4>No inquiries match your filters</h4><p>Try clearing filters or adjusting your search.</p></div></div>
          ) : (
            <div className="card" style={{borderRadius:'0 0 var(--r-md) var(--r-md)', padding:0, overflow:'hidden'}}>
              <div style={{overflowX:'auto'}}>
                <InqTable rows={rows} tab={tab} onView={setDrawer} onStatus={setStatus}/>
              </div>
              <div className="row between" style={{padding:'12px 18px', borderTop:'1px solid var(--line-2)'}}><span style={{fontSize:12.5,color:'var(--ink-3)',fontWeight:600}}>Showing {rows.length} inquiries</span></div>
            </div>
          )}
        </div>
      </div>

      <InquiryDrawerC inq={drawer} statusMeta={STATUS} onClose={()=>setDrawer(null)}/>
    </div>
  );
}

window.PageInquiries = Inquiries;
