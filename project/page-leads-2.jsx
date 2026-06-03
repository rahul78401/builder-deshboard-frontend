/* AddressBox — Leads marketplace (clean list matching reference) */
const { useState:useStateL2, useMemo:useMemoL2 } = React;
const Il2 = window.I;
const ABl2 = window.AB;
const { Menu:MenuL2 } = window.UI;
const LeadsModalC = window.LeadsModal;

const LOC_POOL = {
  Ahmedabad:['Bapunagar','Naranpura','Ghodasar','Gota','Gurukul','Memnagar','Navrangpura','Prahladnagar','Satellite','Vastrapur','Bodakdev','Ghatlodia','Bopal','SG Highway','Maninagar','Vastral','Nikol','Naroda','Chandkheda','Ambawadi','Vaishno Devi Circle','Shela','Thaltej','Science City'],
  Gandhinagar:['Koba','Kudasan','Raysan','Sargasan','Adalaj','Sector 21','Infocity','Randesan','Pethapur','Kalol'],
};

function inrUnit(v){
  if(v>=1e7) return (v/1e7).toFixed(2).replace(/\.?0+$/,'')+' Cr';
  return Math.round(v/1e5)+' Lac';
}
function propType(cfg){
  if(/villa/i.test(cfg)) return 'Villa';
  if(/plot/i.test(cfg)) return 'Residential Plot';
  if(/penthouse/i.test(cfg)) return 'Penthouse';
  return 'Flat';
}

function enrich(l){
  const pool = LOC_POOL[l.city] || ['City Centre'];
  const start = l.id % pool.length;
  const n = 1 + (l.id % 6);
  const locs = []; for(let k=0;k<n;k++) locs.push(pool[(start+k)%pool.length]);
  const range = (l.id % 4 === 0);
  let budget;
  if(range){ const lo=Math.floor(l.budget/5e5)*5e5; budget = inrUnit(lo)+' – '+inrUnit(lo+5e5); }
  else { const cap=Math.ceil(l.budget/5e5)*5e5; budget = '≤ '+inrUnit(cap); }
  const digits=(l.phone.match(/\d/g)||[]).join('').slice(-10);
  const d=new Date(2026,5,1); d.setDate(d.getDate()-l.days);
  const dd=String(d.getDate()).padStart(2,'0'), mm=String(d.getMonth()+1).padStart(2,'0');
  const bed=(l.config.match(/(\d)/)||[])[1] || (/villa|penthouse/i.test(l.config)?'4':'');
  return {
    rawId:l.id,
    id:'LD-'+l.id,
    leadNo: 30000 + (l.id*263 % 9000),
    type: (l.id % 6 === 0) ? 'Rent' : 'Buy',
    propertyType: propType(l.config),
    config:l.config,
    bedrooms: bed,
    locality: locs.join(', '),
    city: l.city,
    budget,
    budgetVal:l.budget,
    contactName: l.name,
    contactNo: digits.slice(0,2)+'XXXXXXXX',
    contactRaw: digits,
    source: l.source,
    inquiryDate: dd+'-'+mm+'-'+d.getFullYear(),
    name:l.name,
    requirement:(l.id % 6 === 0) ? 'Rent' : 'Buy',
    budgetRange:budget,
    matchScore:l.score,
    responseProb: l.score>=78?'High · 86%':l.score>=58?'Medium · 64%':'Standard',
    quality: l.score>=78?'Premium':l.score>=58?'Strong':'Standard',
    similarConverted: 6 + (l.id % 9),
    nextAction: l.temp==='Hot'?'Call within 2 hours':l.temp==='Warm'?'Share project brochure':'Schedule a follow-up call',
  };
}

const ALL_LEADS = ABl2.leadsAll.map(enrich);

/* filter dropdown that shows a placeholder when unset */
function FSel({ placeholder, value, options, onChange }){
  return (
    <div className="fsel">
      <MenuL2 label={placeholder} value={value||null} options={options} onChange={v=>onChange(v.startsWith('All')?'':v)}/>
    </div>
  );
}

