import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, AlertCircle, Lightbulb, MessageSquare, Brain, Zap } from 'lucide-react'
import { type Stage } from '../data/journeyData'

interface StageCardProps {
  stage: Stage
  stageIndex: number
  totalStages: number
  color: string
  onPrev: () => void
  onNext: () => void
}

const channelClass: Record<string, string> = {
  'Web': 'channel-web',
  'Mobile': 'channel-mobile',
  'Email': 'channel-email',
  'In-Person': 'channel-in-person',
  'Phone': 'channel-phone',
}

export default function StageCard({ stage, stageIndex, totalStages, color, onPrev, onNext }: StageCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="glass-card overflow-hidden"
    >
      {/* Card header */}
      <div className="p-6 border-b border-surface-border" style={{ background: `linear-gradient(135deg, ${color}08, transparent)` }}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{stage.emoji}</span>
            <div>
              <h3 className="text-xl font-bold text-white">{stage.name}</h3>
              <p className="text-xs text-slate-400">Stage {stageIndex + 1} of {totalStages}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={onPrev}
              disabled={stageIndex === 0}
              className="p-2 rounded-lg bg-surface-card hover:bg-surface-card-hover border border-surface-border transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={onNext}
              disabled={stageIndex === totalStages - 1}
              className="p-2 rounded-lg bg-surface-card hover:bg-surface-card-hover border border-surface-border transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
        <p className="text-sm text-slate-300 leading-relaxed">{stage.description}</p>
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Touchpoints */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-3">
            <Zap className="w-4 h-4" style={{ color }} />
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Touchpoints</h4>
          </div>
          {stage.touchpoints.map((tp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card-hover p-4 space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-white">{tp.name}</span>
                <span className={`channel-badge ${channelClass[tp.channel] || 'channel-web'}`}>
                  {tp.channel}
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                <span className="text-slate-500 font-medium">Action: </span>{tp.action}
              </p>
              <div className="flex gap-3 text-xs">
                <div className="flex-1 bg-surface-primary/50 rounded-lg p-2.5">
                  <div className="flex items-center gap-1 mb-1">
                    <Brain className="w-3 h-3 text-purple-400" />
                    <span className="text-purple-400 font-medium">Thinking</span>
                  </div>
                  <p className="text-slate-400 italic leading-relaxed">"{tp.thinking}"</p>
                </div>
                <div className="flex-1 bg-surface-primary/50 rounded-lg p-2.5">
                  <div className="flex items-center gap-1 mb-1">
                    <MessageSquare className="w-3 h-3 text-blue-400" />
                    <span className="text-blue-400 font-medium">Feeling</span>
                  </div>
                  <p className="text-slate-400 italic leading-relaxed">"{tp.feeling}"</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pain Points & Opportunities */}
        <div className="space-y-6">
          {/* Pain Points */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <AlertCircle className="w-4 h-4 text-red-400" />
              <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Pain Points</h4>
            </div>
            <div className="space-y-2">
              {stage.painPoints.map((pp, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-3 p-3 rounded-xl bg-red-500/5 border border-red-500/10"
                >
                  <span className="mt-0.5 w-1.5 h-1.5 rounded-full bg-red-400 shrink-0" />
                  <span className="text-sm text-red-200/80 leading-relaxed">{pp}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Opportunities */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Lightbulb className="w-4 h-4 text-emerald-400" />
              <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Opportunities</h4>
            </div>
            <div className="space-y-2">
              {stage.opportunities.map((opp, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="flex items-start gap-3 p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/10"
                >
                  <span className="mt-0.5 w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                  <span className="text-sm text-emerald-200/80 leading-relaxed">{opp}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
