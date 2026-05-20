import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Eye, UserPlus, Video, CalendarCheck, Trophy,
  HeartPulse, Search, Calendar, ShieldCheck,
  AlertTriangle, Settings, PhoneCall, Activity, TrendingUp,
  MapPin, ChevronDown, ChevronUp, Zap, AlertCircle, Lightbulb,
  MessageSquare
} from 'lucide-react'
import { type Stage } from '../data/journeyData'
import StageCard from './StageCard'

interface JourneyTimelineProps {
  stages: Stage[]
  activeStage: number
  onStageChange: (index: number) => void
  color: string
}

const iconMap: Record<string, React.ReactNode> = {
  'eye': <Eye className="w-5 h-5" />,
  'user-plus': <UserPlus className="w-5 h-5" />,
  'video': <Video className="w-5 h-5" />,
  'calendar-check': <CalendarCheck className="w-5 h-5" />,
  'trophy': <Trophy className="w-5 h-5" />,
  'heart-pulse': <HeartPulse className="w-5 h-5" />,
  'search': <Search className="w-5 h-5" />,
  'calendar': <Calendar className="w-5 h-5" />,
  'shield-check': <ShieldCheck className="w-5 h-5" />,
  'alert-triangle': <AlertTriangle className="w-5 h-5" />,
  'settings': <Settings className="w-5 h-5" />,
  'phone-call': <PhoneCall className="w-5 h-5" />,
  'activity': <Activity className="w-5 h-5" />,
  'trending-up': <TrendingUp className="w-5 h-5" />,
}

export default function JourneyTimeline({ stages, activeStage, onStageChange, color }: JourneyTimelineProps) {
  return (
    <div className="space-y-6">
      {/* Timeline bar */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between relative">
          {/* Connecting line */}
          <div className="absolute top-7 left-0 right-0 h-[3px] mx-10">
            <div className="w-full h-full rounded-full bg-surface-border" />
            <motion.div
              className="absolute top-0 left-0 h-full rounded-full"
              style={{ backgroundColor: color }}
              initial={{ width: '0%' }}
              animate={{ width: `${(activeStage / (stages.length - 1)) * 100}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
          </div>

          {/* Stage nodes */}
          {stages.map((stage, i) => {
            const isActive = i === activeStage
            const isPast = i < activeStage

            return (
              <button
                key={stage.id}
                onClick={() => onStageChange(i)}
                className="relative z-10 flex flex-col items-center gap-2 group"
              >
                <motion.div
                  className="stage-node"
                  style={{
                    backgroundColor: isActive ? color : isPast ? `${color}40` : '#1a2035',
                    border: `2px solid ${isActive ? color : isPast ? color : '#2a3550'}`,
                  }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  animate={isActive ? { boxShadow: `0 0 20px ${color}40` } : { boxShadow: 'none' }}
                >
                  <span className={isActive || isPast ? 'text-white' : 'text-slate-500'}>
                    {iconMap[stage.icon] || <MapPin className="w-5 h-5" />}
                  </span>
                </motion.div>
                <span className={`text-xs font-medium transition-colors max-w-[80px] text-center leading-tight ${
                  isActive ? 'text-white' : 'text-slate-500 group-hover:text-slate-300'
                }`}>
                  {stage.name}
                </span>
                {isActive && (
                  <motion.span
                    className="text-lg"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 500 }}
                  >
                    {stage.emoji}
                  </motion.span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Active stage card */}
      <AnimatePresence mode="wait">
        <StageCard
          key={stages[activeStage].id}
          stage={stages[activeStage]}
          stageIndex={activeStage}
          totalStages={stages.length}
          color={color}
          onPrev={() => onStageChange(Math.max(0, activeStage - 1))}
          onNext={() => onStageChange(Math.min(stages.length - 1, activeStage + 1))}
        />
      </AnimatePresence>
    </div>
  )
}
