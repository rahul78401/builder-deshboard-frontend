'use client'
import Image from 'next/image'

const AI_TOOLS = [
  {
    id: 'voice',
    bannerClass: 'b-voice',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.36 12 19.79 19.79 0 0 1 1.21 3.18 2 2 0 0 1 3.22 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.41a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21 16z"/>
      </svg>
    ),
    title: 'AI Voice Call',
    tagline: 'Instantly connect with interested buyers',
    description: 'Real-time AI-powered voice calls with interested buyers. Our intelligent system handles initial qualification, answers FAQs, and routes hot leads to your sales team.',
    features: ['Instant response to new leads', 'Natural conversation flow', 'Auto lead qualification', 'CRM sync in real-time'],
    btnLabel: 'Start AI Calling',
    btnColor: '#F26722',
  },
  {
    id: 'video',
    bannerClass: 'b-video',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="23 7 16 12 23 17 23 7"/>
        <rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
      </svg>
    ),
    title: 'Custom Property Video',
    tagline: 'Turn listings into stunning visual tours',
    description: 'Create professional property walkthrough videos with AI narration, branded intros, floor plan animations, and area highlights — no filming equipment needed.',
    features: ['AI-generated narration', 'Floor plan animation', 'Branded intros & outros', 'Multi-language support'],
    btnLabel: 'Create Video',
    btnColor: '#3B7DD8',
  },
  {
    id: 'bulk',
    bannerClass: 'b-bulk',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      </svg>
    ),
    title: 'Bulk Messaging',
    tagline: 'Reach thousands of prospects instantly',
    description: 'Send personalized WhatsApp, SMS, and email campaigns to your entire lead database. Smart scheduling ensures optimal delivery times for maximum open rates.',
    features: ['WhatsApp & SMS campaigns', 'AI-personalized messages', 'Smart delivery timing', 'Click & open tracking'],
    btnLabel: 'Launch Campaign',
    btnColor: '#119C6A',
  },
  {
    id: 'bot',
    bannerClass: 'b-bot',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
        <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
        <circle cx="12" cy="16" r="1"/>
      </svg>
    ),
    title: 'Custom Chatbot',
    tagline: '24/7 intelligent property enquiry handling',
    description: 'Deploy a custom-trained chatbot on your website and WhatsApp. It handles property queries, collects buyer details, schedules site visits, and qualifies leads round the clock.',
    features: ['24/7 lead capture', 'Site visit scheduling', 'Property FAQ handling', 'Handoff to human agents'],
    btnLabel: 'Build Chatbot',
    btnColor: '#7C5CE0',
  },
]

export default function AIPage() {
  return (
    <div className="page-inner">
      {/* AI Hero */}
      <div className="aihero">
        <div className="aihero-grid" />

        {/* Left content */}
        <div style={{ position: 'relative', zIndex: 2, padding: '44px 48px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(124,92,224,0.2)', border: '1px solid rgba(124,92,224,0.4)', borderRadius: 99, padding: '5px 12px', marginBottom: 20, width: 'fit-content' }}>
            <span style={{ width: 6, height: 6, background: '#A78BFA', borderRadius: '50%', animation: 'pulse 2s infinite' }} />
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: '#A78BFA' }}>
              ADDRESSBOX AI
            </span>
          </div>

          <h1 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 36, fontWeight: 800, color: '#fff', lineHeight: 1.15, marginBottom: 16, maxWidth: 480 }}>
            All Your AI Tools.{' '}
            <span style={{ background: 'linear-gradient(90deg, #A78BFA, #60A5FA)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              One Intelligent Workspace.
            </span>
          </h1>

          <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)', lineHeight: 1.7, marginBottom: 28, maxWidth: 420 }}>
            Supercharge your real estate sales with AI-powered voice calls, video creation, bulk messaging, and intelligent chatbots — all in one platform built for builders.
          </p>

          <div style={{ display: 'flex', gap: 12 }}>
            <button style={{
              background: 'linear-gradient(135deg, #7C5CE0, #3B7DD8)',
              color: '#fff', border: 'none', padding: '10px 22px',
              borderRadius: 'var(--r-sm)', fontSize: 13.5, fontWeight: 600,
              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6,
            }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/>
              </svg>
              Explore AI Tools
            </button>
            <button style={{
              background: 'rgba(255,255,255,0.08)',
              color: 'rgba(255,255,255,0.8)',
              border: '1px solid rgba(255,255,255,0.15)',
              padding: '10px 22px',
              borderRadius: 'var(--r-sm)', fontSize: 13.5, fontWeight: 600,
              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6,
            }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <polygon points="10 8 16 12 10 16 10 8"/>
              </svg>
              Watch Demo
            </button>
          </div>

          <div style={{ display: 'flex', gap: 24, marginTop: 32 }}>
            {[
              { val: '4', label: 'AI Tools' },
              { val: '24/7', label: 'Active' },
              { val: '98%', label: 'Uptime' },
            ].map(s => (
              <div key={s.label}>
                <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 22, fontWeight: 700, color: '#fff' }}>{s.val}</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '.06em' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right – AI image */}
        <div style={{ position: 'relative', zIndex: 2, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', overflow: 'hidden' }}>
          {/* Ambient orb */}
          <div style={{
            position: 'absolute', bottom: -60, left: '50%', transform: 'translateX(-50%)',
            width: 280, height: 280,
            background: 'radial-gradient(circle, rgba(124,92,224,.35) 0%, transparent 70%)',
            borderRadius: '50%',
          }} />
          <Image
            src="/ai-hero-cutout.png"
            alt="AI Assistant"
            width={320}
            height={340}
            style={{ objectFit: 'contain', objectPosition: 'bottom', maxHeight: 320 }}
            priority
          />
        </div>
      </div>

      {/* AI Tool Cards */}
      <div className="aicard-grid">
        {AI_TOOLS.map(tool => (
          <div key={tool.id} className="aicard">
            {/* Banner */}
            <div className={`aicard-banner ${tool.bannerClass}`}>
              <div style={{
                width: 48, height: 48,
                background: 'rgba(255,255,255,0.15)',
                borderRadius: 'var(--r-md)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                {tool.icon}
              </div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 800, color: '#fff', fontFamily: 'Space Grotesk, sans-serif' }}>{tool.title}</div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)', marginTop: 2 }}>{tool.tagline}</div>
              </div>
              <div className="aicard-live">● LIVE</div>
            </div>

            {/* Body */}
            <div style={{ padding: '18px 20px' }}>
              <p style={{ fontSize: 13.5, color: 'var(--ink-2)', lineHeight: 1.65, marginBottom: 16 }}>
                {tool.description}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 7, marginBottom: 20 }}>
                {tool.features.map((f, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#119C6A" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    <span style={{ color: 'var(--ink-2)' }}>{f}</span>
                  </div>
                ))}
              </div>

              <button style={{
                width: '100%',
                background: tool.btnColor,
                color: '#fff', border: 'none',
                padding: '10px 16px',
                borderRadius: 'var(--r-sm)',
                fontSize: 13.5, fontWeight: 600,
                cursor: 'pointer',
                fontFamily: 'Hanken Grotesk, sans-serif',
                transition: 'opacity 0.15s',
              }}
              onMouseEnter={e => (e.currentTarget.style.opacity = '0.9')}
              onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
              >
                {tool.btnLabel}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
