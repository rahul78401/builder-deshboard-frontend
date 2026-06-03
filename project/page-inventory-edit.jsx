/* AddressBox — Update Project multi-step wizard */
const { useState:useStateW, useEffect:useEffectW, useMemo:useMemoW, useRef:useRefW } = React;
const Iw = window.I;

const CITIES=['Ahmedabad','Gandhinagar','Surat','Vadodara','Rajkot'];
const PROP_TYPES=['Residential','Commercial','Mixed Use','Industrial','Land'];
const SUBTYPES=['Flat/Apartment','Villa','Bungalow','Shop','Office','Plot','Other'];
const STATES=['Gujarat','Maharashtra','Rajasthan','Madhya Pradesh'];
const FLOORS=Array.from({length:40},(_,i)=>String(i+1));
const CONSTR=['Pre Launch','Under Construction','Ready To Move'];
const UNITS=['Sq-ft','Sq-yd','Sq-m','Sq-km'];
const AREA_UNITS=['Sq-ft','Sq-yd','Sq-m'];
const DEVELOPERS=['Shilp Group','Aurum Developers','Marina Realty','Orchid Infra','Vatika Builders','Adani Realty','Godrej Properties'];
const AMENITIES=[
  {n:'Lift',ic:Iw.layers},{n:'CCTV',ic:Iw.eye},{n:'Gym',ic:Iw.trophy},{n:'Club House',ic:Iw.home},
  {n:'Garden',ic:Iw.spark},{n:'Swimming Pool',ic:Iw.gauge},{n:'Security',ic:Iw.shield},{n:"Children's Play Area",ic:Iw.star},
  {n:'Power Backup',ic:Iw.bolt},{n:'Parking',ic:Iw.building},{n:'Intercom',ic:Iw.phone},{n:'Fire Safety',ic:Iw.flag},
  {n:'Rainwater Harvesting',ic:Iw.globe},{n:'Jogging Track',ic:Iw.route},{n:'Indoor Games',ic:Iw.grid},{n:'Amphitheatre',ic:Iw.mega},
];
const MEDIA_CATS=['Main Photo','Exterior','Living Room','Bedrooms','Bathrooms','Kitchen','Balcony','Terrace','Pooja Room','Floor Plan','Master Plan','Others'];

const STEPS=[
  { n:'Basic Information', meta:'City, type & visibility' },
  { n:'Address Information', meta:'Location & description' },
  { n:'Project Details', meta:'Status & amenities' },
  { n:'Additional Info', meta:'RERA, area & brochure' },
  { n:'Photos & Videos', meta:'Project media' },
  { n:'Property Variants', meta:'Configurations & pricing' },
  { n:'Review & Submit', meta:'Confirm changes' },
];

/* ---- INR number to words ---- */
function numToWords(num){
  num=parseInt(num,10); if(!num||isNaN(num)) return '';
  const a=['','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve','Thirteen','Fourteen','Fifteen','Sixteen','Seventeen','Eighteen','Nineteen'];
  const b=['','','Twenty','Thirty','Forty','Fifty','Sixty','Seventy','Eighty','Ninety'];
  const two=(n)=> n<20?a[n]:b[Math.floor(n/10)]+(n%10?' '+a[n%10]:'');
  const three=(n)=>{ const h=Math.floor(n/100); const r=n%100; return (h?a[h]+' Hundred'+(r?' ':''):'')+(r?two(r):''); };
  let out='', parts=[];
  const crore=Math.floor(num/10000000); num%=10000000;
  const lakh=Math.floor(num/100000); num%=100000;
  const thousand=Math.floor(num/1000); num%=1000;
  const hundred=num;
  if(crore) parts.push(two(crore)+' Crore');
  if(lakh) parts.push(two(lakh)+' Lakh');
  if(thousand) parts.push(two(thousand)+' Thousand');
  if(hundred) parts.push(three(hundred));
  out=parts.join(' ').trim();
  return out?out+' Rupees':'';
}
function fmtINR(num){ num=parseInt(num,10); if(!num||isNaN(num)) return ''; return '₹'+num.toLocaleString('en-IN'); }

