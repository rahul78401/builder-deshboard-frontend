/* AddressBox — Team Management: permissions, presets, drawers & modals */
const { useState:useStateTM, useMemo:useMemoTM } = React;
const Itm = window.I;

/* ---------- permission catalog ---------- */
const PERM_GROUPS = [
  { group:'Dashboard', icon:Itm.grid, items:[
    { k:'dashboard.view', name:'View Dashboard', desc:'Access the main dashboard overview' },
  ]},
  { group:'Analytics', icon:Itm.chart, items:[
    { k:'analytics.view', name:'View Analytics', desc:'See performance charts and trends' },
    { k:'analytics.export', name:'Export Analytics', desc:'Download analytics as reports' },
  ]},
  { group:'Sales', icon:Itm.trendUp, items:[
    { k:'sales.view', name:'View Sales', desc:'View bookings and sales data' },
    { k:'sales.manage', name:'Manage Sales', desc:'Create and update sales records' },
    { k:'sales.export', name:'Export Sales Data', desc:'Download sales reports' },
  ]},
  { group:'My Inquiries', icon:Itm.inbox, items:[
    { k:'inquiries.view', name:'View Inquiries', desc:'Access incoming buyer inquiries' },
    { k:'inquiries.assign', name:'Assign Inquiries', desc:'Route inquiries to team members' },
    { k:'inquiries.status', name:'Update Inquiry Status', desc:'Move inquiries through the pipeline' },
  ]},
  { group:'AddressBox Leads', icon:Itm.users, items:[
    { k:'leads.view', name:'View Leads', desc:'Browse the leads marketplace' },
    { k:'leads.interest', name:'Show Interest in Leads', desc:'Claim and express interest in leads' },
    { k:'leads.purchased', name:'Access Purchased Leads', desc:'Open leads you have acquired' },
    { k:'leads.export', name:'Export Leads', desc:'Download lead data' },
  ]},
  { group:'Projects', icon:Itm.building, items:[
    { k:'projects.view', name:'View Projects', desc:'See all projects' },
    { k:'projects.create', name:'Create Projects', desc:'Add new projects' },
    { k:'projects.edit', name:'Edit Projects', desc:'Update project details' },
    { k:'projects.delete', name:'Delete Projects', desc:'Archive or remove projects' },
    { k:'projects.inventory', name:'Manage Inventory', desc:'Update units and availability' },
    { k:'projects.media', name:'Upload Media', desc:'Add images and documents' },
  ]},
  { group:'Marketing', icon:Itm.mega, items:[
    { k:'marketing.view', name:'View Marketing', desc:'Access marketing overview' },
    { k:'marketing.campaigns', name:'Create Campaigns', desc:'Launch new ad campaigns' },
    { k:'marketing.promotions', name:'Manage Promotions', desc:'Configure offers and promotions' },
    { k:'marketing.reports', name:'Access Marketing Reports', desc:'View channel and ROI reports' },
  ]},
];
const ALL_KEYS = PERM_GROUPS.flatMap(g=>g.items.map(i=>i.k));
const VIEW_KEYS = ALL_KEYS.filter(k=>k.endsWith('.view'));
const pick = (...prefixes)=> ALL_KEYS.filter(k=>prefixes.some(p=> p.endsWith('.')? k.startsWith(p) : k===p));

const PRESETS = [
  { id:'Super Admin', sub:'Full access to everything', keys:ALL_KEYS },
  { id:'Project Manager', sub:'Projects, inventory & media', keys:pick('dashboard.','analytics.view','projects.','sales.view','inquiries.view') },
  { id:'Sales Manager', sub:'Sales, inquiries & leads', keys:pick('dashboard.','analytics.view','sales.','inquiries.','leads.') },
  { id:'Sales Executive', sub:'Day-to-day selling', keys:pick('dashboard.','sales.view','inquiries.view','inquiries.status','leads.view','leads.interest') },
  { id:'Marketing Manager', sub:'Campaigns & reports', keys:pick('dashboard.','analytics.view','analytics.export','marketing.') },
  { id:'Marketing Executive', sub:'Run campaigns', keys:pick('dashboard.','marketing.view','marketing.campaigns') },
  { id:'Inquiry Manager', sub:'Own the inquiry pipeline', keys:pick('dashboard.','inquiries.','leads.view') },
  { id:'Read Only User', sub:'View access only', keys:VIEW_KEYS },
];
const presetByRole = (role)=> PRESETS.find(p=>p.id===role) || PRESETS[3];

