/* AddressBox — Marketing & Analytics pages */
const { useState:useStateM1 } = React;
const Im1 = window.I;
const ABm1 = window.AB;
const { Card:CardM1, Kpi:KpiM1, Seg:SegM1, Bar:BarM1, Delta:DeltaM1 } = window.UI;
const { AreaChart:AreaChartM1, Bars:BarsM1, Donut:DonutM1, BarList:BarListM1 } = window.Charts;

/* ===================== ANALYTICS ===================== */
function PageAnalytics({ p }){
  const [mode,setMode]=useStateM1('Revenue');
  const series = mode==='Revenue'?p.revSeries:mode==='Leads'?p.leadSeries:p.visitSeries;
  const color = mode==='Revenue'?'#F26722':mode==='Leads'?'#3B7DD8':'#E8A013';
  const fmt = mode==='Revenue'? v=>(v/1e7).toFixed(1)+'Cr' : v=>Math.round(v);
  const cities=[...new Set(ABm1.projects.map(x=>x.city))];
  const marketTrends=[
    { name:'Price appreciation', value:'+8.4%', sub:'YoY · your micro-markets', color:'#119C6A', up:true },
    { name:'Avg days-to-book', value:'34 days', sub:'-6 days vs last quarter', color:'#3B7DD8', up:true },
    { name:'Enquiry-to-visit', value:'24.3%', sub:'+2.1pt vs market avg', color:'#7C5CE0', up:true },
    { name:'Cost per booking', value:ABm1.inrStr(Math.round(p.channels.reduce((a,c)=>a+c.spend,0)/p.kpis.bookings)), sub:'blended across channels', color:'#F26722', up:false },
  ];
  return (
    <div className="fade-in">
      <div className="page-head">
        <div>
          <div className="crumb"><Im1.chart size={14}/> Overview <Im1.chevRight size={12}/> <b>Analytics</b></div>
          <h1 className="page-title">Analytics</h1>
          <p className="page-sub">{p.portfolio?'Portfolio-wide':p.name} business intelligence · last 12 months</p>
        </div>
        <div className="ph-actions">
          <SegM1 options={['Revenue','Leads','Visits']} value={mode} onChange={setMode}/>
          <button className="btn"><Im1.download size={16}/> Export</button>
        </div>
      </div>

      <div className="grid" style={{gridTemplateColumns:'repeat(4,1fr)', marginBottom:18}}>
        {marketTrends.map((m,i)=>(
          <div key={i} className="card" style={{padding:'18px 20px'}}>
            <div style={{fontSize:12,fontWeight:700,color:'var(--ink-2)',marginBottom:10}}>{m.name}</div>
            <div className="disp" style={{fontSize:26,fontWeight:700,color:'var(--ink)',lineHeight:1}}>{m.value}</div>
            <div className="row gap-6" style={{marginTop:8}}>
              <span className="badge" style={{background:m.up?'var(--pos-soft)':'var(--bg-2)',color:m.up?'var(--pos)':'var(--ink-3)'}}><span style={{width:6,height:6,borderRadius:'50%',background:m.color}}></span>Trend</span>
              <span className="vs">{m.sub}</span>
            </div>
          </div>
        ))}
      </div>

      <CardM1 pad={false} className="section-gap">
        <div className="card-head">
          <div><h3 className="ch-title">{mode} Trend</h3><p className="ch-sub">Monthly performance with previous-period comparison</p></div>
          <div className="ch-actions"><span className="badge b-pos"><Im1.trendUp size={13}/> Healthy growth</span></div>
        </div>
        <div style={{padding:'18px'}}>
          <AreaChartM1 data={series} labels={ABm1.months} color={color} height={300} fmt={fmt} valLabel={mode==='Revenue'?'₹':''} compare={series.map((v,i)=>i===0?v*0.92:series[i-1]*0.97)}/>
        </div>
      </CardM1>

      <div className="grid" style={{gridTemplateColumns:'1fr 1fr 1fr'}}>
        <CardM1 title="Channel Mix" sub="Leads by source" icon={Im1.mega}>
          <BarListM1 items={p.channels.slice(0,5).map(c=>({name:c.name,value:c.leads,color:c.color,sub:c.conv+'%'}))} fmt={v=>ABm1.num(v)}/>
        </CardM1>
        <CardM1 title="Conversion by Stage" sub="Drop-off across the funnel" icon={Im1.funnel}>
          <div style={{display:'flex',flexDirection:'column',gap:13,marginTop:4}}>
            {p.funnel.map((f,i)=>{
              const conv=i>0?Math.round(f.n/p.funnel[i-1].n*100):100;
              return (
                <div key={i}>
                  <div className="row between" style={{marginBottom:5}}>
                    <span style={{fontSize:12.5,fontWeight:600,color:'var(--ink-2)'}}>{f.stage}</span>
                    <span className="disp" style={{fontSize:12.5,fontWeight:700,color:'var(--ink)'}}>{ABm1.num(f.n)} <span style={{color:'var(--ink-4)',fontSize:11}}>· {conv}%</span></span>
                  </div>
                  <BarM1 pct={f.n/p.funnel[0].n*100} color={f.color}/>
                </div>
              );
            })}
          </div>
        </CardM1>
        <CardM1 title="Market Position" sub={`Across ${cities.length} active cities`} icon={Im1.pin}>
          <div style={{display:'flex',flexDirection:'column',gap:2}}>
            {ABm1.projects.slice(0,5).map((pp,i)=>(
              <div key={i} className="mrow">
                <span style={{width:8,height:8,borderRadius:'50%',background:pp.color}}></span>
                <div style={{flex:1}}>
                  <div style={{fontSize:12.5,fontWeight:700,color:'var(--ink)'}}>{pp.city}</div>
                  <div style={{fontSize:11,color:'var(--ink-3)'}}>{pp.name}</div>
                </div>
                <span className="disp" style={{fontSize:13,fontWeight:700,color:'var(--ink)'}}>{pp.kpis.conversion}%</span>
              </div>
            ))}
          </div>
        </CardM1>
      </div>
    </div>
  );
}