/* ---- field helpers ---- */
function Field({ label, req, children }){
  return <div className="fld"><label>{label}{req && <span className="req"> *</span>}</label>{children}</div>;
}
function TextF({ label, req, value, onChange, ph, type='text' }){
  return <Field label={label} req={req}><input type={type} value={value||''} placeholder={ph} onChange={e=>onChange(e.target.value)}/></Field>;
}
function SelectF({ label, req, value, onChange, options, ph='Select…' }){
  return <Field label={label} req={req}>
    <select value={value||''} onChange={e=>onChange(e.target.value)}>
      <option value="">{ph}</option>
      {options.map(o=><option key={o} value={o}>{o}</option>)}
    </select>
  </Field>;
}

/* ---- upload zone ---- */
function UploadZone({ title, sub, multiple, accept, onFiles }){
  const ref=useRefW(null);
  const [over,setOver]=useStateW(false);
  const handle=(files)=>{ const arr=[...files].map(f=>({ name:f.name, url:URL.createObjectURL(f) })); onFiles&&onFiles(arr); };
  return (
    <div className="upzone" style={over?{borderColor:'var(--brand)',background:'var(--brand-soft)'}:null}
      onClick={()=>ref.current&&ref.current.click()}
      onDragOver={e=>{e.preventDefault();setOver(true);}} onDragLeave={()=>setOver(false)}
      onDrop={e=>{e.preventDefault();setOver(false);handle(e.dataTransfer.files);}}>
      <div className="uz-ico"><Iw.download size={22}/></div>
      <h5>{title}</h5>
      <p>{sub}</p>
      <input ref={ref} type="file" hidden multiple={multiple} accept={accept} onChange={e=>handle(e.target.files)}/>
    </div>
  );
}

/* ================= STEPS ================= */
function StepBasic({ d, set }){
  const toggleSub=(s)=>set('subtypes', (d.subtypes||[]).includes(s)?d.subtypes.filter(x=>x!==s):[...(d.subtypes||[]),s]);
  return (
    <React.Fragment>
      <div className="fsec">
        <div className="fsec-title"><Iw.info size={14}/> Basic Details</div>
        <div className="fld-grid">
          <SelectF label="City" req value={d.city} onChange={v=>set('city',v)} options={CITIES}/>
          <SelectF label="Property Type" req value={d.ptype} onChange={v=>set('ptype',v)} options={PROP_TYPES}/>
        </div>
        <Field label="Property Sub Type" req>
          <div className="chipsel">
            {SUBTYPES.map(s=>{ const on=(d.subtypes||[]).includes(s); return (
              <button key={s} className={on?'on':''} onClick={()=>toggleSub(s)}>
                <span className="cs-check"><Iw.check size={11}/></span>{s}
              </button>
            );})}
          </div>
        </Field>
        <div className="fld-grid">
          <TextF label="Mobile Number" req value={d.mobile} onChange={v=>set('mobile',v)} ph="+91 "/>
          <div></div>
        </div>
      </div>
      <div className="fsec">
        <div className="fsec-title"><Iw.eye size={14}/> Visibility Settings</div>
        <div className="toggle-row" style={{marginBottom:10}}>
          <div style={{flex:1}}><div style={{fontSize:13,fontWeight:700,color:'var(--ink)'}}>Not Show Live</div><div style={{fontSize:12,color:'var(--ink-3)',marginTop:1}}>Keep this project off the live website.</div></div>
          <button className={`switch ${d.notLive?'on':''}`} onClick={()=>set('notLive',!d.notLive)}></button>
        </div>
        <div className="toggle-row">
          <div style={{flex:1}}><div style={{fontSize:13,fontWeight:700,color:'var(--ink)'}}>Hide Price</div><div style={{fontSize:12,color:'var(--ink-3)',marginTop:1}}>Enable this option to hide price information from the live website.</div></div>
          <button className={`switch ${d.hidePrice?'on':''}`} onClick={()=>set('hidePrice',!d.hidePrice)}></button>
        </div>
      </div>
    </React.Fragment>
  );
}

