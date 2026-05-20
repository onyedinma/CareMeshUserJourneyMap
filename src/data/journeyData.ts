export type Persona = 'diaspora-doctor' | 'nigerian-patient' | 'local-hospital';

export interface Touchpoint {
  name: string;
  channel: 'Web' | 'Mobile' | 'Email' | 'In-Person' | 'Phone';
  action: string;
  thinking: string;
  feeling: string;
}

export interface Stage {
  id: string;
  name: string;
  icon: string;
  emotion: 'positive' | 'neutral' | 'negative';
  emotionScore: number; // -1 to 1
  emoji: string;
  description: string;
  touchpoints: Touchpoint[];
  painPoints: string[];
  opportunities: string[];
}

export interface PersonaData {
  id: Persona;
  name: string;
  subtitle: string;
  description: string;
  icon: string;
  color: string;
  empathyMap: {
    says: string[];
    thinks: string[];
    does: string[];
    feels: string[];
  };
  stages: Stage[];
}

export const personaData: Record<Persona, PersonaData> = {
  'diaspora-doctor': {
    id: 'diaspora-doctor',
    name: 'Diaspora Doctor',
    subtitle: 'Dr. Chukwuma — Cardiologist in London',
    description: 'Nigerian doctors abroad who want to give back by providing virtual consultations, mentorship, and specialist care to patients and hospitals back home.',
    icon: 'stethoscope',
    color: '#00C4B4',
    empathyMap: {
      says: [
        '"I want to help patients back home but distance makes it hard."',
        '"The platform needs to be secure — I\'m putting my license on the line."',
        '"I wish the scheduling was more flexible for my timezone."',
        '"Mentoring junior doctors is incredibly fulfilling."',
      ],
      thinks: [
        'Will the connection quality be reliable enough for consultations?',
        'How does this fit with my UK practice schedule?',
        'Am I making a real impact or just a token gesture?',
        'Will my credentials be properly verified and respected?',
      ],
      does: [
        'Reviews patient EHR before consultations',
        'Sets availability around UK practice hours',
        'Annotates medical images during video calls',
        'Tracks impact metrics and CME credits',
      ],
      feels: [
        'Pride in contributing to Nigerian healthcare',
        'Frustration with connectivity issues during calls',
        'Motivation from seeing patient outcomes improve',
        'Anxiety about regulatory compliance across borders',
      ],
    },
    stages: [
      {
        id: 'dd-awareness',
        name: 'Awareness',
        icon: 'eye',
        emotion: 'neutral',
        emotionScore: 0.2,
        emoji: '🤔',
        description: 'Doctor discovers DDVCP through diaspora networks, medical conferences, or social media.',
        touchpoints: [
          { name: 'Landing Page', channel: 'Web', action: 'Visits caremesh.com from a shared link', thinking: 'Is this legitimate? Can I really help from abroad?', feeling: 'Curious but cautious' },
          { name: 'Social Media', channel: 'Mobile', action: 'Sees success stories from other diaspora doctors', thinking: 'Other doctors I know are doing this...', feeling: 'Intrigued and hopeful' },
          { name: 'Conference Talk', channel: 'In-Person', action: 'Attends a diaspora health summit presentation', thinking: 'This could be a structured way to give back', feeling: 'Inspired' },
        ],
        painPoints: ['Skepticism about platform legitimacy', 'Unclear how it works with existing practice', 'Concerns about data security'],
        opportunities: ['Showcase verified doctor testimonials', 'Clear value proposition on landing page', 'Partnership badges with Nigerian medical bodies'],
      },
      {
        id: 'dd-onboarding',
        name: 'Onboarding',
        icon: 'user-plus',
        emotion: 'neutral',
        emotionScore: -0.1,
        emoji: '📝',
        description: '5-step registration: welcome, role verification, license upload, availability & timezone, incentives preview.',
        touchpoints: [
          { name: 'Welcome Screen', channel: 'Web', action: 'Starts registration process', thinking: 'Let me see what\'s involved', feeling: 'Optimistic' },
          { name: 'License Upload', channel: 'Web', action: 'Uploads medical license and credentials', thinking: 'I hope verification is fast', feeling: 'Slightly anxious about wait time' },
          { name: 'Availability Setup', channel: 'Web', action: 'Sets timezone and available hours', thinking: 'Can I sync this with my main calendar?', feeling: 'Wanting flexibility' },
          { name: 'Verification Email', channel: 'Email', action: 'Receives credential verification status', thinking: 'Finally, I\'m approved!', feeling: 'Relieved and ready' },
        ],
        painPoints: ['Credential verification takes too long', 'Timezone setup is confusing', 'No calendar integration with existing tools'],
        opportunities: ['Faster AI-powered credential verification', 'Google/Outlook calendar sync', 'Progress indicator showing verification status'],
      },
      {
        id: 'dd-first-use',
        name: 'First Consultation',
        icon: 'video',
        emotion: 'positive',
        emotionScore: 0.5,
        emoji: '😊',
        description: 'Doctor conducts their first virtual consultation with a patient or hospital in Nigeria.',
        touchpoints: [
          { name: 'Doctor Dashboard', channel: 'Web', action: 'Reviews upcoming session and patient EHR', thinking: 'Good, I can see the patient history beforehand', feeling: 'Prepared and professional' },
          { name: 'Video Consultation Room', channel: 'Web', action: 'Conducts live video call with patient', thinking: 'The image annotation tool is impressive', feeling: 'Engaged and focused' },
          { name: 'Post-Call Notes', channel: 'Web', action: 'Documents consultation notes and recommendations', thinking: 'This EHR system is well-organized', feeling: 'Satisfied with the workflow' },
        ],
        painPoints: ['Bandwidth issues on the Nigerian side', 'Unfamiliar with annotation tools', 'First-call nervousness'],
        opportunities: ['Pre-call tech check and tutorial', 'Low-bandwidth mode auto-detection', 'Guided first-consultation walkthrough'],
      },
      {
        id: 'dd-active-use',
        name: 'Regular Practice',
        icon: 'calendar-check',
        emotion: 'positive',
        emotionScore: 0.8,
        emoji: '💪',
        description: 'Doctor settles into a regular rhythm of consultations, mentorship, and case reviews.',
        touchpoints: [
          { name: 'Dashboard', channel: 'Web', action: 'Checks stats: patients helped, earnings, CME credits', thinking: 'I\'m really making a difference', feeling: 'Proud and motivated' },
          { name: 'Mentorship Dashboard', channel: 'Web', action: 'Reviews mentee cases and schedules teaching sessions', thinking: 'These junior doctors are growing so fast', feeling: 'Fulfilled' },
          { name: 'Appointments', channel: 'Web', action: 'Manages scheduled and on-demand consultations', thinking: 'The scheduling is getting smoother', feeling: 'Confident' },
          { name: 'Incentives Center', channel: 'Web', action: 'Tracks earnings, CME credits, tax incentives', thinking: 'Good to see the financial transparency', feeling: 'Valued' },
        ],
        painPoints: ['Scheduling conflicts with main practice', 'Payout processing delays', 'Repetitive admin tasks'],
        opportunities: ['Smart scheduling to avoid conflicts', 'Instant payouts via mobile money', 'AI-assisted note generation'],
      },
      {
        id: 'dd-impact',
        name: 'Impact & Advocacy',
        icon: 'trophy',
        emotion: 'positive',
        emotionScore: 1.0,
        emoji: '🌟',
        description: 'Doctor sees their cumulative impact and becomes an advocate for the platform.',
        touchpoints: [
          { name: 'Impact Dashboard', channel: 'Web', action: 'Views total patients helped, outcomes improved', thinking: 'This is the legacy I wanted to build', feeling: 'Deeply proud' },
          { name: 'Recognition & Awards', channel: 'Web', action: 'Earns badges, leaderboard position, testimonials', thinking: 'My peers can see my contributions', feeling: 'Recognized and honored' },
          { name: 'Referral', channel: 'Email', action: 'Invites other diaspora doctors to join', thinking: 'My colleagues should see this', feeling: 'Evangelistic' },
        ],
        painPoints: ['Impact metrics could be more granular', 'Difficulty sharing achievements on LinkedIn', 'Want to see long-term patient outcomes'],
        opportunities: ['Patient outcome tracking over time', 'Social media sharing integration', 'Annual impact report generation'],
      },
    ],
  },

  'nigerian-patient': {
    id: 'nigerian-patient',
    name: 'Nigerian Patient',
    subtitle: 'Adaeze — Mother of two in Lagos',
    description: 'Patients in Nigeria who need access to specialist care that may not be available locally, seeking quality consultations from diaspora doctors.',
    icon: 'heart-pulse',
    color: '#008751',
    empathyMap: {
      says: [
        '"I need a specialist but the ones nearby have month-long waitlists."',
        '"Is this doctor really qualified? They\'re calling from abroad."',
        '"The app needs to work on my phone data — WiFi is not always available."',
        '"I feel more confident about my diagnosis after talking to a specialist."',
      ],
      thinks: [
        'Can I trust a doctor I\'ve never met in person?',
        'Will this cost more than going to a local hospital?',
        'My phone data is limited — will this eat it all up?',
        'I hope they understand our local health challenges.',
      ],
      does: [
        'Searches for available specialists by condition',
        'Reads doctor profiles and patient reviews',
        'Prepares list of symptoms before the call',
        'Shares consultation notes with local doctor',
      ],
      feels: [
        'Anxious about the medical condition',
        'Hopeful that specialist care can help',
        'Frustrated by limited local options',
        'Relieved after getting expert opinion',
      ],
    },
    stages: [
      {
        id: 'np-awareness',
        name: 'Health Concern',
        icon: 'heart-pulse',
        emotion: 'negative',
        emotionScore: -0.6,
        emoji: '😟',
        description: 'Patient develops a health concern and realizes local specialist care is limited or inaccessible.',
        touchpoints: [
          { name: 'Local Hospital Visit', channel: 'In-Person', action: 'Told they need a specialist not available locally', thinking: 'Where do I find a cardiologist nearby?', feeling: 'Worried and helpless' },
          { name: 'Word of Mouth', channel: 'Phone', action: 'Friend recommends CareMesh app', thinking: 'A doctor abroad? Is that really possible?', feeling: 'Skeptical but desperate' },
          { name: 'App Store', channel: 'Mobile', action: 'Downloads the CareMesh patient app', thinking: 'Let me see what this is about', feeling: 'Cautiously hopeful' },
        ],
        painPoints: ['Fear of telemedicine — never done it before', 'Low trust in online medical services', 'Worried about cost'],
        opportunities: ['Simple, reassuring app onboarding', 'Cost transparency upfront', 'Testimonials from similar patients'],
      },
      {
        id: 'np-discovery',
        name: 'Finding a Doctor',
        icon: 'search',
        emotion: 'neutral',
        emotionScore: 0.0,
        emoji: '🔍',
        description: 'Patient browses available specialists, filters by condition, reads profiles and reviews.',
        touchpoints: [
          { name: 'Patient Home', channel: 'Mobile', action: 'Sees "Talk to a Doctor Now" prominent button', thinking: 'This looks simple enough', feeling: 'Encouraged by the simple UI' },
          { name: 'Specialist Search', channel: 'Mobile', action: 'Filters by specialty, language, and availability', thinking: 'I need a Yoruba-speaking cardiologist', feeling: 'Engaged in search' },
          { name: 'Doctor Profile', channel: 'Mobile', action: 'Reads credentials, experience, and ratings', thinking: 'This doctor trained at a top UK hospital', feeling: 'Growing trust' },
        ],
        painPoints: ['Too many options can be overwhelming', 'Not sure which specialty matches their condition', 'Language preference not always available'],
        opportunities: ['Symptom-based doctor matching', 'AI triage to suggest right specialty', 'Clear language and availability indicators'],
      },
      {
        id: 'np-booking',
        name: 'Booking',
        icon: 'calendar',
        emotion: 'neutral',
        emotionScore: 0.3,
        emoji: '📅',
        description: 'Patient books a consultation — either scheduled or on-demand.',
        touchpoints: [
          { name: 'Appointment Booking', channel: 'Mobile', action: 'Selects date, time, and consultation type', thinking: 'The evening slot works for me', feeling: 'Organized and in control' },
          { name: 'Payment', channel: 'Mobile', action: 'Pays via mobile money or card', thinking: 'It\'s actually affordable', feeling: 'Relieved about cost' },
          { name: 'Confirmation SMS', channel: 'Phone', action: 'Receives booking confirmation and prep instructions', thinking: 'Good, they\'ll remind me', feeling: 'Reassured' },
        ],
        painPoints: ['Payment options limited in some regions', 'No reminder system for the appointment', 'Unclear what to prepare before the call'],
        opportunities: ['Multiple payment methods (mobile money, USSD)', 'Pre-appointment checklist sent via SMS', 'Automated reminders in local languages'],
      },
      {
        id: 'np-consultation',
        name: 'Consultation',
        icon: 'video',
        emotion: 'positive',
        emotionScore: 0.7,
        emoji: '😊',
        description: 'Patient has the video consultation with the diaspora specialist.',
        touchpoints: [
          { name: 'Pre-Call Check', channel: 'Mobile', action: 'App tests connection quality before call', thinking: 'Okay, my connection is good enough', feeling: 'Nervous but ready' },
          { name: 'Video Call', channel: 'Mobile', action: 'Speaks with the specialist face-to-face', thinking: 'They really understand my situation', feeling: 'Heard and cared for' },
          { name: 'Prescription & Notes', channel: 'Mobile', action: 'Receives digital prescription and care plan', thinking: 'I can show this to my local pharmacist', feeling: 'Empowered with information' },
        ],
        painPoints: ['Connection drops during the call', 'Difficulty explaining symptoms without physical examination', 'Small phone screen makes it hard to see annotations'],
        opportunities: ['Auto-reconnect and call recovery', 'Symptom visual aids and body diagrams', 'Share screen to local hospital for follow-up'],
      },
      {
        id: 'np-followup',
        name: 'Follow-Up & Recovery',
        icon: 'shield-check',
        emotion: 'positive',
        emotionScore: 0.9,
        emoji: '🙏',
        description: 'Patient follows the care plan, gets medication, and tracks recovery.',
        touchpoints: [
          { name: 'Health Records', channel: 'Mobile', action: 'Reviews consultation summary and prescriptions', thinking: 'Everything is documented clearly', feeling: 'Organized about their health' },
          { name: 'Medication Reminders', channel: 'Mobile', action: 'Gets notifications for medication schedule', thinking: 'This app really looks after me', feeling: 'Supported' },
          { name: 'Follow-Up Booking', channel: 'Mobile', action: 'Books a follow-up consultation', thinking: 'I\'m feeling better, but want to confirm', feeling: 'Proactive about health' },
          { name: 'Share with Local Doctor', channel: 'In-Person', action: 'Shows consultation notes to local GP', thinking: 'Now my local doctor knows what the specialist said', feeling: 'Confident in continuity of care' },
        ],
        painPoints: ['No integration with local pharmacy systems', 'Follow-up costs add up', 'Local doctor may not trust remote consultation notes'],
        opportunities: ['E-prescription delivery to local pharmacies', 'Follow-up bundle pricing', 'Verified consultation certificates for local doctors'],
      },
    ],
  },

  'local-hospital': {
    id: 'local-hospital',
    name: 'Local Hospital',
    subtitle: 'Dr. Folake — Administrator at Lagos General',
    description: 'Doctors and administrators at Nigerian hospitals who need to request specialist support from diaspora doctors for complex cases.',
    icon: 'building-2',
    color: '#003087',
    empathyMap: {
      says: [
        '"We don\'t have a neurologist on staff — we need remote specialist support."',
        '"The diaspora doctors are well-trained, but I need to verify that."',
        '"Integration with our existing systems is critical."',
        '"Patient queue management is already chaotic — this needs to help, not add complexity."',
      ],
      thinks: [
        'Will this actually reduce our specialist referral backlog?',
        'How will this work with our existing patient management system?',
        'Will the diaspora doctors understand our resource constraints?',
        'Can we afford this service alongside our operating costs?',
      ],
      does: [
        'Reviews patient cases that need specialist input',
        'Requests diaspora specialist consultations',
        'Manages patient queue and prioritizes urgent cases',
        'Tracks hospital usage statistics and outcomes',
      ],
      feels: [
        'Overwhelmed by patient volume vs. specialist availability',
        'Hopeful that remote specialists can fill gaps',
        'Protective of hospital reputation and patient safety',
        'Relieved when complex cases get expert second opinions',
      ],
    },
    stages: [
      {
        id: 'lh-awareness',
        name: 'Need Identification',
        icon: 'alert-triangle',
        emotion: 'negative',
        emotionScore: -0.5,
        emoji: '⚠️',
        description: 'Hospital identifies a specialist gap — patients need care that staff cannot provide.',
        touchpoints: [
          { name: 'Patient Case Review', channel: 'In-Person', action: 'Identifies complex case requiring specialist', thinking: 'We don\'t have anyone who can handle this', feeling: 'Frustrated by limitations' },
          { name: 'Platform Introduction', channel: 'Email', action: 'Receives info about CareMesh from hospital network', thinking: 'This could solve our specialist shortage', feeling: 'Interested but cautious' },
          { name: 'Landing Page', channel: 'Web', action: 'Reviews platform capabilities and security certifications', thinking: 'The security and compliance look solid', feeling: 'Building trust' },
        ],
        painPoints: ['Skepticism about remote consultations for serious cases', 'Concern about liability and regulatory compliance', 'IT infrastructure may not support video calls'],
        opportunities: ['Hospital-specific onboarding with compliance documentation', 'IT infrastructure assessment and support', 'Pilot program with limited commitment'],
      },
      {
        id: 'lh-onboarding',
        name: 'Hospital Onboarding',
        icon: 'settings',
        emotion: 'neutral',
        emotionScore: -0.1,
        emoji: '⚙️',
        description: 'Hospital admin sets up the platform, configures departments, and trains staff.',
        touchpoints: [
          { name: 'Admin Setup', channel: 'Web', action: 'Configures hospital profile and departments', thinking: 'Let me set up the departments that need this most', feeling: 'Methodical' },
          { name: 'Staff Training', channel: 'In-Person', action: 'Trains doctors and nurses on requesting consultations', thinking: 'The staff needs to be comfortable with this', feeling: 'Responsible for adoption' },
          { name: 'System Integration', channel: 'Web', action: 'Connects with existing patient management system', thinking: 'I hope this integrates smoothly', feeling: 'Apprehensive about tech issues' },
        ],
        painPoints: ['Complex setup process for multi-department hospitals', 'Staff resistance to new technology', 'Integration with legacy patient management systems'],
        opportunities: ['Dedicated onboarding specialist for hospitals', 'Video training library for staff', 'Pre-built integrations with popular Nigerian hospital systems'],
      },
      {
        id: 'lh-first-request',
        name: 'First Specialist Request',
        icon: 'phone-call',
        emotion: 'neutral',
        emotionScore: 0.3,
        emoji: '📞',
        description: 'Hospital requests their first diaspora specialist consultation for a patient case.',
        touchpoints: [
          { name: 'Hospital Dashboard', channel: 'Web', action: 'Clicks "Request Diaspora Specialist" button', thinking: 'Let me see who\'s available for this case', feeling: 'Hopeful this works' },
          { name: 'Specialist Matching', channel: 'Web', action: 'Reviews available specialists and their profiles', thinking: 'This cardiologist from London looks perfect', feeling: 'Encouraged by specialist quality' },
          { name: 'Joint Consultation', channel: 'Web', action: 'Joins video call with patient and diaspora doctor', thinking: 'The three-way call is working well', feeling: 'Professional collaboration' },
        ],
        painPoints: ['Uncertainty about response time from diaspora doctors', 'Complex case handoff process', 'No clear escalation path for urgent cases'],
        opportunities: ['Guaranteed response SLA for partner hospitals', 'One-click emergency specialist request', 'Structured case handoff templates'],
      },
      {
        id: 'lh-regular-use',
        name: 'Integrated Operations',
        icon: 'activity',
        emotion: 'positive',
        emotionScore: 0.7,
        emoji: '📊',
        description: 'Hospital integrates CareMesh into regular operations for specialist referrals.',
        touchpoints: [
          { name: 'Patient Queue', channel: 'Web', action: 'Manages live patient queue with specialist tags', thinking: 'The queue management is much better now', feeling: 'In control' },
          { name: 'Second Opinions', channel: 'Web', action: 'Requests second opinions for complex diagnoses', thinking: 'Getting expert confirmation helps our decisions', feeling: 'More confident in diagnoses' },
          { name: 'Usage Statistics', channel: 'Web', action: 'Reviews monthly specialist consultation stats', thinking: 'Our referral backlog has dropped significantly', feeling: 'Validated and proud' },
        ],
        painPoints: ['Some departments adopt faster than others', 'Cost tracking per department is manual', 'Diaspora doctor availability varies'],
        opportunities: ['Department-level dashboards and analytics', 'Automated cost reporting and budgeting', 'Preferred specialist pools per hospital'],
      },
      {
        id: 'lh-outcomes',
        name: 'Outcomes & Expansion',
        icon: 'trending-up',
        emotion: 'positive',
        emotionScore: 0.9,
        emoji: '🏆',
        description: 'Hospital sees measurable improvements and considers expanding the partnership.',
        touchpoints: [
          { name: 'Outcome Reports', channel: 'Web', action: 'Reviews patient outcome improvements', thinking: 'The data speaks for itself', feeling: 'Proud of the partnership' },
          { name: 'Network Referral', channel: 'Email', action: 'Recommends CareMesh to other hospitals', thinking: 'Other hospitals in our network should see this', feeling: 'Confident advocate' },
          { name: 'Partnership Review', channel: 'In-Person', action: 'Meets with CareMesh team to expand services', thinking: 'Can we add more specialties?', feeling: 'Excited about growth' },
        ],
        painPoints: ['Difficulty quantifying ROI for hospital board', 'Want more specialties covered', 'Long-term pricing uncertainty'],
        opportunities: ['ROI calculator and case studies', 'Expand specialty coverage based on demand data', 'Multi-year partnership pricing'],
      },
    ],
  },
};

export const personas: Persona[] = ['diaspora-doctor', 'nigerian-patient', 'local-hospital'];