/* ---------- Permissions Drawer ---------- */
function PermissionsDrawer({ member, onClose }){
  const [keys,setKeys]=useStateTM(()=>new Set(member?member.perms:[]));
  const [activePreset,setActivePreset]=useStateTM(member?member.role:'');
  if(!member) return null;
  const toggle=(k)=>setKeys(s=>{ const n=new Set(s); n.has(k)?n.delete(k):n.add(k); return n; });
  const applyPreset=(p)=>{ setKeys(new Set(p.keys)); setActivePreset(p.id); };
  const total=ALL_KEYS.length, on=keys.size;

  return ReactDOM.createPortal(
    <div className="drawer-overlay" onClick={onClose}>
      <div className="drawer" style={{width:540}} onClick={e=>e.stopPropagation()}>
        <div className="drawer-head">
          <div className="tm-av"><span>{member.initials}</span></div>
          <div style={{flex:1,minWidth:0}}>
            <h3>Manage Permissions</h3>
            <div className="dh-sub">{member.name} · {member.role}</div>
          </div>
          <button className="modal-x" onClick={onClose}><Itm.close size={17}/></button>
        </div>
        <div className="drawer-body">
          <div className="dsec">
            <div className="dsec-title"><Itm.shield size={14}/> Apply a role preset</div>
            <div className="preset-grid">
              {PRESETS.map(p=>(
                <button key={p.id} className={`preset-card ${activePreset===p.id?'on':''}`} onClick={()=>applyPreset(p)}>
                  <div className="pc-name">{p.id}</div>
                  <div className="pc-sub">{p.sub}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="row between" style={{margin:'4px 2px 12px'}}>
            <span style={{fontSize:12.5,fontWeight:700,color:'var(--ink-2)'}}>Permissions</span>
            <span style={{fontSize:12,fontWeight:700,color:'var(--ink-3)'}}>{on} of {total} enabled</span>
          </div>

          {PERM_GROUPS.map(g=>(
            <div key={g.group} className="perm-group">
              <div className="perm-group-head">
                <g.icon size={15} style={{color:'var(--ink-3)'}}/>
                <span className="pg-name">{g.group}</span>
                <span className="pg-count">{g.items.filter(i=>keys.has(i.k)).length}/{g.items.length}</span>
              </div>
              {g.items.map(it=>(
                <div key={it.k} className="perm-item">
                  <div style={{flex:1}}>
                    <div className="pi-name">{it.name}</div>
                    <div className="pi-desc">{it.desc}</div>
                  </div>
                  <button className={`switch ${keys.has(it.k)?'on':''}`} onClick={()=>{ toggle(it.k); setActivePreset(''); }} aria-label={it.name}></button>
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className="modal-foot" style={{position:'sticky',bottom:0}}>
          <button className="btn" style={{marginLeft:'auto'}} onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={onClose}><Itm.check size={16}/> Save Permissions</button>
        </div>
      </div>
    </div>,
    document.body
  );
}

/* ---------- Member / Activity Drawer ---------- */
const ACT_ICON = {
  'Logged In':Itm.logout, 'Logged Out':Itm.logout, 'Updated Project':Itm.building, 'Added Inventory':Itm.layers,
  'Contacted Lead':Itm.phone, 'Changed Lead Status':Itm.swap, 'Updated Permissions':Itm.shield,
  'Created Campaign':Itm.mega, 'Exported Data':Itm.download,
};
function buildActivity(member){
  const base=[
    { a:'Logged In', t:'Today · 9:12 AM' },
    { a:'Contacted Lead', t:'Today · 10:05 AM', d:'Called Jayesh P. about Shilp Skyline' },
    { a:'Changed Lead Status', t:'Today · 10:18 AM', d:'New Inquiry → Site Visit Planned' },
    { a:'Updated Project', t:'Yesterday · 4:42 PM', d:'Edited pricing for Marina Heights' },
    { a:'Added Inventory', t:'Yesterday · 2:15 PM', d:'Released 12 units in Tower B' },
    { a:'Created Campaign', t:'2 days ago', d:'Festive Launch — Google Search' },
    { a:'Exported Data', t:'3 days ago', d:'Downloaded leads report (CSV)' },
    { a:'Updated Permissions', t:'5 days ago', d:'Role set to '+member.role },
    { a:'Logged Out', t:'5 days ago · 7:30 PM' },
  ];
  return base;
}
function MemberDrawer({ member, onClose, onPermissions }){
  if(!member) return null;
  const acts=buildActivity(member);
  const info=[
    ['Email', member.email, Itm.mail],
    ['Phone', member.phone, Itm.phone],
    ['Department', member.dept, Itm.layers],
    ['Date Joined', member.joined, Itm.cal],
    ['Last Active', member.lastActive, Itm.clock],
  ];
  return ReactDOM.createPortal(
    <div className="drawer-overlay" onClick={onClose}>
      <div className="drawer" style={{width:500}} onClick={e=>e.stopPropagation()}>
        <div className="drawer-head">
          <div className="tm-av lg"><span>{member.initials}</span></div>
          <div style={{flex:1,minWidth:0}}>
            <h3>{member.name}</h3>
            <div className="dh-sub">{member.role} · {member.dept}</div>
            <div style={{marginTop:8}}><span className="tm-status"><span className="sd" style={{background:member.statusColor}}></span>{member.status}</span></div>
          </div>
          <button className="modal-x" onClick={onClose}><Itm.close size={17}/></button>
        </div>
        <div className="drawer-body">
          <div className="dsec">
            <div className="dsec-title"><Itm.user size={14}/> Member Details</div>
            {info.map((f,i)=>{
              const Ico=f[2];
              return (
              <div key={i} className="tm-info-row" style={{padding:'8px 0', borderBottom:i<info.length-1?'1px solid var(--line-2)':'none'}}>
                <Ico size={16}/>
                <span style={{color:'var(--ink-2)'}}>{f[0]}</span>
                <span style={{marginLeft:'auto',fontWeight:700,color:'var(--ink)'}}>{f[1]}</span>
              </div>
            );})}
          </div>

          <div className="dsec">
            <div className="row between" style={{marginBottom:6}}>
              <div className="dsec-title" style={{margin:0}}><Itm.shield size={14}/> Access</div>
              <button className="btn btn-sm" onClick={()=>{ onClose(); onPermissions(member); }}>Manage</button>
            </div>
            <div style={{fontSize:13,color:'var(--ink-2)'}}><b style={{color:'var(--ink)'}}>{member.perms.length}</b> permissions enabled · preset <b style={{color:'var(--ink)'}}>{member.role}</b></div>
          </div>

          <div className="dsec" style={{marginBottom:0}}>
            <div className="dsec-title"><Itm.clock size={14}/> Activity Timeline</div>
            <div className="tline">
              {acts.map((e,i)=>{
                const Ico=ACT_ICON[e.a]||Itm.spark;
                return (
                  <div key={i} className={`tline-item ${i>2?'muted':''}`}>
                    <div className="tl-txt row gap-8" style={{alignItems:'center'}}><Ico size={14} style={{color:'var(--ink-3)'}}/> {e.a}</div>
                    {e.d && <div style={{fontSize:12,color:'var(--ink-2)',marginTop:2}}>{e.d}</div>}
                    <div className="tl-time">{e.t}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

/* ---------- Add / Edit Member Modal ---------- */
function AddMemberModal({ open, member, onClose, onSave }){
  const [role,setRole]=useStateTM(member?member.role:'Sales Executive');
  const [invite,setInvite]=useStateTM(true);
  if(!open) return null;
  const f=(label, val, ph)=>(
    <div className="fld"><label>{label}</label><input defaultValue={val||''} placeholder={ph}/></div>
  );
  const preset=presetByRole(role);
  return ReactDOM.createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" style={{width:600}} onClick={e=>e.stopPropagation()}>
        <div className="modal-head">
          <div className="mh-ico"><Itm.user size={22}/></div>
          <div style={{flex:1}}>
            <h3>{member?'Edit Team Member':'Add Team Member'}</h3>
            <p>{member?'Update this member’s profile and role.':'Invite a new member and assign their role.'}</p>
          </div>
          <button className="modal-x" onClick={onClose}><Itm.close size={17}/></button>
        </div>
        <div className="modal-body">
          <div className="fld-grid">
            {f('Full Name', member&&member.name, 'e.g. Anita Rao')}
            {f('Email Address', member&&member.email, 'name@company.in')}
          </div>
          <div className="fld-grid">
            {f('Phone Number', member&&member.phone, '+91 ')}
            {f('Designation', member&&member.role, 'e.g. Senior Sales Manager')}
          </div>
          <div className="fld-grid">
            <div className="fld">
              <label>Department</label>
              <select defaultValue={member?member.dept:'Sales'}>
                {['Sales','Marketing','Projects','Operations','Management'].map(d=><option key={d}>{d}</option>)}
              </select>
            </div>
            <div className="fld">
              <label>Role</label>
              <select value={role} onChange={e=>setRole(e.target.value)}>
                {PRESETS.map(p=><option key={p.id}>{p.id}</option>)}
              </select>
            </div>
          </div>
          {!member && (
            <div className="fld">
              <label>Temporary Password</label>
              <input defaultValue="" placeholder="Auto-generated if left blank" type="text"/>
            </div>
          )}
          <div style={{margin:'2px 0 14px', padding:'13px 15px', borderRadius:'var(--r-md)', background:'var(--surface-2)', border:'1px solid var(--line-2)'}}>
            <div style={{display:'flex', alignItems:'center', gap:8, marginBottom:6, fontSize:12.5, fontWeight:700, color:'var(--ink)'}}><Itm.shield size={14} style={{color:'var(--ink-3)', flex:'0 0 auto'}}/> Recommended permissions</div>
            <div style={{fontSize:12, color:'var(--ink-3)', lineHeight:1.5}}>The <b style={{color:'var(--ink-2)'}}>{role}</b> preset enables <b style={{color:'var(--ink-2)'}}>{preset.keys.length}</b> permissions. You can fine-tune them after creating the member.</div>
          </div>
          <div className="toggle-row">
            <div style={{flex:1}}>
              <div style={{fontSize:13,fontWeight:700,color:'var(--ink)'}}>Send invitation email</div>
              <div style={{fontSize:12,color:'var(--ink-3)',marginTop:1}}>Email login details and a setup link to this member.</div>
            </div>
            <button className={`switch ${invite?'on':''}`} onClick={()=>setInvite(v=>!v)}></button>
          </div>
        </div>
        <div className="modal-foot">
          <button className="btn" style={{marginLeft:'auto'}} onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={onSave}><Itm.check size={16}/> {member?'Save Changes':'Add Member'}</button>
        </div>
      </div>
    </div>,
    document.body
  );
}

/* ---------- Remove confirm ---------- */
function RemoveConfirm({ member, onClose, onConfirm }){
  if(!member) return null;
  return ReactDOM.createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" style={{width:420}} onClick={e=>e.stopPropagation()}>
        <div className="success-wrap" style={{padding:'30px 28px 24px'}}>
          <div className="success-ring" style={{background:'var(--neg-soft)',color:'var(--neg)'}}><Itm.logout size={36}/></div>
          <h3 style={{fontSize:19}}>Remove {member.name}?</h3>
          <p>This member will lose all access immediately. You can re-invite them later if needed.</p>
          <div className="row gap-12" style={{justifyContent:'center'}}>
            <button className="btn" onClick={onClose}>Cancel</button>
            <button className="btn" style={{background:'var(--neg)',borderColor:'var(--neg)',color:'#fff'}} onClick={onConfirm}>Remove Member</button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

window.TeamKit = { PERM_GROUPS, PRESETS, presetByRole, ALL_KEYS, PermissionsDrawer, MemberDrawer, AddMemberModal, RemoveConfirm };