function StepAddress({ d, set }){
  return (
    <div className="fsec">
      <div className="fsec-title"><Iw.pin size={14}/> Address Details</div>
      <TextF label="Project Name" req value={d.name} onChange={v=>set('name',v)} ph="e.g. Shilp Skyline"/>
      <TextF label="Address Line" req value={d.address} onChange={v=>set('address',v)} ph="Building, street"/>
      <div className="fld-grid">
        <TextF label="Landmark" req value={d.landmark} onChange={v=>set('landmark',v)} ph="Near…"/>
        <TextF label="Locality" req value={d.locality} onChange={v=>set('locality',v)} ph="Area"/>
      </div>
      <div className="fld-grid-3">
        <TextF label="Pincode" req value={d.pincode} onChange={v=>set('pincode',v)} ph="380015"/>
        <SelectF label="State" req value={d.state} onChange={v=>set('state',v)} options={STATES}/>
        <div></div>
      </div>
      <div className="fld-grid">
        <TextF label="Latitude" value={d.lat} onChange={v=>set('lat',v)} ph="23.0225"/>
        <TextF label="Longitude" value={d.lng} onChange={v=>set('lng',v)} ph="72.5714"/>
      </div>
      <Field label="Project Description"><textarea value={d.desc||''} onChange={e=>set('desc',e.target.value)} placeholder="Describe the project, highlights, connectivity…"></textarea></Field>
    </div>
  );
}

function StepDetails({ d, set }){
  const [q,setQ]=useStateW('');
  const [showAll,setShowAll]=useStateW(false);
  const sel=d.amenities||[];
  const toggleA=(n)=>set('amenities', sel.includes(n)?sel.filter(x=>x!==n):[...sel,n]);
  const filtered=AMENITIES.filter(a=>a.n.toLowerCase().includes(q.toLowerCase()));
  const shown=showAll?filtered:filtered.slice(0,8);
  return (
    <React.Fragment>
      <div className="fsec">
        <div className="fsec-title"><Iw.building size={14}/> Project Information</div>
        <div className="fld-grid-3">
          <SelectF label="Total Floors" value={d.floors} onChange={v=>set('floors',v)} options={FLOORS}/>
          <Field label="Construction Status" req>
            <div className="segradio">{CONSTR.map(c=><button key={c} className={d.constr===c?'on':''} onClick={()=>set('constr',c)}>{c}</button>)}</div>
          </Field>
          <div></div>
        </div>
        <div className="fld-grid-3">
          <TextF label="Possession Date" req type="date" value={d.possession} onChange={v=>set('possession',v)}/>
          <TextF label="Age of Construction" value={d.age} onChange={v=>set('age',v)} ph="e.g. 2 years"/>
          <Field label="Is Project Partner?">
            <div className="segradio">{['Yes','No'].map(c=><button key={c} className={d.partner===c?'on':''} onClick={()=>set('partner',c)}>{c}</button>)}</div>
          </Field>
        </div>
      </div>
      <div className="fsec">
        <div className="fsec-title"><Iw.star size={14}/> Amenities</div>
        <div className="proj-search" style={{width:'100%',marginBottom:14}}>
          <Iw.search size={15}/><input placeholder="Search amenities…" value={q} onChange={e=>setQ(e.target.value)}/>
        </div>
        <div className="amen-grid">
          {shown.map(a=>{ const on=sel.includes(a.n); return (
            <div key={a.n} className={`amen ${on?'on':''}`} onClick={()=>toggleA(a.n)}>
              <span className="am-ico"><a.ic size={17}/></span>{a.n}
            </div>
          );})}
        </div>
        {filtered.length>8 && <button className="btn btn-sm" style={{marginTop:12}} onClick={()=>setShowAll(s=>!s)}>{showAll?'Show Less':`Show More (${filtered.length-8})`}</button>}
      </div>
    </React.Fragment>
  );
}