/* ===================== MARKETING ===================== */
function PageMarketing({ p }){
  const totalSpend=p.channels.reduce((a,c)=>a+c.spend,0);
  const paidLeads=p.channels.filter(c=>c.spend>0).reduce((a,c)=>a+c.leads,0);
  const cpl=Math.round(totalSpend/paidLeads);
  const roas=((p.kpis.revenue/totalSpend)).toFixed(1);
  const kpis=[
    { icon:Im1.rupee, iconBg:'var(--brand-soft)', iconColor:'var(--brand)', label:'Marketing Spend', value:ABm1.inrStr(totalSpend), delta:6.2, series:p.leadSeries.map(v=>v*1000), sparkColor:'#F26722' },
    { icon:Im1.users, iconBg:'var(--info-soft)', iconColor:'var(--info)', label:'Paid Leads', value:ABm1.num(paidLeads), delta:14.0, series:p.leadSeries, sparkColor:'#3B7DD8' },
    { icon:Im1.target, iconBg:'var(--purple-soft)', iconColor:'var(--purple)', label:'Cost / Lead', value:ABm1.inrStr(cpl), delta:-8.1, deltaSuffix:'%', series:p.leadSeries.map(v=>2000-v), sparkColor:'#7C5CE0' },
    { icon:Im1.trendUp, iconBg:'var(--pos-soft)', iconColor:'var(--pos)', label:'Return on Ad Spend', value:roas+'×', delta:11.4, series:p.revSeries, sparkColor:'#119C6A' },
  ];
  const campaigns=[
    { name:'Festive Launch — Search', ch:'Google Ads', status:'Active', spend:totalSpend*0.34, leads:Math.round(paidLeads*0.31), conv:11.2, color:'#11A8A0' },
    { name:'Lifestyle Carousel', ch:'Meta Ads', status:'Active', spend:totalSpend*0.28, leads:Math.round(paidLeads*0.34), conv:7.4, color:'#3B7DD8' },
    { name:'Portal Premium Listing', ch:'99acres', status:'Active', spend:totalSpend*0.18, leads:Math.round(paidLeads*0.20), conv:6.8, color:'#F26722' },
    { name:'Retargeting — Site Visitors', ch:'Meta Ads', status:'Active', spend:totalSpend*0.12, leads:Math.round(paidLeads*0.09), conv:13.6, color:'#3B7DD8' },
    { name:'NRI Outreach', ch:'Google Ads', status:'Paused', spend:totalSpend*0.08, leads:Math.round(paidLeads*0.06), conv:9.1, color:'#7C5CE0' },
  ];
  return (
    <div className="fade-in">
      <div className="page-head">
        <div>
          <div className="crumb"><Im1.mega size={14}/> Sales <Im1.chevRight size={12}/> <b>Marketing</b></div>
          <h1 className="page-title">Marketing</h1>
          <p className="page-sub">{p.portfolio?'All projects':p.name} · campaign performance & channel ROI</p>
        </div>
        <div className="ph-actions">
          <button className="btn"><Im1.sliders size={16}/> Budgets</button>
          <button className="btn btn-primary"><Im1.plus size={16}/> New campaign</button>
        </div>
      </div>

      <div className="grid" style={{gridTemplateColumns:'repeat(4,1fr)', marginBottom:18}}>
        {kpis.map((k,i)=><KpiM1 key={i} {...k}/>)}
      </div>

      <div className="grid" style={{gridTemplateColumns:'2.3fr 1fr', alignItems:'stretch'}}>
        <CardM1 title="Campaign Performance" sub="Active & paused campaigns this period" icon={Im1.mega} pad={false}
          actions={<button className="btn btn-sm btn-ghost">Manage <Im1.chevRight size={14}/></button>}>
          <table className="tbl">
            <thead><tr><th>Campaign</th><th>Channel</th><th className="num">Spend</th><th className="num">Leads</th><th className="num">Conv.</th><th>Status</th></tr></thead>
            <tbody>
              {campaigns.map((c,i)=>(
                <tr key={i}>
                  <td className="t-strong">{c.name}</td>
                  <td><div className="row gap-8"><span style={{width:8,height:8,borderRadius:3,background:c.color}}></span><span className="t-muted">{c.ch}</span></div></td>
                  <td className="num t-strong disp">{ABm1.inrStr(Math.round(c.spend))}</td>
                  <td className="num tnum">{c.leads}</td>
                  <td className="num"><span className="badge" style={{background:c.conv>=11?'var(--pos-soft)':c.conv>=8?'var(--warn-soft)':'var(--bg-2)',color:c.conv>=11?'var(--pos)':c.conv>=8?'#B97A06':'var(--ink-3)'}}>{c.conv}%</span></td>
                  <td><span className={`badge ${c.status==='Active'?'b-pos':'b-neutral'}`}><span className="dotb" style={{background:c.status==='Active'?'var(--pos)':'var(--ink-4)'}}></span>{c.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardM1>
        <CardM1 title="Spend Allocation" sub="Budget by channel" icon={Im1.pieIco}>
          <div style={{display:'flex',justifyContent:'center',marginBottom:8}}>
            <DonutM1 segments={p.channels.filter(c=>c.spend>0).map(c=>({name:c.name,value:c.spend,color:c.color}))} size={166} thickness={24}
              center={<React.Fragment><div className="disp" style={{fontSize:18,fontWeight:700,color:'#1A2A36'}}>{ABm1.inrStr(totalSpend)}</div><div style={{fontSize:10,color:'#9AA6B1',fontWeight:700,textTransform:'uppercase'}}>Total spend</div></React.Fragment>}/>
          </div>
          <div style={{marginTop:8}}>
            {p.channels.filter(c=>c.spend>0).map((c,i)=>(
              <div key={i} className="mrow" style={{padding:'8px 0'}}>
                <span style={{width:9,height:9,borderRadius:3,background:c.color}}></span>
                <span style={{fontSize:12.5,fontWeight:600,color:'var(--ink-2)'}}>{c.name}</span>
                <span className="disp" style={{marginLeft:'auto',fontSize:12.5,fontWeight:700,color:'var(--ink)'}}>{ABm1.inrStr(c.spend)}</span>
              </div>
            ))}
          </div>
        </CardM1>
      </div>
    </div>
  );
}

window.PageAnalytics = PageAnalytics;
window.PageMarketing = PageMarketing;