function Leads({ p, onNav }){
  const [leads,setLeads]=useStateL2(ALL_LEADS);
  const [q,setQ]=useStateL2('');
  const [listing,setListing]=useStateL2('');
  const [ptype,setPtype]=useStateL2('');
  const [loc,setLoc]=useStateL2('');
  const [budget,setBudget]=useStateL2('');
  const [bed,setBed]=useStateL2('');
  const [date,setDate]=useStateL2('');
  const [modalLead,setModalLead]=useStateL2(null);
  const [step,setStep]=useStateL2('confirm');

  const bucket=(v)=> v<5e6?'≤ 50 Lac' : v<1e7?'50 Lac – 1 Cr' : '≥ 1 Cr';
  const rows=useMemoL2(()=>leads.filter(l=>
    (listing===''||l.type===listing) &&
    (ptype===''||l.propertyType===ptype) &&
    (budget===''||bucket(l.budgetVal)===budget) &&
    (bed===''||String(l.bedrooms)===bed[0]) &&
    (loc===''||l.locality.toLowerCase().includes(loc.toLowerCase())) &&
    (date===''||l.inquiryDate.includes(date)) &&
    (q===''||l.contactName.toLowerCase().includes(q.toLowerCase())||l.contactRaw.includes(q.replace(/\D/g,''))&&q.replace(/\D/g,'')!=='')
  ),[leads,q,listing,ptype,budget,bed,loc,date]);

  const clearAll=()=>{ setQ('');setListing('');setPtype('');setLoc('');setBudget('');setBed('');setDate(''); };
  const open=(l)=>{ setModalLead(l); setStep('confirm'); };
  const confirm=()=>{ setLeads(ls=>ls.filter(x=>x.rawId!==modalLead.rawId)); setStep('success'); };

  return (
    <div className="fade-in">
      <div className="page-head" style={{marginBottom:16}}>
        <div>
          <div className="crumb"><Il2.users size={14}/> Sales <Il2.chevRight size={12}/> <b>AddressBox Leads</b></div>
          <h1 className="leads-title">AddressBox Leads ({ABl2.num(rows.length)})</h1>
        </div>
      </div>

      {/* Filters */}
      <div className="filters-card">
        <div className="filters-head">
          <h4>Filters</h4>
          <button className="filters-clear" onClick={clearAll}>Clear</button>
        </div>
        <div className="filters-row">
          <div className="fctl search-ctl">
            <Il2.search size={16}/>
            <input placeholder="Contact No., Inquiry By" value={q} onChange={e=>setQ(e.target.value)}/>
          </div>
          <FSel placeholder="Listing Type" value={listing} options={['All Listing','Buy','Rent']} onChange={setListing}/>
          <FSel placeholder="Property Type" value={ptype} options={['All Property','Flat','Villa','Residential Plot','Penthouse']} onChange={setPtype}/>
          <div className="fctl text-ctl">
            <input placeholder="Locality" value={loc} onChange={e=>setLoc(e.target.value)}/>
          </div>
          <FSel placeholder="Budget" value={budget} options={['All Budgets','≤ 50 Lac','50 Lac – 1 Cr','≥ 1 Cr']} onChange={setBudget}/>
          <FSel placeholder="Area" value="" options={['All Areas']} onChange={()=>{}}/>
          <FSel placeholder="Bedrooms" value={bed} options={['All BHK','1 BHK','2 BHK','3 BHK','4 BHK']} onChange={setBed}/>
          <div className="fctl text-ctl">
            <input placeholder="Inquiry Date" value={date} onChange={e=>setDate(e.target.value)}/>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="card" style={{padding:0, overflow:'hidden'}}>
        <div style={{overflowX:'auto'}}>
          <table className="tbl tbl-leads">
            <thead><tr>
              <th>#</th><th>Status</th><th>Lead ID</th><th>Type</th><th>Property Type</th>
              <th>Locality</th><th>Budget</th><th>Area</th><th>Contact Name</th><th>Contact No.</th><th>Inquiry Date</th>
            </tr></thead>
            <tbody>
              {rows.map((l,idx)=>(
                <tr key={l.rawId}>
                  <td className="rownum">{idx+1}</td>
                  <td><button className="btn-interest" onClick={()=>open(l)}>Show Interest</button></td>
                  <td className="t-strong tnum">{l.leadNo}</td>
                  <td>{l.type}</td>
                  <td>{l.propertyType}</td>
                  <td className="loc-cell"><div className="loc-names">{l.locality}</div><div className="loc-city">{l.city}</div></td>
                  <td className="t-strong">{l.budget}</td>
                  <td className="t-muted">–</td>
                  <td className="t-strong">{l.contactName}</td>
                  <td className="t-muted tnum">{l.contactNo}</td>
                  <td className="t-muted">{l.inquiryDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {rows.length===0 && (
            <div className="empty"><div className="e-ico"><Il2.search size={26}/></div><h4>No leads match your filters</h4><p>Try clearing the filters or adjusting your search to see more leads.</p></div>
          )}
        </div>
        {rows.length>0 && (
          <div className="row between" style={{padding:'12px 18px', borderTop:'1px solid var(--line-2)'}}>
            <span style={{fontSize:12.5,color:'var(--ink-3)',fontWeight:600}}>Showing {ABl2.num(rows.length)} leads</span>
            <span style={{fontSize:12,color:'var(--ink-4)'}}>Click <b style={{color:'var(--brand)'}}>Show Interest</b> to claim a lead</span>
          </div>
        )}
      </div>

      <LeadsModalC
        lead={modalLead}
        step={step}
        onConfirm={confirm}
        onClose={()=>setModalLead(null)}
        onGoFresh={()=>{ setModalLead(null); onNav && onNav('inquiries'); }}
        onContinue={()=>setModalLead(null)}
      />
    </div>
  );
}

window.PageLeads = Leads;
