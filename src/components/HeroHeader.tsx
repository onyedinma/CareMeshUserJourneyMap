import { motion } from 'framer-motion'
import { Stethoscope, HeartPulse, Building2 } from 'lucide-react'
import { type Persona, type PersonaData } from '../data/journeyData'

interface HeroHeaderProps {
  activePersona: Persona
  onPersonaChange: (persona: Persona) => void
  personas: Persona[]
  personaData: Record<Persona, PersonaData>
}

const personaIcons: Record<Persona, React.ReactNode> = {
  'diaspora-doctor': <Stethoscope className="w-5 h-5" />,
  'nigerian-patient': <HeartPulse className="w-5 h-5" />,
  'local-hospital': <Building2 className="w-5 h-5" />,
}

export default function HeroHeader({ activePersona, onPersonaChange, personas, personaData }: HeroHeaderProps) {
  const data = personaData[activePersona]

  return (
    <header className="relative overflow-hidden pt-8 pb-12 px-4 sm:px-6 lg:px-8">
      {/* Top bar */}
      <div className="max-w-7xl mx-auto mb-10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-teal to-brand-nigerian-green flex items-center justify-center">
            <Stethoscope className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white tracking-tight">CareMesh</h1>
            <p className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-medium">Journey Map</p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500">
          <span className="w-2 h-2 rounded-full bg-brand-teal animate-pulse" />
          Interactive Experience
        </div>
      </div>

      {/* Hero content */}
      <div className="max-w-7xl mx-auto text-center mb-10">
        <motion.div
          key={activePersona}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.25em] mb-4" style={{ color: data.color }}>
            User Journey Map
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-4 tracking-tight">
            {data.name}
          </h2>
          <p className="text-lg sm:text-xl text-slate-300 font-medium mb-2">
            {data.subtitle}
          </p>
          <p className="text-sm text-slate-400 max-w-2xl mx-auto leading-relaxed">
            {data.description}
          </p>
        </motion.div>
      </div>

      {/* Persona selector tabs */}
      <div className="max-w-xl mx-auto">
        <div className="glass-card p-1.5 flex gap-1">
          {personas.map((persona) => {
            const pData = personaData[persona]
            const isActive = persona === activePersona
            return (
              <button
                key={persona}
                onClick={() => onPersonaChange(persona)}
                className={`
                  flex-1 relative flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-medium transition-all duration-300
                  ${isActive
                    ? 'text-white shadow-lg'
                    : 'text-slate-400 hover:text-slate-200'
                  }
                `}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 rounded-xl"
                    style={{ backgroundColor: `${pData.color}20`, border: `1px solid ${pData.color}40` }}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  {personaIcons[persona]}
                  <span className="hidden sm:inline">{pData.name}</span>
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </header>
  )
}
