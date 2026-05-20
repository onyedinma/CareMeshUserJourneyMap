# CareMesh User Journey Map — Walkthrough

## Overview

An interactive, premium React application that visualizes the complete user journey for the **CareMesh / Diaspora Doctor Virtual Care Program (DDVCP)** — a telemedicine platform connecting Nigerian diaspora doctors with hospitals and patients in Nigeria.

> [!TIP]
> Run `npm run dev` in the project root to start the app at **http://localhost:3001/**

---

## What Was Built

### 3 Interactive Persona Journeys

| Persona | Subtitle | Stages | Color |
|---------|----------|--------|-------|
| **Diaspora Doctor** | Dr. Chukwuma — Cardiologist in London | Awareness → Onboarding → First Consultation → Regular Practice → Impact & Advocacy | Teal `#00C4B4` |
| **Nigerian Patient** | Adaeze — Mother of two in Lagos | Health Concern → Finding a Doctor → Booking → Consultation → Follow-Up & Recovery | Green `#008751` |
| **Local Hospital** | Dr. Folake — Administrator at Lagos General | Need Identification → Hospital Onboarding → First Specialist Request → Integrated Operations → Outcomes & Expansion | Blue `#003087` |

### Key Interactive Features

- **Persona Tabs** — Switch between 3 user types with animated tab transitions
- **Emotion Curve** — Animated SVG graph showing sentiment across journey stages
- **Journey Timeline** — Clickable stage nodes with animated progress bar
- **Stage Cards** — Detailed touchpoints with channel badges, thinking/feeling quotes, pain points, and opportunities
- **Empathy Map** — 4-quadrant (Says/Thinks/Does/Feels) visualization per persona
- **Insights Summary** — Aggregated stats, pain points, opportunities, and sentiment overview

---

## Files Created

### Configuration
- [package.json](../package.json) — React 18, Framer Motion, Lucide, Tailwind
- [vite.config.ts](../vite.config.ts) — Vite dev server on port 3001
- [tsconfig.json](../tsconfig.json) — TypeScript config
- [tailwind.config.js](../tailwind.config.js) — CareMesh brand colors & custom animations
- [postcss.config.js](../postcss.config.js) — PostCSS for Tailwind
- [index.html](../index.html) — Entry HTML with Inter font & SEO meta

### Source Files
- [main.tsx](../src/main.tsx) — React entry point
- [App.tsx](../src/App.tsx) — Main app shell with section layout
- [index.css](../src/index.css) — Global styles, glassmorphism, channel badges

### Data
- [journeyData.ts](../src/data/journeyData.ts) — Complete journey data for all 3 personas (15 stages, 50+ touchpoints, 45 pain points, 45 opportunities, 3 empathy maps)

### Components
- [HeroHeader.tsx](../src/components/HeroHeader.tsx) — Branding + animated persona selector tabs
- [EmotionCurve.tsx](../src/components/EmotionCurve.tsx) — SVG emotion graph with animated curve drawing
- [JourneyTimeline.tsx](../src/components/JourneyTimeline.tsx) — Horizontal timeline with progress bar
- [StageCard.tsx](../src/components/StageCard.tsx) — Detailed stage view with touchpoints & insights
- [EmpathyMap.tsx](../src/components/EmpathyMap.tsx) — 4-quadrant empathy visualization
- [InsightsSummary.tsx](../src/components/InsightsSummary.tsx) — Aggregated stats & sentiment overview

---

## Design Details

- **Dark mode** with deep charcoal backgrounds and glowing accent colors
- **Glassmorphism** cards with backdrop blur and gradient borders
- **Framer Motion** animations throughout (tab switching, stage transitions, staggered reveals)
- **CareMesh brand palette**: Deep Blue `#003087`, Nigerian Green `#008751`, Teal `#00C4B4`, Warm Orange `#FF6B00`
- **Inter font** from Google Fonts
- **Responsive** layout for desktop and tablet

## How to Use

1. Run `npm run dev` in the project root
2. Open **http://localhost:3001/** in your browser
3. Click the **persona tabs** at the top to switch between Diaspora Doctor, Nigerian Patient, and Local Hospital
4. Scroll to the **Emotion Curve** to see how sentiment changes across the journey
5. Click **stage nodes** on the timeline to explore each stage's touchpoints, pain points, and opportunities
6. View the **Empathy Map** for the selected persona's Says/Thinks/Does/Feels
7. Check the **Key Insights** section for aggregated analysis
