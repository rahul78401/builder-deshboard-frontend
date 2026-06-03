'use client'
import { useState, useRef, useEffect } from 'react'
import type { Project } from '@/lib/types'
import { notifications } from '@/lib/data'

interface TopbarProps {
  projects: Project[]
  current: Project
  onSelect: (p: Project) => void
}

function BuildingIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2"/>
      <path d="M3 9h18M9 3v18M15 3v6"/>
    </svg>
  )
}

function ChevronDown({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="m6 9 6 6 6-6"/>
    </svg>
  )
}

export default function Topbar({ projects, current, onSelect }: TopbarProps) {
  const [projOpen, setProjOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const projRef = useRef<HTMLDivElement>(null)
  const notifRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (projRef.current && !projRef.current.contains(e.target as Node)) setProjOpen(false)
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const unreadCount = notifications.filter(n => !n.read).length

  return (
    <header className="topbar">
      {/* Project Selector */}
      <div ref={projRef} style={{ position: 'relative' }}>
        <div className="proj-sel" onClick={() => setProjOpen(v => !v)}>
          <div className="proj-thumb">
            <BuildingIcon />
          </div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--ink)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: 180 }}>
              {current.name}
            </div>
            <div style={{ fontSize: 11, color: 'var(--ink-3)', whiteSpace: 'nowrap' }}>
              {current.city} · {current.type}
            </div>
          </div>
          <ChevronDown />
        </div>

        {projOpen && (
          <div className="proj-pop">
            <div style={{ padding: '10px 14px', borderBottom: '1px solid var(--line-2)', fontSize: 11, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--ink-3)' }}>
              All Projects
            </div>
            {projects.map(p => (
              <div
                key={p.id}
                className={`proj-opt ${p.id === current.id ? 'selected' : ''}`}
                onClick={() => { onSelect(p); setProjOpen(false) }}
              >
                <div style={{
                  width: 38, height: 38,
                  borderRadius: 8,
                  background: `linear-gradient(135deg, ${p.color}, ${p.color2})`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.9)" strokeWidth="1.8">
                    <rect x="3" y="3" width="18" height="18" rx="2"/>
                    <path d="M3 9h18M9 3v18"/>
                  </svg>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>{p.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--ink-3)' }}>{p.city} · {p.type}</div>
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink)', fontFamily: 'Space Grotesk, sans-serif' }}>{p.kpis.revenue}</div>
                  <div style={{ fontSize: 11, color: 'var(--ink-3)' }}>{p.kpis.sold}/{p.totalUnits} sold</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="top-spacer" />

      {/* Help */}
      <button className="icon-btn" title="Help">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"/>
          <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
          <line x1="12" y1="17" x2="12.01" y2="17"/>
        </svg>
      </button>

      {/* Notifications */}
      <div ref={notifRef} style={{ position: 'relative' }}>
        <button className="icon-btn" onClick={() => setNotifOpen(v => !v)} title="Notifications">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
          </svg>
          {unreadCount > 0 && (
            <span style={{
              position: 'absolute', top: -3, right: -3,
              width: 14, height: 14,
              background: 'var(--brand)',
              borderRadius: '50%',
              border: '2px solid var(--surface)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 8, fontWeight: 700, color: '#fff',
            }}>
              {unreadCount}
            </span>
          )}
        </button>

        {notifOpen && (
          <div className="notif-pop">
            <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--line)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--ink)' }}>Notifications</span>
              <span className="badge b-brand">{unreadCount} new</span>
            </div>
            {notifications.map(n => (
              <div key={n.id} className="notif-item">
                <div className="notif-dot" style={{ background: n.read ? 'var(--line-strong)' : 'var(--brand)' }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>{n.title}</div>
                  <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2 }}>{n.body}</div>
                  <div style={{ fontSize: 11, color: 'var(--ink-4)', marginTop: 4 }}>{n.time}</div>
                </div>
              </div>
            ))}
            <div style={{ padding: '10px', textAlign: 'center', borderTop: '1px solid var(--line-2)' }}>
              <button style={{ fontSize: 12, fontWeight: 600, color: 'var(--brand)', background: 'none', border: 'none', cursor: 'pointer' }}>
                View all notifications
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
