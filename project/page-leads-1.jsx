/* AddressBox — Leads: analytics summary + drag/drop kanban */
const { useState:useStateLk, useMemo:useMemoLk } = React;
const Ilk = window.I;
const ABlk = window.AB;
const { Card:CardLk, Avatar:AvatarLk, Score:ScoreLk, Bar:BarLk, Delta:DeltaLk } = window.UI;
const { Spark:SparkLk } = window.Charts;

const STAGE_META = {
  'New':        { color:'#3B7DD8', soft:'#E8F0FB' },
  'Contacted':  { color:'#7C5CE0', soft:'#EEEAFB' },
  'Site Visit': { color:'#E8A013', soft:'#FBF1DC' },
  'Negotiation':{ color:'#F26722', soft:'#FEF0E7' },
  'Booked':     { color:'#119C6A', soft:'#E4F6EE' },
};
const TEMP_META = {
  Hot:  { icon:Ilk.fire, color:'#E04848', soft:'#FCEAEA' },
  Warm: { icon:Ilk.spark, color:'#E8A013', soft:'#FBF1DC' },
  Cold: { icon:Ilk.clock, color:'#7B8895', soft:'#EEF1F4' },
};

function LeadAnalytics({ leads, p }){
  const hot=leads.filter(l=>l.temp==='Hot').length;
  const newW=leads.filter(l=>l.stage==='New').length;
  const visits=leads.filter(l=>l.stage==='Site Visit').length;
  const booked=leads.filter(l=>l.stage==='Booked').length;
  const stats=[
    { label:'Active Leads', value:leads.length, icon:Ilk.users, bg:'var(--info-soft)', c:'var(--info)', delta:p.kpis.leadsDelta },
    { label:'Hot Leads', value:hot, icon:Ilk.fire, bg:'var(--neg-soft)', c:'var(--neg)', delta:14.2, sub:'high intent' },
    { label:'Avg Response', value:'4.2', unit:' min', icon:Ilk.clock, bg:'var(--brand-soft)', c:'var(--brand)', delta:-18.0, good:true },
    { label:'Visits Set', value:visits, icon:Ilk.cal, bg:'var(--warn-soft)', c:'#E8A013', delta:9.0 },
    { label:'Booked', value:booked, icon:Ilk.checkCirc, bg:'var(--pos-soft)', c:'var(--pos)', delta:p.kpis.bookingsDelta },
  ];
  return (
    <div className="grid" style={{gridTemplateColumns:'repeat(5,1fr)', marginBottom:18}}>
      {stats.map((s,i)=>(
        <div key={i} className="card" style={{padding:'16px 18px'}}>
          <div className="row gap-10" style={{marginBottom:12}}>
            <div className="kpi-ico" style={{width:32,height:32,flex:'0 0 32px',background:s.bg,color:s.c}}><s.icon size={17}/></div>
            <span style={{fontSize:11.5,fontWeight:700,color:'var(--ink-2)',whiteSpace:'nowrap'}}>{s.label}</span>
          </div>
          <div className="disp tnum" style={{fontSize:25,fontWeight:700,color:'var(--ink)',lineHeight:1}}>{s.value}{s.unit&&<span style={{fontSize:14,color:'var(--ink-3)'}}>{s.unit}</span>}</div>
          <div className="row gap-6" style={{marginTop:8}}>
            <span className={`delta ${s.good?(s.delta<0?'up':'down'):(s.delta>0?'up':'down')}`}>{s.delta>0?'+':''}{s.delta}%</span>
            {s.sub && <span className="vs">{s.sub}</span>}
          </div>
        </div>
      ))}
    </div>
  );
}

