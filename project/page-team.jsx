/* AddressBox — Team Management page */
const { useState:useStateTP, useMemo:useMemoTP } = React;
const Itp = window.I;
const { Menu:MenuTP } = window.UI;
const TK = window.TeamKit;

const STATUS_C = { Active:'#119C6A', Inactive:'#9AA6B1', Pending:'#E8A013' };
function initials(n){ return n.split(' ').map(w=>w[0]).slice(0,2).join('').toUpperCase(); }

const RAW = [
  { name:'Rajan Mehta', role:'Super Admin', dept:'Management', email:'rajan@shilpgroup.in', phone:'+91 98250 11234', status:'Active', lastActive:'Online now', joined:'12 Jan 2024' },
  { name:'Anita Rao', role:'Sales Manager', dept:'Sales', email:'anita@shilpgroup.in', phone:'+91 98251 44820', status:'Active', lastActive:'8 min ago', joined:'03 Mar 2024' },
  { name:'Mohit Jain', role:'Project Manager', dept:'Projects', email:'mohit@shilpgroup.in', phone:'+91 97250 71190', status:'Active', lastActive:'1 hour ago', joined:'21 Apr 2024' },
  { name:'Priyanka Shah', role:'Marketing Manager', dept:'Marketing', email:'priyanka@shilpgroup.in', phone:'+91 99250 33218', status:'Active', lastActive:'2 hours ago', joined:'15 May 2024' },
  { name:'Sneha Patil', role:'Inquiry Manager', dept:'Sales', email:'sneha@shilpgroup.in', phone:'+91 96250 88471', status:'Active', lastActive:'Today, 9:40 AM', joined:'08 Jun 2024' },
  { name:'Rajesh Kumar', role:'Sales Executive', dept:'Sales', email:'rajesh@shilpgroup.in', phone:'+91 95250 12093', status:'Active', lastActive:'Yesterday', joined:'19 Jul 2024' },
  { name:'Neha Verma', role:'Marketing Executive', dept:'Marketing', email:'neha@shilpgroup.in', phone:'+91 94250 55610', status:'Pending', lastActive:'Invitation sent', joined:'28 May 2026' },
  { name:'Karan Desai', role:'Sales Executive', dept:'Sales', email:'karan@shilpgroup.in', phone:'+91 93250 77342', status:'Inactive', lastActive:'18 days ago', joined:'02 Feb 2025' },
];
const MEMBERS = RAW.map((m,i)=>({
  id:i+1, ...m, initials:initials(m.name), statusColor:STATUS_C[m.status],
  perms:(TK.presetByRole(m.role)).keys,
}));

function KpiRowTP({ list }){
  const cards=[
    { icon:Itp.users, label:'Total Members', value:list.length, sub:'across 5 departments' },
    { icon:Itp.checkCirc, label:'Active Members', value:list.filter(m=>m.status==='Active').length, sub:'currently enabled' },
    { icon:Itp.mail, label:'Pending Invites', value:list.filter(m=>m.status==='Pending').length, sub:'awaiting acceptance' },
    { icon:Itp.shield, label:'Admin Users', value:list.filter(m=>/Super Admin|Project Manager/.test(m.role)).length, sub:'elevated access' },
    { icon:Itp.spark, label:'30-Day Activity', value:'1,284', sub:'actions logged' },
  ];
  return (
    <div className="grid" style={{gridTemplateColumns:'repeat(5,1fr)', marginBottom:22}}>
      {cards.map((c,i)=>(
        <div key={i} className="pkpi">
          <div className="pkpi-top"><span className="pkpi-ico"><c.icon size={18}/></span><span className="pkpi-label">{c.label}</span></div>
          <div className="pkpi-val tnum">{c.value}</div>
          <div className="pkpi-sub">{c.sub}</div>
        </div>
      ))}
    </div>
  );
}

function MemberCard({ m, onView, onPerms, onActivity, onEdit, onRemove, menuOpen, setMenuOpen }){
  return (
    <div className="tm-card">
      <div className="row gap-12" style={{alignItems:'flex-start'}}>
        <div className="tm-av"><span>{m.initials}</span></div>
        <div style={{flex:1,minWidth:0}}>
          <div className="tm-name">{m.name}</div>
          <div className="tm-role">{m.role}</div>
        </div>
        <span className="tm-status"><span className="sd" style={{background:m.statusColor}}></span>{m.status}</span>
      </div>
      <div className="tm-info">
        <div className="tm-info-row"><Itp.mail size={15}/><span style={{overflow:'hidden',textOverflow:'ellipsis'}}>{m.email}</span></div>
        <div className="tm-info-row"><Itp.phone size={15}/><span>{m.phone}</span></div>
        <div className="tm-info-row"><Itp.clock size={15}/><span>Last active</span><span className="lab">{m.lastActive}</span></div>
        <div className="tm-info-row"><Itp.cal size={15}/><span>Joined</span><span className="lab">{m.joined}</span></div>
      </div>
      <div className="tm-foot">
        <button className="btn btn-sm" onClick={()=>onPerms(m)}><Itp.shield size={14}/> Permissions</button>
        <button className="btn btn-sm" onClick={()=>onActivity(m)}><Itp.clock size={14}/> Activity</button>
        <button className="btn btn-sm btn-icon-only" style={{marginLeft:'auto'}} onClick={()=>setMenuOpen(menuOpen===m.id?null:m.id)}><Itp.dots size={16}/></button>
        {menuOpen===m.id && (
          <React.Fragment>
            <div className="menu-backdrop" onClick={()=>setMenuOpen(null)}></div>
            <div className="pcard-menu" style={{bottom:'calc(100% + 6px)'}}>
              <button onClick={()=>{ setMenuOpen(null); onView(m); }}><Itp.eye size={15}/> View Details</button>
              <button onClick={()=>{ setMenuOpen(null); onEdit(m); }}><Itp.cog size={15}/> Edit Member</button>
              <button onClick={()=>{ setMenuOpen(null); onPerms(m); }}><Itp.shield size={15}/> Manage Permissions</button>
              <button onClick={()=>{ setMenuOpen(null); onActivity(m); }}><Itp.clock size={15}/> Activity Log</button>
              <div style={{height:1,background:'var(--line-2)',margin:'4px 0'}}></div>
              <button className="danger" onClick={()=>{ setMenuOpen(null); onRemove(m); }}><Itp.logout size={15}/> Remove Member</button>
            </div>
          </React.Fragment>
        )}
      </div>
    </div>
  );
}

