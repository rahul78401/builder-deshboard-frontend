/* AddressBox — Inquiry detail drawer */
const Idrw = window.I;
const { Avatar:AvatarDrw } = window.UI;

function InquiryDrawer({ inq, statusMeta, onClose }){
  if(!inq) return null;
  const sm = statusMeta[inq.status];
  const timeline=[
    { t:'Inquiry received from '+inq.project, time:inq.inquiryDate, active:true },
    { t:'Auto-assigned to '+inq.owner.name, time:inq.inquiryDate },
    { t:'First contact attempted — call connected', time:inq.days>2?(inq.days-1)+' days ago':'Yesterday' },
    { t:'Brochure & price sheet shared on WhatsApp', time:inq.days>1?(inq.days-1)+' days ago':'Today' },
  ];
  const followups=[
    { t:'Follow-up call scheduled', time:inq.followLabel||'Upcoming', icon:Idrw.phone, done:false },
    { t:'Shared floor plans', time:(inq.days)+' days ago', icon:Idrw.doc, done:true },
  ];
  const comms=[
    { ch:'Call', icon:Idrw.phone, txt:'Outbound call · 4m 12s', time:(inq.days>1?inq.days-1:1)+'d ago', col:'var(--info)' },
    { ch:'WhatsApp', icon:Idrw.whatsapp, txt:'Brochure delivered & read', time:(inq.days>1?inq.days-1:1)+'d ago', col:'#25A560' },
    { ch:'Email', icon:Idrw.mail, txt:'Price sheet sent', time:inq.days+'d ago', col:'var(--brand)' },
  ];
  const fields=(arr)=>arr.map((f,i)=>(
    <div key={i} className="dfield"><div className="df-lab">{f[0]}</div><div className="df-val">{f[1]}</div></div>
  ));
  return ReactDOM.createPortal(
    <div className="drawer-overlay" onClick={onClose}>
      <div className="drawer" onClick={e=>e.stopPropagation()}>
        <div className="drawer-head">
          <div className="dh-av"><AvatarDrw name={inq.buyerName} color={inq.owner.color} size={44}/></div>
          <div style={{flex:1,minWidth:0}}>
            <h3>{inq.buyerName}</h3>
            <div className="dh-sub">{inq.inqId} · {inq.contact}</div>
            <div style={{marginTop:8}}><span className="status-pill" style={{background:sm.soft,color:sm.ink}}><span className="sp-dot" style={{background:sm.dot}}></span>{inq.status}</span></div>
          </div>
          <button className="modal-x" onClick={onClose}><Idrw.close size={17}/></button>
        </div>
        <div className="drawer-body">
          <div className="next-action">
            <div style={{width:34,height:34,borderRadius:9,background:'#fff',color:'var(--brand)',display:'flex',alignItems:'center',justifyContent:'center',flex:'0 0 34px'}}><Idrw.bolt size={18}/></div>
            <div>
              <div style={{fontSize:11,fontWeight:700,textTransform:'uppercase',letterSpacing:'.04em',color:'var(--brand-700)'}}>Next Recommended Action</div>
              <div style={{fontSize:13.5,fontWeight:700,color:'var(--ink)',marginTop:3}}>{inq.nextAction}</div>
            </div>
          </div>

          <div className="dsec">
            <div className="dsec-title"><Idrw.user size={14}/> Buyer Information</div>
            <div className="dfield-grid">
              {fields([['Buyer Name',inq.buyerName],['Contact',inq.contact],['Lead Source',inq.source],['Buyer City',inq.city]])}
            </div>
          </div>

          <div className="dsec">
            <div className="dsec-title"><Idrw.building size={14}/> Project Information</div>
            <div className="dfield-grid">
              {fields([['Project',inq.project],['Property Type',inq.propertyType],['Configuration',inq.config],['Locality',inq.locality]])}
            </div>
          </div>

          <div className="dsec">
            <div className="dsec-title"><Idrw.funnel size={14}/> Inquiry Requirements</div>
            <div className="dfield-grid">
              {fields([['Looking To',inq.listingType],['Bedrooms',inq.bedrooms+' BHK'],['Budget',inq.budgetStr],['Inquiry Date',inq.inquiryDate]])}
            </div>
          </div>

          <div className="dsec">
            <div className="dsec-title"><Idrw.clock size={14}/> Activity Timeline</div>
            <div className="tline">
              {timeline.map((e,i)=>(
                <div key={i} className={`tline-item ${e.active?'':'muted'}`}>
                  <div className="tl-txt">{e.t}</div>
                  <div className="tl-time">{e.time}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="dsec">
            <div className="dsec-title"><Idrw.cal size={14}/> Follow-up History</div>
            {followups.map((f,i)=>(
              <div key={i} className="row gap-10" style={{padding:'8px 0', borderBottom:i<followups.length-1?'1px solid var(--line-2)':'none'}}>
                <div style={{width:30,height:30,borderRadius:8,background:f.done?'var(--pos-soft)':'var(--brand-soft)',color:f.done?'var(--pos)':'var(--brand)',display:'flex',alignItems:'center',justifyContent:'center',flex:'0 0 30px'}}>{f.done?<Idrw.check size={15}/>:<f.icon size={15}/>}</div>
                <div style={{flex:1}}><div style={{fontSize:13,fontWeight:700,color:'var(--ink)'}}>{f.t}</div><div style={{fontSize:11.5,color:'var(--ink-3)'}}>{f.time}</div></div>
                {!f.done && <span className="badge b-warn">Pending</span>}
              </div>
            ))}
          </div>

          <div className="dsec">
            <div className="dsec-title"><Idrw.doc size={14}/> Internal Notes</div>
            <div className="note-card"><p>Buyer is comparing 2 projects, keen on higher floors with a city view. Sounded ready to book within 2 weeks if pricing is firm.</p><div className="nc-meta">{inq.owner.name} · {inq.days}d ago</div></div>
            <div className="note-card"><p>Requested a weekend site visit. Bringing spouse for the second viewing.</p><div className="nc-meta">{inq.owner.name} · {Math.max(1,inq.days-1)}d ago</div></div>
            <button className="btn btn-sm" style={{marginTop:4}}><Idrw.plus size={14}/> Add note</button>
          </div>

          <div className="dsec" style={{marginBottom:0}}>
            <div className="dsec-title"><Idrw.inbox size={14}/> Communication Log</div>
            {comms.map((c,i)=>(
              <div key={i} className="row gap-10" style={{padding:'9px 0', borderBottom:i<comms.length-1?'1px solid var(--line-2)':'none'}}>
                <div style={{width:30,height:30,borderRadius:8,background:'var(--bg-2)',color:c.col,display:'flex',alignItems:'center',justifyContent:'center',flex:'0 0 30px'}}><c.icon size={15}/></div>
                <div style={{flex:1}}><div style={{fontSize:13,fontWeight:700,color:'var(--ink)'}}>{c.ch}</div><div style={{fontSize:11.5,color:'var(--ink-3)'}}>{c.txt}</div></div>
                <span style={{fontSize:11,color:'var(--ink-4)',fontWeight:600}}>{c.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

window.InquiryDrawer = InquiryDrawer;