function LeadQuality({ leads }){
  const total=leads.length||1;
  const hot=leads.filter(l=>l.temp==='Hot').length;
  const warm=leads.filter(l=>l.temp==='Warm').length;
  const cold=leads.filter(l=>l.temp==='Cold').length;
  const avgScore=Math.round(leads.reduce((a,l)=>a+l.score,0)/total);
  const rows=[
    { name:'Hot · ready to book', value:hot, color:'#E04848' },
    { name:'Warm · nurturing', value:warm, color:'#E8A013' },
    { name:'Cold · early stage', value:cold, color:'#9AA6B1' },
  ];
  return (
    <CardLk title="Lead Quality Score" sub="Intent scoring across active pipeline" icon={Ilk.target}>
      <div className="row gap-16" style={{alignItems:'center', marginBottom:16}}>
        <div style={{textAlign:'center'}}>
          <div className="disp" style={{fontSize:40,fontWeight:700,color: avgScore>=70?'#119C6A':avgScore>=55?'#E8A013':'#E04848',lineHeight:1}}>{avgScore}</div>
          <div style={{fontSize:11,color:'var(--ink-3)',fontWeight:700,textTransform:'uppercase',letterSpacing:'.04em'}}>Avg score</div>
        </div>
        <div style={{flex:1}}>
          {rows.map((r,i)=>(
            <div key={i} style={{marginBottom:10}}>
              <div className="row between" style={{marginBottom:4}}>
                <span style={{fontSize:12.5,fontWeight:600,color:'var(--ink-2)',whiteSpace:'nowrap'}}>{r.name}</span>
                <span className="disp" style={{fontSize:12.5,fontWeight:700,color:'var(--ink)'}}>{r.value}</span>
              </div>
              <BarLk pct={r.value/total*100} color={r.color}/>
            </div>
          ))}
        </div>
      </div>
      <div className="insight">
        <div className="ins-ico" style={{background:'var(--brand-soft)',color:'var(--brand)'}}><Ilk.bolt size={17}/></div>
        <div>
          <h5>{hot} hot leads need action today</h5>
          <p>These leads have an 80+ intent score and have been idle. Prioritise calls to lift conversion.</p>
        </div>
      </div>
    </CardLk>
  );
}

/* ---------- KANBAN ---------- */
function LeadCard({ lead, onDragStart, dragging }){
  const tm=TEMP_META[lead.temp];
  return (
    <div className="kcard" draggable onDragStart={e=>onDragStart(e,lead.id)} data-dragging={dragging}
      style={{opacity:dragging?0.4:1}}>
      <div className="kc-top">
        <AvatarLk name={lead.name} color={lead.owner.color} size={32}/>
        <div style={{flex:1,minWidth:0}}>
          <div className="kc-nm">{lead.name}</div>
          <div className="kc-ph">{lead.config} · {lead.city}</div>
        </div>
        <span className="badge" style={{background:tm.soft,color:tm.color,fontSize:10,padding:'2px 7px'}}><tm.icon size={11}/>{lead.temp}</span>
      </div>
      <div className="kc-row">
        <span className="kc-budget">{ABlk.inrStr(lead.budget)}</span>
        <span className="dot-sep"></span>
        <span style={{fontSize:11.5,color:'var(--ink-3)'}}>{lead.source}</span>
      </div>
      <div className="kc-foot">
        <ScoreLk v={lead.score}/>
        <span style={{fontSize:11,color:'var(--ink-4)',marginLeft:'auto',display:'flex',alignItems:'center',gap:4}}><Ilk.clock size={12}/>{lead.days}d ago</span>
        <button className="icon-btn" style={{width:28,height:28,border:'none',background:'transparent'}}><Ilk.phone size={15}/></button>
        <button className="icon-btn" style={{width:28,height:28,border:'none',background:'transparent',color:'#25A560'}}><Ilk.whatsapp size={15}/></button>
      </div>
    </div>
  );
}

function Kanban({ leads, setLeads }){
  const [drag,setDrag]=useStateLk(null);
  const [over,setOver]=useStateLk(null);
  const stages=Object.keys(STAGE_META);
  const onDragStart=(e,id)=>{ setDrag(id); e.dataTransfer.effectAllowed='move'; };
  const onDrop=(stage)=>{ if(drag!=null){ setLeads(ls=>ls.map(l=>l.id===drag?{...l,stage}:l)); } setDrag(null); setOver(null); };
  return (
    <div className="kanban">
      {stages.map(stage=>{
        const items=leads.filter(l=>l.stage===stage);
        const sum=items.reduce((a,l)=>a+l.budget,0);
        const m=STAGE_META[stage];
        return (
          <div key={stage} className="kcol">
            <div className="kcol-head">
              <span className="kc-dot" style={{background:m.color}}></span>
              <span className="kc-name">{stage}</span>
              <span className="kc-count">{items.length}</span>
              <span className="kc-sum">{ABlk.inrStr(sum)}</span>
            </div>
            <div className={`kcol-body ${over===stage?'drag-over':''}`}
              onDragOver={e=>{ e.preventDefault(); setOver(stage); }}
              onDragLeave={e=>{ if(e.currentTarget===e.target) setOver(null); }}
              onDrop={()=>onDrop(stage)}>
              {items.map(l=> <LeadCard key={l.id} lead={l} onDragStart={onDragStart} dragging={drag===l.id}/>)}
              {items.length===0 && <div style={{textAlign:'center',padding:'24px 8px',color:'var(--ink-4)',fontSize:12,fontWeight:600}}>Drop leads here</div>}
            </div>
          </div>
        );
      })}
    </div>
  );
}

window.LeadsParts = { LeadAnalytics, LeadQuality, Kanban, STAGE_META, TEMP_META };
