'use client'
import { ReactNode } from 'react'
import { Sparkline } from '@/components/charts'

// ===== AVATAR =====
interface AvatarProps {
  initials: string
  color?: string
  size?: number
  className?: string
}

export function Avatar({ initials, color = '#F26722', size = 36, className = '' }: AvatarProps) {
  return (
    <div
      className={className}
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: color,
        color: '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: size * 0.36,
        fontWeight: 700,
        flexShrink: 0,
        letterSpacing: '0.02em',
      }}
    >
      {initials}
    </div>
  )
}

// ===== BADGE =====
type BadgeVariant = 'pos' | 'neg' | 'warn' | 'info' | 'purple' | 'brand' | 'neutral'

interface BadgeProps {
  variant?: BadgeVariant
  children: ReactNode
  className?: string
}

export function Badge({ variant = 'neutral', children, className = '' }: BadgeProps) {
  return (
    <span className={`badge b-${variant} ${className}`}>
      {children}
    </span>
  )
}

// ===== DELTA =====
interface DeltaProps {
  value: number | string
  suffix?: string
}

export function Delta({ value, suffix = '%' }: DeltaProps) {
  const num = typeof value === 'string' ? parseFloat(value) : value
  const dir = num > 0 ? 'up' : num < 0 ? 'down' : 'flat'
  const arrow = num > 0 ? '↑' : num < 0 ? '↓' : '→'
  return (
    <span className={`delta ${dir}`}>
      <span>{arrow}</span>
      <span>{Math.abs(num)}{suffix}</span>
    </span>
  )
}

// ===== SEGMENTED CONTROL =====
interface SegProps {
  options: string[]
  value: string
  onChange: (v: string) => void
}

export function Seg({ options, value, onChange }: SegProps) {
  return (
    <div className="seg">
      {options.map(opt => (
        <button
          key={opt}
          className={`seg-btn ${value === opt ? 'active' : ''}`}
          onClick={() => onChange(opt)}
        >
          {opt}
        </button>
      ))}
    </div>
  )
}

// ===== BAR =====
interface BarProps {
  value: number
  max?: number
  color?: string
  height?: number
}

export function Bar({ value, max = 100, color = 'var(--brand)', height = 6 }: BarProps) {
  const pct = Math.min((value / max) * 100, 100)
  return (
    <div className="bar" style={{ height }}>
      <div className="bar-fill" style={{ width: `${pct}%`, background: color }} />
    </div>
  )
}

// ===== KPI CARD =====
interface KpiCardProps {
  label: string
  value: string | number
  delta?: number
  deltaLabel?: string
  icon?: ReactNode
  iconBg?: string
  sparkData?: number[]
  sparkColor?: string
}

export function KpiCard({ label, value, delta, deltaLabel, icon, iconBg = 'var(--brand-soft)', sparkData, sparkColor }: KpiCardProps) {
  return (
    <div className="kpi">
      <div className="kpi-top">
        <div>
          <div className="kpi-label">{label}</div>
          <div className="kpi-val">{value}</div>
        </div>
        {icon && (
          <div style={{
            width: 42, height: 42,
            background: iconBg,
            borderRadius: 'var(--r-md)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}>
            {icon}
          </div>
        )}
      </div>
      {sparkData && (
        <div className="kpi-spark">
          <Sparkline data={sparkData} color={sparkColor || '#F26722'} width={120} height={32} />
        </div>
      )}
      {(delta !== undefined || deltaLabel) && (
        <div className="kpi-foot">
          {delta !== undefined && <Delta value={delta} />}
          {deltaLabel && <span>{deltaLabel}</span>}
        </div>
      )}
    </div>
  )
}

// ===== CARD =====
interface CardProps {
  children: ReactNode
  className?: string
  style?: React.CSSProperties
}

export function Card({ children, className = '', style }: CardProps) {
  return (
    <div className={`card ${className}`} style={style}>
      {children}
    </div>
  )
}

// ===== STATUS PILL =====
type StatusType = 'Fresh' | 'Follow-up' | 'Closed' | 'Not Interested' | 'Site Visit'

const STATUS_COLORS: Record<StatusType, { bg: string; color: string; dot: string }> = {
  Fresh:          { bg: '#E8F0FB', color: '#3B7DD8', dot: '#3B7DD8' },
  'Follow-up':    { bg: '#FBF1DC', color: '#E8A013', dot: '#E8A013' },
  'Site Visit':   { bg: '#E4F6EE', color: '#119C6A', dot: '#119C6A' },
  Closed:         { bg: '#F4F6F8', color: '#7B8895', dot: '#9AA6B1' },
  'Not Interested': { bg: '#FCEAEA', color: '#E04848', dot: '#E04848' },
}

interface StatusPillProps {
  status: StatusType
  onChange?: (s: StatusType) => void
}

export function StatusPill({ status, onChange }: StatusPillProps) {
  const c = STATUS_COLORS[status] || STATUS_COLORS['Fresh']
  return (
    <span
      className="status-pill"
      style={{ background: c.bg, color: c.color, borderColor: c.color + '44' }}
      onClick={() => {
        if (onChange) {
          const statuses: StatusType[] = ['Fresh', 'Follow-up', 'Site Visit', 'Closed', 'Not Interested']
          const idx = statuses.indexOf(status)
          onChange(statuses[(idx + 1) % statuses.length])
        }
      }}
    >
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: c.dot, display: 'inline-block', flexShrink: 0 }} />
      {status}
    </span>
  )
}

// ===== CLOSE BUTTON =====
export function CloseBtn({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      style={{
        width: 32, height: 32,
        borderRadius: 'var(--r-sm)',
        border: '1px solid var(--line)',
        background: 'transparent',
        cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: 'var(--ink-3)',
        fontSize: 18,
      }}
    >
      ×
    </button>
  )
}
