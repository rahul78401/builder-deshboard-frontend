'use client'
import { useState } from 'react'

// ===== SPARKLINE =====
interface SparklineProps {
  data: number[]
  color?: string
  width?: number
  height?: number
}

export function Sparkline({ data, color = '#F26722', width = 80, height = 32 }: SparklineProps) {
  if (!data || data.length < 2) return null
  const min = Math.min(...data)
  const max = Math.max(...data)
  const range = max - min || 1
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * width
    const y = height - ((v - min) / range) * (height - 4) - 2
    return `${x},${y}`
  })
  const pathD = pts.reduce((acc, pt, i) => acc + (i === 0 ? 'M' : 'L') + pt, '')
  const areaD = pathD + `L${width},${height} L0,${height} Z`
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} fill="none">
      <defs>
        <linearGradient id={`sg-${color.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.2" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaD} fill={`url(#sg-${color.replace('#', '')})`} />
      <path d={pathD} stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// ===== AREA CHART =====
interface AreaChartProps {
  data: number[]
  prevData?: number[]
  labels?: string[]
  color?: string
  height?: number
}

export function AreaChart({ data, prevData, labels, color = '#F26722', height = 200 }: AreaChartProps) {
  const [tooltip, setTooltip] = useState<{ x: number; y: number; val: number; prev?: number; label?: string } | null>(null)
  const width = 600
  const padL = 48, padR = 16, padT = 16, padB = 32
  const chartW = width - padL - padR
  const chartH = height - padT - padB

  const allVals = [...data, ...(prevData || [])]
  const max = Math.max(...allVals) * 1.15
  const min = 0

  function toX(i: number) { return padL + (i / (data.length - 1)) * chartW }
  function toY(v: number) { return padT + chartH - ((v - min) / (max - min)) * chartH }

  function buildPath(d: number[]) {
    return d.reduce((acc, v, i) => acc + (i === 0 ? 'M' : 'L') + `${toX(i)},${toY(v)}`, '')
  }

  function buildArea(d: number[]) {
    const linePath = buildPath(d)
    return linePath + `L${toX(d.length - 1)},${padT + chartH} L${padL},${padT + chartH} Z`
  }

  const mainPath = buildPath(data)
  const mainArea = buildArea(data)
  const prevPath = prevData ? buildPath(prevData) : null

  const yTicks = 4
  const tickVals = Array.from({ length: yTicks + 1 }, (_, i) => min + (max - min) * (i / yTicks))

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width="100%"
        style={{ display: 'block', overflow: 'visible' }}
        onMouseLeave={() => setTooltip(null)}
      >
        <defs>
          <linearGradient id="area-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.18" />
            <stop offset="100%" stopColor={color} stopOpacity="0.02" />
          </linearGradient>
        </defs>
        {/* Y grid */}
        {tickVals.map((v, i) => (
          <g key={i}>
            <line
              x1={padL} y1={toY(v)}
              x2={padL + chartW} y2={toY(v)}
              stroke="#E7EBEF" strokeWidth="1"
            />
            <text x={padL - 6} y={toY(v) + 4} textAnchor="end" fontSize="10" fill="#9AA6B1">
              {v >= 100 ? Math.round(v) : v.toFixed(1)}
            </text>
          </g>
        ))}

        {/* Previous data */}
        {prevPath && (
          <path d={prevPath} fill="none" stroke="#D8DEE4" strokeWidth="1.5" strokeDasharray="4 3" strokeLinecap="round" strokeLinejoin="round" />
        )}

        {/* Main area */}
        <path d={mainArea} fill="url(#area-grad)" />
        <path d={mainPath} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

        {/* X labels */}
        {labels && labels.map((l, i) => (
          <text
            key={i}
            x={toX(i)}
            y={padT + chartH + 20}
            textAnchor="middle"
            fontSize="10"
            fill="#9AA6B1"
          >
            {l}
          </text>
        ))}

        {/* Hover points */}
        {data.map((v, i) => (
          <circle
            key={i}
            cx={toX(i)} cy={toY(v)}
            r="12"
            fill="transparent"
            onMouseEnter={(e) => {
              const rect = (e.target as SVGElement).closest('svg')!.getBoundingClientRect()
              setTooltip({
                x: toX(i),
                y: toY(v) - 8,
                val: v,
                prev: prevData?.[i],
                label: labels?.[i],
              })
            }}
          />
        ))}

        {/* Active dot */}
        {tooltip && (
          <>
            <line
              x1={tooltip.x} y1={padT}
              x2={tooltip.x} y2={padT + chartH}
              stroke="#E7EBEF" strokeWidth="1" strokeDasharray="3 2"
            />
            <circle cx={tooltip.x} cy={toY(tooltip.val)} r="4" fill={color} stroke="#fff" strokeWidth="2" />
          </>
        )}
      </svg>

      {/* Tooltip */}
      {tooltip && (
        <div
          className="tooltip"
          style={{
            left: `${(tooltip.x / width) * 100}%`,
            top: `${(tooltip.y / height) * 100}%`,
            transform: 'translateX(-50%)',
          }}
        >
          {tooltip.label && <div style={{ fontSize: 10, opacity: 0.7 }}>{tooltip.label}</div>}
          <div>{tooltip.val}</div>
          {tooltip.prev !== undefined && (
            <div style={{ fontSize: 10, opacity: 0.6 }}>Prev: {tooltip.prev}</div>
          )}
        </div>
      )}
    </div>
  )
}

// ===== DONUT CHART =====
interface DonutSegment {
  value: number
  color: string
  label: string
}

interface DonutChartProps {
  segments: DonutSegment[]
  size?: number
  thickness?: number
}

export function DonutChart({ segments, size = 120, thickness = 22 }: DonutChartProps) {
  const total = segments.reduce((s, seg) => s + seg.value, 0)
  const r = (size - thickness) / 2
  const cx = size / 2
  const cy = size / 2
  const circumference = 2 * Math.PI * r

  let offset = 0
  const arcs = segments.map(seg => {
    const pct = seg.value / total
    const arc = {
      dash: pct * circumference,
      gap: circumference - pct * circumference,
      offset: -offset * circumference,
      ...seg,
    }
    offset += pct
    return arc
  })

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {arcs.map((arc, i) => (
        <circle
          key={i}
          cx={cx} cy={cy} r={r}
          fill="none"
          stroke={arc.color}
          strokeWidth={thickness}
          strokeDasharray={`${arc.dash} ${arc.gap}`}
          strokeDashoffset={arc.offset}
          transform={`rotate(-90 ${cx} ${cy})`}
        />
      ))}
    </svg>
  )
}

// ===== BAR LIST =====
interface BarListItem {
  label: string
  value: number
  color?: string
  suffix?: string
}

interface BarListProps {
  items: BarListItem[]
  maxVal?: number
}

export function BarList({ items, maxVal }: BarListProps) {
  const max = maxVal ?? Math.max(...items.map(i => i.value))
  return (
    <div className="flex flex-col gap-2">
      {items.map((item, i) => (
        <div key={i} className="flex items-center gap-3 text-sm">
          <div style={{ width: 120, flexShrink: 0, fontSize: 12, color: 'var(--ink-2)' }} className="truncate">{item.label}</div>
          <div style={{ flex: 1, height: 8, borderRadius: 99, background: 'var(--bg-2)', overflow: 'hidden' }}>
            <div
              style={{
                height: '100%',
                width: `${(item.value / max) * 100}%`,
                background: item.color || 'var(--brand)',
                borderRadius: 99,
              }}
            />
          </div>
          <div style={{ width: 48, textAlign: 'right', fontWeight: 600, fontSize: 12, color: 'var(--ink)', fontFamily: 'Space Grotesk, sans-serif', flexShrink: 0 }}>
            {item.value}{item.suffix || ''}
          </div>
        </div>
      ))}
    </div>
  )
}
