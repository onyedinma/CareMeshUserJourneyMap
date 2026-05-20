import { motion } from 'framer-motion'
import { AlertCircle, Lightbulb, TrendingUp, BarChart3 } from 'lucide-react'
import { type Stage } from '../data/journeyData'

interface InsightsSummaryProps {
  stages: Stage[]
  color: string
}

export default function InsightsSummary({ stages, color }: InsightsSummaryProps) {
  // Aggregate pain points and opportunities
  const allPainPoints = stages.flatMap((s) => s.painPoints)
  const allOpportunities = stages.flatMap((s) => s.opportunities)
  const totalTouchpoints = stages.reduce((acc, s) => acc + s.touchpoints.length, 0)
  const avgEmotion = stages.reduce((acc, s) => acc + s.emotionScore, 0) / stages.length

  const stats = [
    {
      label: 'Journey Stages',
      value: stages.length,
      icon: <BarChart3 className="w-5 h-5" />,
      color: color,
    },
    {
      label: 'Touchpoints',
      value: totalTouchpoints,
      icon: <TrendingUp className="w-5 h-5" />,
      color: '#00C4B4',
    },
    {
      label: 'Pain Points',
      value: allPainPoints.length,
      icon: <AlertCircle className="w-5 h-5" />,
      color: '#ef4444',
    },
    {
      label: 'Opportunities',
      value: allOpportunities.length,
      icon: <Lightbulb className="w-5 h-5" />,
      color: '#22c55e',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  }

  return (
    <motion.div
      className="space-y-6"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
    >
      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            variants={itemVariants}
            className="glass-card p-5 text-center group hover:border-opacity-50 transition-all duration-300"
            style={{ borderColor: `${stat.color}20` }}
            whileHover={{ scale: 1.03, borderColor: `${stat.color}40` }}
          >
            <div
              className="w-10 h-10 rounded-xl mx-auto mb-3 flex items-center justify-center"
              style={{ backgroundColor: `${stat.color}15`, color: stat.color }}
            >
              {stat.icon}
            </div>
            <motion.p
              className="text-3xl font-extrabold text-white mb-1"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.1 }}
            >
              {stat.value}
            </motion.p>
            <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* All Pain Points */}
        <motion.div variants={itemVariants} className="glass-card p-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-red-500/15 flex items-center justify-center">
              <AlertCircle className="w-4 h-4 text-red-400" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">All Pain Points</h4>
              <p className="text-xs text-slate-500">Across all journey stages</p>
            </div>
          </div>
          <div className="space-y-2 max-h-[360px] overflow-y-auto pr-2">
            {stages.map((stage) =>
              stage.painPoints.map((pp, j) => (
                <div
                  key={`${stage.id}-pp-${j}`}
                  className="flex items-start gap-3 p-2.5 rounded-lg bg-red-500/5 border border-red-500/10 hover:border-red-500/20 transition-colors"
                >
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-400 shrink-0" />
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-red-400/60">{stage.name}</span>
                    <p className="text-sm text-red-200/70 leading-relaxed">{pp}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </motion.div>

        {/* All Opportunities */}
        <motion.div variants={itemVariants} className="glass-card p-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/15 flex items-center justify-center">
              <Lightbulb className="w-4 h-4 text-emerald-400" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">All Opportunities</h4>
              <p className="text-xs text-slate-500">Across all journey stages</p>
            </div>
          </div>
          <div className="space-y-2 max-h-[360px] overflow-y-auto pr-2">
            {stages.map((stage) =>
              stage.opportunities.map((opp, j) => (
                <div
                  key={`${stage.id}-opp-${j}`}
                  className="flex items-start gap-3 p-2.5 rounded-lg bg-emerald-500/5 border border-emerald-500/10 hover:border-emerald-500/20 transition-colors"
                >
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-400/60">{stage.name}</span>
                    <p className="text-sm text-emerald-200/70 leading-relaxed">{opp}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </motion.div>
      </div>

      {/* Sentiment summary */}
      <motion.div variants={itemVariants} className="glass-card p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${color}15` }}>
            <TrendingUp className="w-4 h-4" style={{ color }} />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">Journey Sentiment Overview</h4>
            <p className="text-xs text-slate-500">Average emotional score: {avgEmotion > 0 ? '+' : ''}{avgEmotion.toFixed(2)}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex-1 h-3 rounded-full bg-surface-primary overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{
                background: `linear-gradient(90deg, #ef4444, #fbbf24, #00C4B4)`,
              }}
              initial={{ width: 0 }}
              whileInView={{ width: `${((avgEmotion + 1) / 2) * 100}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
            />
          </div>
          <span className="text-sm font-semibold" style={{ color: avgEmotion > 0.3 ? '#00C4B4' : avgEmotion > -0.3 ? '#fbbf24' : '#ef4444' }}>
            {avgEmotion > 0.3 ? 'Positive' : avgEmotion > -0.3 ? 'Mixed' : 'Challenging'}
          </span>
        </div>
        <div className="mt-4 flex gap-2 flex-wrap">
          {stages.map((stage) => (
            <div
              key={stage.id}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border"
              style={{
                backgroundColor: stage.emotionScore > 0.3 ? 'rgba(0,199,180,0.1)' : stage.emotionScore > -0.3 ? 'rgba(251,191,36,0.1)' : 'rgba(239,68,68,0.1)',
                borderColor: stage.emotionScore > 0.3 ? 'rgba(0,199,180,0.2)' : stage.emotionScore > -0.3 ? 'rgba(251,191,36,0.2)' : 'rgba(239,68,68,0.2)',
                color: stage.emotionScore > 0.3 ? '#5eead4' : stage.emotionScore > -0.3 ? '#fde68a' : '#fca5a5',
              }}
            >
              <span>{stage.emoji}</span>
              {stage.name}
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}
