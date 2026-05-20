import { motion } from 'framer-motion'
import { MessageCircle, Brain, Hand, Heart } from 'lucide-react'

interface EmpathyMapProps {
  empathyMap: {
    says: string[]
    thinks: string[]
    does: string[]
    feels: string[]
  }
  color: string
  personaName: string
}

const quadrants = [
  {
    key: 'says' as const,
    label: 'Says',
    icon: <MessageCircle className="w-5 h-5" />,
    gradient: 'from-blue-500/10 to-blue-600/5',
    border: 'border-blue-500/20',
    iconColor: 'text-blue-400',
    dotColor: 'bg-blue-400',
  },
  {
    key: 'thinks' as const,
    label: 'Thinks',
    icon: <Brain className="w-5 h-5" />,
    gradient: 'from-purple-500/10 to-purple-600/5',
    border: 'border-purple-500/20',
    iconColor: 'text-purple-400',
    dotColor: 'bg-purple-400',
  },
  {
    key: 'does' as const,
    label: 'Does',
    icon: <Hand className="w-5 h-5" />,
    gradient: 'from-amber-500/10 to-amber-600/5',
    border: 'border-amber-500/20',
    iconColor: 'text-amber-400',
    dotColor: 'bg-amber-400',
  },
  {
    key: 'feels' as const,
    label: 'Feels',
    icon: <Heart className="w-5 h-5" />,
    gradient: 'from-rose-500/10 to-rose-600/5',
    border: 'border-rose-500/20',
    iconColor: 'text-rose-400',
    dotColor: 'bg-rose-400',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9, y: 20 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
}

export default function EmpathyMap({ empathyMap, color, personaName }: EmpathyMapProps) {
  return (
    <motion.div
      className="grid grid-cols-1 md:grid-cols-2 gap-4"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
    >
      {quadrants.map((q) => (
        <motion.div
          key={q.key}
          variants={itemVariants}
          className={`empathy-quadrant bg-gradient-to-br ${q.gradient} border ${q.border} backdrop-blur-sm`}
        >
          <div className="flex items-center gap-2 mb-4">
            <span className={q.iconColor}>{q.icon}</span>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">{q.label}</h4>
          </div>
          <ul className="space-y-3">
            {empathyMap[q.key].map((item, i) => (
              <motion.li
                key={i}
                className="flex items-start gap-2.5"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.08 }}
              >
                <span className={`mt-1.5 w-1.5 h-1.5 rounded-full ${q.dotColor} shrink-0`} />
                <span className="text-sm text-slate-300 leading-relaxed">{item}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      ))}

      {/* Center persona label */}
      <div className="hidden md:flex absolute inset-0 items-center justify-center pointer-events-none">
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center text-xs font-bold text-white border-2"
          style={{ backgroundColor: `${color}20`, borderColor: `${color}60` }}
        >
          {personaName.split(' ').map(w => w[0]).join('')}
        </div>
      </div>
    </motion.div>
  )
}