function PageTeam(){
  const [members,setMembers]=useStateTP(MEMBERS);
  const [q,setQ]=useStateTP('');
  const [role,setRole]=useStateTP('');
  const [status,setStatus]=useStateTP('');
  const [dept,setDept]=useStateTP('');
  const [menuOpen,setMenuOpen]=useStateTP(null);
  const [permFor,setPermFor]=useStateTP(null);
  const [viewFor,setViewFor]=useStateTP(null);
  const [editFor,setEditFor]=useStateTP(null);
  const [addOpen,setAddOpen]=useStateTP(false);
  const [removeFor,setRemoveFor]=useStateTP(null);

  const rows=useMemoTP(()=>members.filter(m=>
    (role===''||m.role===role) && (status===''||m.status===status) && (dept===''||m.dept===dept) &&
    (q===''||m.name.toLowerCase().includes(q.toLowerCase())||m.email.toLowerCase().includes(q.toLowerCase()))
  ),[members,q,role,status,dept]);

  return (
    <div className="fade-in">
      <div className="page-head">
        <div>
          <div className="crumb"><Itp.users size={14}/> Operations <Itp.chevRight size={12}/> <b>Team Management</b></div>
          <h1 className="page-title">Team Management</h1>
          <p className="page-sub">Manage team members, roles, permissions, and access control across your organization.</p>
        </div>
        <div className="ph-actions">
          <button className="btn"><Itp.download size={16}/> Export Members</button>
          <button className="btn btn-primary" onClick={()=>setAddOpen(true)}><Itp.plus size={16}/> Add Team Member</button>
        </div>
      </div>

      <KpiRowTP list={members}/>

      <div className="tm-toolbar">
        <div className="proj-search">
          <Itp.search size={16}/>
          <input placeholder="Search team members…" value={q} onChange={e=>setQ(e.target.value)}/>
        </div>
        <div className="row gap-6" style={{marginLeft:'auto'}}>
          <MenuTP label="Role" value={role||null} options={['All Roles',...TK.PRESETS.map(p=>p.id)]} onChange={v=>setRole(v.startsWith('All')?'':v)} icon={Itp.shield}/>
          <MenuTP label="Status" value={status||null} options={['All Status','Active','Inactive','Pending']} onChange={v=>setStatus(v.startsWith('All')?'':v)} icon={Itp.checkCirc}/>
          <MenuTP label="Department" value={dept||null} options={['All Departments','Sales','Marketing','Projects','Operations','Management']} onChange={v=>setDept(v.startsWith('All')?'':v)} icon={Itp.layers}/>
        </div>
      </div>

      {rows.length===0 ? (
        <div className="card"><div className="empty"><div className="e-ico"><Itp.users size={26}/></div><h4>No team members found</h4><p>Try adjusting your search or filters to find members.</p></div></div>
      ) : (
        <div className="tm-grid">
          {rows.map(m=>(
            <MemberCard key={m.id} m={m}
              menuOpen={menuOpen} setMenuOpen={setMenuOpen}
              onView={setViewFor} onPerms={setPermFor} onActivity={setViewFor}
              onEdit={setEditFor} onRemove={setRemoveFor}/>
          ))}
        </div>
      )}

      <TK.PermissionsDrawer key={permFor?'p'+permFor.id:'p0'} member={permFor} onClose={()=>setPermFor(null)}/>
      <TK.MemberDrawer key={viewFor?'v'+viewFor.id:'v0'} member={viewFor} onClose={()=>setViewFor(null)} onPermissions={setPermFor}/>
      <TK.AddMemberModal key={editFor?'e'+editFor.id:(addOpen?'add':'a0')} open={addOpen||!!editFor} member={editFor} onClose={()=>{ setAddOpen(false); setEditFor(null); }} onSave={()=>{ setAddOpen(false); setEditFor(null); }}/>
      <TK.RemoveConfirm member={removeFor} onClose={()=>setRemoveFor(null)} onConfirm={()=>{ setMembers(ms=>ms.filter(x=>x.id!==removeFor.id)); setRemoveFor(null); }}/>
    </div>
  );
}

window.PageTeam = PageTeam;
