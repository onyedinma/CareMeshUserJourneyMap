# CareMesh User Journey Map — Interactive React Application

Build a stunning, interactive User Journey Map for the **Diaspora Doctor Virtual Care Program (DDVCP / CareMesh)** — a telemedicine platform connecting Nigerian diaspora doctors abroad with hospitals and patients in Nigeria.

## Project Understanding

CareMesh has **3 distinct user personas** with different journeys through the platform:

| Persona | Description | Key Pages |
|---------|-------------|-----------|
| **Diaspora Doctor** | Nigerian doctors abroad providing virtual care | Onboarding → Dashboard → Consultation Room → EHR → Mentorship → Incentives → Impact |
| **Nigerian Patient** | Patients in Nigeria seeking specialist care | Landing → Patient Home → Appointments → Consultation Room → EHR |
| **Local Hospital/Doctor** | Doctors and admins in Nigerian hospitals | Landing → Hospital Dashboard → Request Specialist → Consultation Room → EHR |

## Proposed Changes

### Tech Stack (matches CareMesh main project)
- **React 19** + **Vite** + **TypeScript**
- **Tailwind CSS v3** for styling
- **Lucide React** for icons
- **Framer Motion** for animations
- CareMesh brand colors: Deep Blue `#003087`, Nigerian Green `#008751`, Teal `#00C4B4`, Warm Orange `#FF6B00`

---

### Project Setup

#### [NEW] Standard Vite + React + TS + Tailwind project
Initialize in `c:\Users\onyed\Documents\Coding\CareMeshUserJourneyMap` using `npx create-vite` with React + TypeScript template. Install Tailwind CSS, Framer Motion, and Lucide React.

---

### Data Layer

#### [NEW] [journeyData.ts](../src/data/journeyData.ts)
Complete journey map data for all 3 personas with:
- **Stages** (Awareness → Onboarding → Active Use → Retention → Advocacy)
- **Touchpoints** at each stage (mapped to actual CareMesh pages)
- **User actions** (what they do)
- **Emotions** (😊😐😟 with sentiment scores for the emotion curve)
- **Pain points** (frustrations, blockers)
- **Opportunities** (improvements, features)
- **Channels** (web, mobile, email, phone)

---

### Components

#### [NEW] [App.tsx](../src/App.tsx)
Main app shell with persona selector header and journey map layout.

#### [NEW] [HeroHeader.tsx](../src/components/HeroHeader.tsx)
Premium hero section with:
- CareMesh branding and gradient title
- Animated persona selector tabs (3 personas)
- Subtitle with context about the selected persona

#### [NEW] [JourneyTimeline.tsx](../src/components/JourneyTimeline.tsx)
The core horizontal timeline component:
- Animated connecting line with gradient
- Stage nodes with icons and labels
- Click-to-expand stage details
- Smooth scroll navigation

#### [NEW] [StageCard.tsx](../src/components/StageCard.tsx)
Expandable card for each journey stage showing:
- Stage name + icon + emotion indicator
- Touchpoints list with channel badges
- User actions
- Thinking/feeling quotes
- Pain points (red-flagged)
- Opportunities (green-highlighted)

#### [NEW] [EmotionCurve.tsx](../src/components/EmotionCurve.tsx)
SVG-based animated emotion curve graph:
- Plots user sentiment across journey stages
- Color-coded (green for positive, red for negative)
- Animated on scroll with gradient fill
- Emoji markers at key points

#### [NEW] [TouchpointDetail.tsx](../src/components/TouchpointDetail.tsx)
Modal/panel for detailed touchpoint info:
- Channel badges (Web, Mobile, In-Person)
- Actions, thoughts, feelings
- Pain points and opportunities
- Related CareMesh page reference

#### [NEW] [EmpathyMap.tsx](../src/components/EmpathyMap.tsx)
Visual 4-quadrant empathy map for selected persona:
- Says / Thinks / Does / Feels
- Animated on reveal
- Populated from journey data

#### [NEW] [InsightsSummary.tsx](../src/components/InsightsSummary.tsx)
Bottom summary section with:
- Key pain points aggregated across stages
- Top opportunities
- Recommended next steps
- Animated stat cards

---

### Styling

#### [NEW] [index.css](../src/index.css)
- Tailwind directives + custom CSS
- CareMesh brand color variables
- Custom animations (fade-in, slide-up, pulse-glow)
- Glassmorphism utilities
- Dark mode by default with premium aesthetics

---

## Design Vision

- **Dark mode** with deep blue/charcoal backgrounds and glowing accent colors
- **Glassmorphism** cards with subtle blur and border effects
- **Smooth animations** using Framer Motion (stage reveals, card expansions, emotion curve drawing)
- **Interactive** — click personas to switch, click stages to expand, hover for details
- **Responsive** — works on desktop and tablet
- **Premium medical-tech** feel matching CareMesh's brand identity

## Verification Plan

### Automated Tests
- Run `npm run dev` and verify the app loads correctly
- Verify all 3 persona journeys render with correct data
- Verify animations and interactions work smoothly

### Manual Verification
- Visual inspection of the premium design
- Test persona switching, stage expansion, and detail modals