function StepAdditional({ d, set }){
  return (
    <React.Fragment>
      <div className="fsec">
        <div className="fsec-title"><Iw.shield size={14}/> Project Metadata</div>
        <div className="fld-grid">
          <TextF label="RERA Number" value={d.rera} onChange={v=>set('rera',v)} ph="PR/GJ/…"/>
          <TextF label="Developer Name" value={d.developer} onChange={v=>set('developer',v)} ph="Search developer…"/>
        </div>
        <div className="fld-grid-3">
          <TextF label="Total Units" type="number" value={d.units} onChange={v=>set('units',v)} ph="192"/>
          <TextF label="Total Blocks" type="number" value={d.blocks} onChange={v=>set('blocks',v)} ph="3"/>
          <TextF label="Launch Date" type="date" value={d.launch} onChange={v=>set('launch',v)}/>
        </div>
        <Field label="Property Transaction Type">
          <div className="segradio">{['New','Resale'].map(c=><button key={c} className={d.transaction===c?'on':''} onClick={()=>set('transaction',c)}>{c}</button>)}</div>
        </Field>
      </div>
      <div className="fsec">
        <div className="fsec-title"><Iw.layers size={14}/> Project Area</div>
        <div className="fld-grid">
          <TextF label="Project Area" type="number" value={d.area} onChange={v=>set('area',v)} ph="2.4"/>
          <SelectF label="Area Unit" value={d.areaUnit} onChange={v=>set('areaUnit',v)} options={UNITS}/>
        </div>
      </div>
      <div className="fsec">
        <div className="fsec-title"><Iw.doc size={14}/> Brochure</div>
        <UploadZone title="Upload Brochure" sub="Drag & drop a PDF here, or click to browse" accept=".pdf" onFiles={f=>set('brochure',f[0])}/>
        {d.brochure && <div className="row gap-8" style={{marginTop:10,fontSize:13,color:'var(--ink-2)',fontWeight:600}}><Iw.doc size={15}/> {d.brochure.name} <button className="btn btn-sm btn-ghost" onClick={()=>set('brochure',null)} style={{marginLeft:'auto'}}>Remove</button></div>}
      </div>
    </React.Fragment>
  );
}

function StepMedia({ d, set }){
  const [cat,setCat]=useStateW('Main Photo');
  const media=d.media||[];
  const add=(files)=>set('media',[...media, ...files.map(f=>({...f, cat}))]);
  const remove=(i)=>set('media', media.filter((_,j)=>j!==i));
  return (
    <React.Fragment>
      <div className="fsec">
        <div className="fsec-title"><Iw.eye size={14}/> Select Category</div>
        <div className="chipsel">
          {MEDIA_CATS.map(c=><button key={c} className={cat===c?'on':''} onClick={()=>setCat(c)}><span className="cs-check"><Iw.check size={11}/></span>{c}</button>)}
        </div>
      </div>
      <div className="fsec">
        <div className="fsec-title"><Iw.video size={14}/> Upload to “{cat}”</div>
        <UploadZone title="Drop photos or videos" sub="Multiple files supported · JPG, PNG, MP4" multiple accept="image/*,video/*" onFiles={add}/>
        {media.length>0 && (
          <div className="media-thumbs">
            {media.map((m,i)=>(
              <div key={i} className="media-thumb">
                <img src={m.url} alt={m.name}/>
                <span className="mt-cat">{m.cat}</span>
                <button className="mt-x" onClick={()=>remove(i)}><Iw.close size={13}/></button>
              </div>
            ))}
          </div>
        )}
      </div>
    </React.Fragment>
  );
}

function VariantForm({ v, set }){
  return (
    <React.Fragment>
      <div className="fsec">
        <div className="fsec-title"><Iw.home size={14}/> Unit Configuration</div>
        <div className="fld-grid-3">
          <SelectF label="Bedrooms" value={v.beds} onChange={x=>set('beds',x)} options={['1','2','3','4','5+']}/>
          <SelectF label="Bathrooms" value={v.baths} onChange={x=>set('baths',x)} options={['1','2','3','4']}/>
          <SelectF label="Balcony" value={v.balcony} onChange={x=>set('balcony',x)} options={['0','1','2','3']}/>
        </div>
        <div className="fld-grid">
          <SelectF label="Car Parking" value={v.parking} onChange={x=>set('parking',x)} options={['0','1','2','3']}/>
          <div></div>
        </div>
      </div>
      <div className="fsec">
        <div className="fsec-title"><Iw.layers size={14}/> Area Information</div>
        <div className="fld-grid">
          <TextF label="Super Area" type="number" value={v.superArea} onChange={x=>set('superArea',x)} ph="0"/>
          <SelectF label="Super Area Unit" value={v.superUnit} onChange={x=>set('superUnit',x)} options={AREA_UNITS}/>
        </div>
        <div className="fld-grid">
          <TextF label="Carpet Area" type="number" value={v.carpetArea} onChange={x=>set('carpetArea',x)} ph="0"/>
          <SelectF label="Carpet Area Unit" value={v.carpetUnit} onChange={x=>set('carpetUnit',x)} options={AREA_UNITS}/>
        </div>
      </div>
      <div className="fsec">
        <div className="fsec-title"><Iw.rupee size={14}/> Pricing</div>
        <Field label="Expected Price">
          <input type="number" value={v.price||''} onChange={e=>set('price',e.target.value)} placeholder="7656000"/>
          {v.price && <div style={{fontSize:13.5,fontWeight:700,color:'var(--ink)',marginTop:6}}>{fmtINR(v.price)}</div>}
          {v.price && <div className="price-words">{numToWords(v.price)}</div>}
        </Field>
      </div>
      <div className="fsec" style={{marginBottom:0}}>
        <div className="fsec-title"><Iw.doc size={14}/> Floor Plans</div>
        <UploadZone title="Upload Floor Plan" sub="Multiple plans · drag & drop or browse" multiple accept="image/*,.pdf" onFiles={f=>set('plans',[...(v.plans||[]),...f])}/>
        {(v.plans||[]).length>0 && (
          <div className="media-thumbs">
            {v.plans.map((m,i)=>(
              <div key={i} className="media-thumb">
                {/\.(png|jpg|jpeg|webp|gif)$/i.test(m.name)?<img src={m.url} alt={m.name}/>:<div style={{display:'flex',alignItems:'center',justifyContent:'center',height:'100%',color:'var(--ink-3)'}}><Iw.doc size={28}/></div>}
                <button className="mt-x" onClick={()=>set('plans',v.plans.filter((_,j)=>j!==i))}><Iw.close size={13}/></button>
              </div>
            ))}
          </div>
        )}
      </div>
    </React.Fragment>
  );
}

