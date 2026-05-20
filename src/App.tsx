import { useState } from 'react'
import { type Persona, personaData, personas } from './data/journeyData'
import HeroHeader from './components/HeroHeader'
import JourneyTimeline from './components/JourneyTimeline'
import EmotionCurve from './components/EmotionCurve'
import EmpathyMap from './components/EmpathyMap'
import InsightsSummary from './components/InsightsSummary'

export default function App() {
  const [activePersona, setActivePersona] = useState<Persona>('diaspora-doctor')
  const [activeStage, setActiveStage] = useState<number>(0)
  const data = personaData[activePersona]

  const handlePersonaChange = (persona: Persona) => {
    setActivePersona(persona)
    setActiveStage(0)
  }

  return (
    <div className="min-h-screen bg-surface-primary bg-noise relative">
      {/* Background gradient orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full opacity-[0.07] blur-[100px] transition-colors duration-1000"
          style={{ backgroundColor: data.color }}
        />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-brand-deep-blue opacity-[0.08] blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-brand-warm-orange opacity-[0.03] blur-[120px]" />
      </div>

      <div className="relative z-10">
        <HeroHeader
          activePersona={activePersona}
          onPersonaChange={handlePersonaChange}
          personas={personas}
          personaData={personaData}
        />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          {/* Emotion Curve */}
          <section id="emotion-curve" className="mb-16">
            <h2 className="text-2xl font-bold mb-2 gradient-text">Emotional Journey</h2>
            <p className="text-slate-400 text-sm mb-6">How {data.name.toLowerCase()} feels at each stage of their CareMesh experience</p>
            <div className="glass-card p-6">
              <EmotionCurve stages={data.stages} color={data.color} />
            </div>
          </section>

          {/* Journey Timeline */}
          <section id="journey-timeline" className="mb-16">
            <h2 className="text-2xl font-bold mb-2 gradient-text">Journey Stages</h2>
            <p className="text-slate-400 text-sm mb-6">Click each stage to explore touchpoints, pain points, and opportunities</p>
            <JourneyTimeline
              stages={data.stages}
              activeStage={activeStage}
              onStageChange={setActiveStage}
              color={data.color}
            />
          </section>

          {/* Empathy Map */}
          <section id="empathy-map" className="mb-16">
            <h2 className="text-2xl font-bold mb-2 gradient-text">Empathy Map</h2>
            <p className="text-slate-400 text-sm mb-6">Understanding what {data.subtitle.split('—')[0].trim()} says, thinks, does, and feels</p>
            <EmpathyMap empathyMap={data.empathyMap} color={data.color} personaName={data.name} />
          </section>

          {/* Insights Summary */}
          <section id="insights-summary" className="mb-8">
            <h2 className="text-2xl font-bold mb-2 gradient-text">Key Insights</h2>
            <p className="text-slate-400 text-sm mb-6">Aggregated pain points and opportunities across all journey stages</p>
            <InsightsSummary stages={data.stages} color={data.color} />
          </section>
        </main>

        {/* Footer */}
        <footer className="border-t border-surface-border py-8 text-center">
          <p className="text-slate-500 text-sm">
            CareMesh User Journey Map — Diaspora Doctor Virtual Care Program
          </p>
          <p className="text-slate-600 text-xs mt-1">
            Expertise Without Borders
          </p>
        </footer>
      </div>
    </div>
  )
}
