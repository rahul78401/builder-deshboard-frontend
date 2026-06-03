/* AddressBox — root app */
const { useState:useStateApp, useEffect:useEffectApp } = React;
const ABapp = window.AB;
const { Sidebar:SidebarApp, Topbar:TopbarApp } = window.Shell;

const PAGES = {
  dashboard: window.PageDashboard,
  analytics: window.PageAnalytics,
  leads:     window.PageLeads,
  inventory: window.PageInventory,
  marketing: window.PageMarketing,
  team:      window.PageTeam,
  reports:   window.PageReports,
  tenders:   window.PageTenders,
  inquiries: window.PageInquiries,
  ai:        window.PageAI,
  subscription: window.PageSubscription,
  interaction: window.PageInteraction,
};

function App(){
  const [route,setRoute]=useStateApp(()=> localStorage.getItem('ab_route')||'dashboard');
  const [pid,setPid]=useStateApp(()=>{ const s=localStorage.getItem('ab_pid'); return (s && s!=='all' && ABapp.projects.some(p=>p.id===s))?s:ABapp.projects[0].id; });
  useEffectApp(()=>{ localStorage.setItem('ab_route',route); },[route]);
  useEffectApp(()=>{ localStorage.setItem('ab_pid',pid); },[pid]);

  const current = ABapp.projects.find(p=>p.id===pid) || ABapp.projects[0];
  const Page = PAGES[route] || PAGES.dashboard;

  // scroll page to top on route/project change
  const pageRef = React.useRef(null);
  useEffectApp(()=>{ if(pageRef.current) pageRef.current.scrollTop=0; },[route,pid]);

  return (
    <div className="app">
      <SidebarApp route={route} setRoute={setRoute}/>
      <div className="main">
        <TopbarApp projects={ABapp.projects} agg={ABapp.agg} current={current} onSelect={setPid}/>
        <div className="page" ref={pageRef}>
          <div className="page-inner">
            <Page key={route+pid} p={current} onNav={setRoute}/>
          </div>
        </div>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