function StepVariants({ d, set }){
  const subs=(d.subtypes&&d.subtypes.length)?d.subtypes:['Flat/Apartment'];
  const [active,setActive]=useStateW(0);
  const variants=d.variants||{};
  const setV=(sub,key,val)=>set('variants',{...variants,[sub]:{...(variants[sub]||{}),[key]:val}});
  const cur=subs[Math.min(active,subs.length-1)];
  return (
    <React.Fragment>
      {!d.subtypes||!d.subtypes.length ? (
        <div className="info-banner" style={{marginBottom:18}}><div className="ib-ico"><Iw.info size={18}/></div><p>No sub-types selected in Step 1 — showing a default <b>Flat/Apartment</b> variant. Add more sub-types to configure additional variants.</p></div>
      ):null}
      <div className="var-tabs">
        {subs.map((s,i)=>(
          <button key={s} className={`var-tab ${active===i?'on':''}`} onClick={()=>setActive(i)}>
            <span className="vt-n">{i+1}</span>{s}
          </button>
        ))}
      </div>
      <div style={{fontSize:12.5,color:'var(--ink-3)',marginBottom:16}}>Configuring <b style={{color:'var(--ink)'}}>Variant {active+1} · {cur}</b></div>
      <VariantForm v={variants[cur]||{}} set={(k,val)=>setV(cur,k,val)}/>
    </React.Fragment>
  );
}

function StepReview({ d, goto }){
  const subs=(d.subtypes&&d.subtypes.length)?d.subtypes:[];
  const item=(lab,val)=><div className="rev-item"><div className="ri-lab">{lab}</div><div className="ri-val">{val||'—'}</div></div>;
  return (
    <React.Fragment>
      <div className="info-banner" style={{marginBottom:18}}><div className="ib-ico"><Iw.checkCirc size={18}/></div><p>Review your changes below. You can jump back to any step to edit before submitting.</p></div>
      <div className="rev-sec">
        <div className="rev-head"><Iw.info size={15}/><h5>Basic & Address</h5><button className="rev-edit" onClick={()=>goto(0)}>Edit</button></div>
        <div className="rev-body">
          {item('Project Name',d.name)}{item('City',d.city)}
          {item('Property Type',d.ptype)}{item('Sub Types',(d.subtypes||[]).join(', '))}
          {item('Locality',d.locality)}{item('Pincode',d.pincode)}
          {item('Mobile',d.mobile)}{item('State',d.state)}
        </div>
      </div>
      <div className="rev-sec">
        <div className="rev-head"><Iw.building size={15}/><h5>Project Details</h5><button className="rev-edit" onClick={()=>goto(2)}>Edit</button></div>
        <div className="rev-body">
          {item('Construction Status',d.constr)}{item('Possession',d.possession)}
          {item('Total Floors',d.floors)}{item('Total Units',d.units)}
          {item('RERA',d.rera)}{item('Developer',d.developer)}
          {item('Amenities',(d.amenities||[]).length?`${d.amenities.length} selected`:'—')}
          {item('Transaction',d.transaction)}
        </div>
      </div>
      <div className="rev-sec">
        <div className="rev-head"><Iw.home size={15}/><h5>Variants & Media</h5><button className="rev-edit" onClick={()=>goto(5)}>Edit</button></div>
        <div className="rev-body">
          {item('Variants',subs.length?subs.join(', '):'Flat/Apartment')}
          {item('Media Files',(d.media||[]).length+' uploaded')}
          {item('Brochure',d.brochure?d.brochure.name:'—')}
          {item('Visibility',d.notLive?'Hidden':'Live')}
        </div>
      </div>
    </React.Fragment>
  );
}

