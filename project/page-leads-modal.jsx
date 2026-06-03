/* AddressBox — Lead Interest Confirmation modal */
const Imod = window.I;

function ConfirmInterestModal({ lead, step, onConfirm, onClose, onGoFresh, onContinue }){
  if(!lead) return null;
  const matchColor = lead.matchScore>=78 ? 'var(--pos)' : lead.matchScore>=58 ? '#B97A06' : 'var(--ink-2)';
  const fields=[
    { lab:'Lead ID', val:lead.id },
    { lab:'Property Type', val:lead.propertyType },
    { lab:'Requirement', val:lead.requirement },
    { lab:'Budget Range', val:lead.budgetRange },
    { lab:'Preferred Locality', val:lead.locality },
    { lab:'Inquiry Date', val:lead.inquiryDate },
  ];
  const valueProps=[
    'Lead is added to My Inquiries',
    'Start follow-ups immediately',
    'Track lead status and activities',
    'Schedule site visits',
    'Manage lead through the sales pipeline',
  ];
  return ReactDOM.createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e=>e.stopPropagation()}>
        {step==='success' ? (
          <div className="success-wrap">
            <div className="success-ring"><Imod.check size={42}/></div>
            <h3>Interest Successfully Registered</h3>
            <p>This lead has been added to your <b>My Inquiries</b> tab and is now ready for follow-up.</p>
            <div className="row gap-12" style={{justifyContent:'center'}}>
              <button className="btn btn-primary" onClick={onGoFresh}><Imod.inbox size={16}/> Go to My Inquiries</button>
              <button className="btn" onClick={onContinue}>Continue Browsing Leads</button>
            </div>
          </div>
        ) : (
          <React.Fragment>
            <div className="modal-head">
              <div className="mh-ico"><Imod.users size={22}/></div>
              <div style={{flex:1}}>
                <h3>AddressBox Leads</h3>
                <p>Review the lead details before showing interest.</p>
              </div>
              <button className="modal-x" onClick={onClose}><Imod.close size={17}/></button>
            </div>
            <div className="modal-body">
              {/* premium indicators */}
              <div className="modal-metrics">
                <div className="mmetric"><div className="mm-lab">Lead Match Score</div><div className="mm-val" style={{color:matchColor}}>{lead.matchScore}%</div></div>
                <div className="mmetric"><div className="mm-lab">Response Probability</div><div className="mm-val">{lead.responseProb}</div></div>
                <div className="mmetric"><div className="mm-lab">Lead Quality</div><div className="mm-val">{lead.quality}</div></div>
              </div>

              {/* lead summary card */}
              <div className="ms-card">
                <div className="ms-top">
                  <div className="proj-thumb proj-thumb-icon" style={{width:38,height:38,flex:'0 0 38px'}}><Imod.user size={18}/></div>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontSize:14,fontWeight:700,color:'var(--ink)'}}>{lead.name}</div>
                    <div style={{fontSize:12,color:'var(--ink-3)'}}>{lead.city} · via {lead.source}</div>
                  </div>
                  <span className="badge b-pos"><Imod.star size={12}/> Recommended</span>
                </div>
                <div className="ms-grid">
                  {fields.map((f,i)=>(
                    <div key={i} className="ms-field">
                      <div className="msf-lab">{f.lab}</div>
                      <div className="msf-val">{f.val}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* info banner */}
              <div className="info-banner">
                <div className="ib-ico"><Imod.info size={19}/></div>
                <p>By proceeding, you are expressing interest in this lead. Once confirmed, the lead will be added to your <b>My Inquiries</b> tab where you can start managing follow-ups and communication.</p>
              </div>

              {/* value proposition */}
              <div className="valueprop">
                <h5>After showing interest</h5>
                {valueProps.map((v,i)=>(
                  <div key={i} className="vp-item">
                    <span className="vp-check"><Imod.check size={13}/></span>{v}
                  </div>
                ))}
              </div>

              {/* premium extras */}
              <div className="modal-extra">
                <div className="mx-tile">
                  <div className="mx-lab"><Imod.trendUp size={14}/> Similar leads recently converted</div>
                  <div className="mx-val">{lead.similarConverted} in {lead.locality} this quarter</div>
                </div>
                <div className="mx-tile">
                  <div className="mx-lab"><Imod.bolt size={14}/> Recommended next action</div>
                  <div className="mx-val">{lead.nextAction}</div>
                </div>
              </div>
            </div>
            <div className="modal-foot">
              <button className="btn" style={{marginLeft:'auto'}} onClick={onClose}>Cancel</button>
              <button className="btn btn-primary" onClick={onConfirm}><Imod.check size={16}/> Show Interest &amp; Add to My Inquiries</button>
            </div>
          </React.Fragment>
        )}
      </div>
    </div>,
    document.body
  );
}

window.LeadsModal = ConfirmInterestModal;
