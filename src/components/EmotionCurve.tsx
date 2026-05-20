import { useEffect, useRef } from 'react'
import { type Stage } from '../data/journeyData'

interface EmotionCurveProps {
  stages: Stage[]
  color: string
}

export default function EmotionCurve({ stages, color }: EmotionCurveProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const pathRef = useRef<SVGPathElement>(null)

  const width = 900
  const height = 240
  const padding = { top: 40, right: 60, bottom: 50, left: 60 }
  const chartWidth = width - padding.left - padding.right
  const chartHeight = height - padding.top - padding.bottom

  const points = stages.map((stage, i) => {
    const x = padding.left + (i / (stages.length - 1)) * chartWidth
    const y = padding.top + ((1 - stage.emotionScore) / 2) * chartHeight
    return { x, y, stage }
  })

  // Create smooth curve path
  const getPath = () => {
    if (points.length < 2) return ''
    let d = `M ${points[0].x} ${points[0].y}`
    for (let i = 0; i < points.length - 1; i++) {
      const current = points[i]
      const next = points[i + 1]
      const cpx1 = current.x + (next.x - current.x) * 0.4
      const cpx2 = next.x - (next.x - current.x) * 0.4
      d += ` C ${cpx1} ${current.y}, ${cpx2} ${next.y}, ${next.x} ${next.y}`
    }
    return d
  }

  const getAreaPath = () => {
    const midY = padding.top + chartHeight / 2
    const path = getPath()
    return `${path} L ${points[points.length - 1].x} ${midY} L ${points[0].x} ${midY} Z`
  }

  useEffect(() => {
    const pathEl = pathRef.current
    if (!pathEl) return
    const length = pathEl.getTotalLength()
    pathEl.style.strokeDasharray = `${length}`
    pathEl.style.strokeDashoffset = `${length}`
    requestAnimationFrame(() => {
      pathEl.style.transition = 'stroke-dashoffset 1.8s ease-out'
      pathEl.style.strokeDashoffset = '0'
    })
  }, [stages])

  const midY = padding.top + chartHeight / 2

  const getEmotionColor = (score: number) => {
    if (score > 0.3) return '#00C4B4'
    if (score > -0.3) return '#fbbf24'
    return '#ef4444'
  }

  return (
    <div className="w-full overflow-x-auto">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${width} ${height}`}
        className="w-full min-w-[600px]"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id={`curveGrad-${color}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ef4444" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#fbbf24" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#00C4B4" stopOpacity="0.8" />
          </linearGradient>
          <linearGradient id={`areaGrad-${color}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.15" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Grid lines */}
        <line x1={padding.left} y1={padding.top} x2={width - padding.right} y2={padding.top} stroke="#1e293b" strokeWidth="1" strokeDasharray="4 4" />
        <line x1={padding.left} y1={midY} x2={width - padding.right} y2={midY} stroke="#334155" strokeWidth="1" />
        <line x1={padding.left} y1={padding.top + chartHeight} x2={width - padding.right} y2={padding.top + chartHeight} stroke="#1e293b" strokeWidth="1" strokeDasharray="4 4" />

        {/* Labels */}
        <text x={padding.left - 12} y={padding.top + 4} textAnchor="end" fill="#64748b" fontSize="10" fontFamily="Inter">😊 Positive</text>
        <text x={padding.left - 12} y={midY + 4} textAnchor="end" fill="#64748b" fontSize="10" fontFamily="Inter">😐 Neutral</text>
        <text x={padding.left - 12} y={padding.top + chartHeight + 4} textAnchor="end" fill="#64748b" fontSize="10" fontFamily="Inter">😟 Negative</text>

        {/* Area fill */}
        <path d={getAreaPath()} fill={`url(#areaGrad-${color})`} opacity="0.6" />

        {/* Curve line */}
        <path
          ref={pathRef}
          d={getPath()}
          fill="none"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Data points */}
        {points.map((point, i) => (
          <g key={i}>
            {/* Vertical dashed line to stage label */}
            <line
              x1={point.x}
              y1={point.y}
              x2={point.x}
              y2={height - padding.bottom + 10}
              stroke="#1e293b"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            {/* Outer glow */}
            <circle
              cx={point.x}
              cy={point.y}
              r="14"
              fill={getEmotionColor(point.stage.emotionScore)}
              opacity="0.1"
            />
            {/* Point */}
            <circle
              cx={point.x}
              cy={point.y}
              r="7"
              fill="#0a0e1a"
              stroke={getEmotionColor(point.stage.emotionScore)}
              strokeWidth="2.5"
            />
            {/* Emoji */}
            <text
              x={point.x}
              y={point.y - 20}
              textAnchor="middle"
              fontSize="16"
            >
              {point.stage.emoji}
            </text>
            {/* Stage name */}
            <text
              x={point.x}
              y={height - padding.bottom + 24}
              textAnchor="middle"
              fill="#94a3b8"
              fontSize="10"
              fontWeight="500"
              fontFamily="Inter"
            >
              {point.stage.name}
            </text>
          </g>
        ))}
      </svg>
    </div>
  )
}
