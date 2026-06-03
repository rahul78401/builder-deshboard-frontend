/* AddressBox AI — Features (minimal) */
const Iai = window.I;

const HERO_IMG = (window.__resources && window.__resources.aiherocut) || 'assets/ai-hero-cutout.png';

/* ---------- HERO ---------- */
function AIHero(){
  return (
    <div className="aihero">
      <div className="aihero-glow g1"></div>
      <div className="aihero-glow g2"></div>
      <div className="aihero-grid-overlay"></div>
      <div className="aihero-text">
        <span className="aihero-pill"><span className="ap-dot"></span>AddressBox AI</span>
        <h1>All Your AI Tools.<br/><span className="grad">One Intelligent Workspace.</span></h1>
        <p>Calls, leads, property videos and chat — automated by AI built for real estate.</p>
        <div className="aihero-cta">
          <button className="btn btn-primary"><Iai.spark size={16}/> Explore AI Tools</button>
          <button className="btn btn-glass"><Iai.play size={15}/> Watch Demo</button>
        </div>
      </div>
      <div className="aihero-visual">
        <div className="aihero-orb"></div>
        <img className="aihero-img" src={HERO_IMG} alt="AddressBox AI"/>
      </div>
    </div>
  );
}

/* ---------- TOOL CARDS ---------- */
const TOOLS=[
  { id:'voice', ic:Iai.phone, name:'AI Voice Call', tag:'Talk to thousands. Sound like one.',
    desc:'Launch hyper-realistic voice agents that qualify leads, book viewings, and follow up while your team closes more deals.',
    chips:['Instant lead calling','Property detail briefing','Buyer preference capture','Callback scheduling'], cta:'Launch AI Voice Call' },
  { id:'video', ic:Iai.video, name:'Custom Property Video', tag:'Listings that move. Literally.',
    desc:'Generate cinematic walk-through videos with AI voiceover, branded overlays, and listing-specific narration in minutes.',
    chips:['Cinematic walkthrough templates','4K rendering','Multi-language narration','Branded watermark'], cta:'Create Property Video' },
  { id:'bulk', ic:Iai.chat, name:'Bulk Messages', tag:'Personal, at scale.',
    desc:'Send segmented SMS and WhatsApp campaigns with smart variables, drip sequences, and reply detection.',
    chips:['SMS + WhatsApp','Smart segments','Auto-reply'], cta:'Send Bulk Messages' },
  { id:'bot', ic:Iai.robot, name:'Custom Chatbot', tag:'Your 24/7 closer.',
    desc:'Train a chatbot on your listings and FAQs to capture leads from your website, WhatsApp, and Instagram.',
    chips:['Web + social','Custom training','Lead handoff'], cta:'Build Custom Chatbot' },
];

function ToolCard({ t }){
  return (
    <div className="aicard">
      <div className={`aicard-banner b-${t.id}`}>
        <t.ic size={120} className="aicard-ghost"/>
        <image-slot id={`ai-card-${t.id}`} shape="rect" fit="cover" placeholder="Drop illustration"
          style={{position:'absolute', inset:0, width:'100%', height:'100%'}}></image-slot>
        <div className="aicard-ico"><t.ic size={19}/></div>
        <span className="aicard-live"><span className="lv-pulse"></span>Live</span>
      </div>
      <div className="aicard-body">
        <h3>{t.name}</h3>
        <div className="aicard-tag">{t.tag}</div>
        <p className="aicard-desc">{t.desc}</p>
        <div className="aicard-chips">
          {t.chips.map((c,i)=>(<span key={i} className="rc-chip"><Iai.check size={13}/>{c}</span>))}
        </div>
        <button className="btn btn-primary aicard-btn">{t.cta}</button>
      </div>
    </div>
  );
}

/* ---------- PAGE ---------- */
function PageAI({ p, onNav }){
  return (
    <div className="fade-in">
      <div className="page-head" style={{marginBottom:18}}>
        <div>
          <div className="crumb"><Iai.spark size={14}/> Operations <Iai.chevRight size={12}/> <b>AI Features</b></div>
          <h1 className="page-title">AI Features</h1>
          <p className="page-sub">Every intelligent tool built for real estate, in one workspace.</p>
        </div>
      </div>

      <AIHero/>

      <div className="aicard-grid">
        {TOOLS.map((t)=><ToolCard key={t.id} t={t}/>)}
      </div>
    </div>
  );
}

window.PageAI = PageAI;