/* ================= WIZARD SHELL ================= */
function ProjectWizard({ project, onClose }){
  const dkey = project?('ab_proj_draft_'+project.id):null;
  const [step,setStep]=useStateW(0);
  const [d,setD]=useStateW(()=>{
    if(dkey){ try{ const s=JSON.parse(localStorage.getItem(dkey)); if(s) return s; }catch(e){} }
    return project?{ name:project.name, city:project.city, ptype:project.ptype, locality:project.area, subtypes:['Flat/Apartment'], constr:project.status==='Ready to Move'?'Ready To Move':project.status==='Upcoming'?'Pre Launch':'Under Construction' }:{};
  });
  const [saved,setSaved]=useStateW('Draft loaded');
  const set=(k,v)=>setD(prev=>({...prev,[k]:v}));

  // autosave
  useEffectW(()=>{
    if(!dkey) return;
    const t=setTimeout(()=>{ localStorage.setItem(dkey, JSON.stringify(d)); setSaved('Auto-saved'); }, 700);
    return ()=>clearTimeout(t);
  },[d,dkey]);

  if(!project) return null;
  const last=STEPS.length-1;
  const pct=Math.round(((step+1)/STEPS.length)*100);
  const next=()=>setStep(s=>Math.min(last,s+1));
  const prev=()=>setStep(s=>Math.max(0,s-1));

  const body=[
    <StepBasic d={d} set={set}/>,
    <StepAddress d={d} set={set}/>,
    <StepDetails d={d} set={set}/>,
    <StepAdditional d={d} set={set}/>,
    <StepMedia d={d} set={set}/>,
    <StepVariants d={d} set={set}/>,
    <StepReview d={d} goto={setStep}/>,
  ][step];

  return ReactDOM.createPortal(
    <div className="wiz-overlay" onClick={onClose}>
      <div className="wiz" onClick={e=>e.stopPropagation()}>
        <div className="wiz-side">
          <h3>Update Project</h3>
          <div className="ws-sub">{project.name}</div>
          <div className="wiz-steps">
            {STEPS.map((s,i)=>(
              <button key={i} className={`wiz-step ${step===i?'active':''} ${i<step?'done':''}`} onClick={()=>setStep(i)}>
                <span className="ws-num">{i<step?<Iw.check size={13}/>:i+1}</span>
                <span><span className="ws-lab">{s.n}</span><div className="ws-meta">{s.meta}</div></span>
              </button>
            ))}
          </div>
          <div className="ws-foot"><span className="sd"></span>{saved}</div>
        </div>
        <div className="wiz-main">
          <div className="wiz-head">
            <div className="wh-step">Step {step+1} of {STEPS.length}</div>
            <h2>{STEPS[step].n}</h2>
            <p>{STEPS[step].meta}</p>
          </div>
          <div className="wiz-progress"><span style={{width:pct+'%'}}></span></div>
          <div className="wiz-body">{body}</div>
          <div className="wiz-foot">
            <button className="btn" onClick={onClose}>Cancel</button>
            <button className="btn" onClick={()=>{ if(dkey){localStorage.setItem(dkey,JSON.stringify(d));setSaved('Draft saved');} }}><Iw.download size={15}/> Save Draft</button>
            <div style={{marginLeft:'auto'}} className="row gap-10">
              {step>0 && <button className="btn" onClick={prev}><Iw.chevRight size={15} style={{transform:'rotate(180deg)'}}/> Previous</button>}
              {step<last
                ? <button className="btn btn-primary" onClick={next}>Next <Iw.chevRight size={15}/></button>
                : <button className="btn btn-primary" onClick={()=>{ if(dkey) localStorage.removeItem(dkey); onClose(); }}><Iw.check size={16}/> Submit Changes</button>}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

window.ProjectWizard = ProjectWizard;
