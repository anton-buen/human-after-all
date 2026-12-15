export interface SDGItem {
  code: string;
  title: string;
  rationale: string;
}

export interface TocIssueEntry {
  startPage: number;
  pageRange: string;
  category: string;
  title: string;
  author?: string;
}

export interface EditorialMemberProfile {
  id: string;
  initials: string;
  fullName: string;
  role: string;
  operationalMandate: string;
  featureTitle: string;
  startPage: number;
  pageRange: string;
  avatarPath: string;
  bioPlaceholder: string;
  signatureStrength: string;
}

export const UN_SDGS: SDGItem[] = [
  {
    code: 'SDG 3',
    title: 'Good Health & Well-Being',
    rationale:
      'Fosters emotional resilience, self-compassion, digital boundary-setting, and physical ergonomics for tech students.',
  },
  {
    code: 'SDG 4',
    title: 'Quality Education',
    rationale:
      'Translates peer-reviewed psychological models into interactive, lifelong-learning roadmaps and gamified recall.',
  },
  {
    code: 'SDG 9',
    title: 'Industry, Innovation & Infrastructure',
    rationale:
      'Cultivates human-centered computer scientists who pair technical engineering with ethical AI stewardship.',
  },
  {
    code: 'SDG 12',
    title: 'Responsible Consumption & Production',
    rationale:
      'Promotes mindful algorithmic consumption, deliberate cognitive agency, and transparent AI production.',
  },
];

export const FULL_ISSUE_TOC: TocIssueEntry[] = [
  {
    startPage: 2,
    pageRange: '02–03',
    category: 'Front Matter',
    title: "Editor's Note, UN SDGs & Editorial Board Peer Profiles",
  },
  {
    startPage: 4,
    pageRange: '04–07',
    category: 'Unit 01 • Personality',
    title: 'The Core of Who We Are in a Digital Age',
    author: 'Antonio III B. Buenafe',
  },
  {
    startPage: 8,
    pageRange: '08–11',
    category: 'Unit 01 • Persuasion',
    title: 'The Big Five, Persuasion & Communicating Competence',
    author: 'Althea Kate P. Fian',
  },
  {
    startPage: 12,
    pageRange: '12–15',
    category: 'Unit 02 • Self-Concept',
    title: 'Debugging the Self: Psychological Architecture of the Programmer',
    author: 'Marc Stephen S. Pangan',
  },
  {
    startPage: 16,
    pageRange: '16–19',
    category: 'Unit 02 • Sociometer',
    title: 'The Digital Hall of Mirrors: Chasing Shadows in the Feed',
    author: 'Andrei Jonathan E. Cupalao',
  },
  {
    startPage: 20,
    pageRange: '20–23',
    category: 'Unit 02 • Growth Mindset',
    title: "The Mindset Update & Quit, Don't Quit 'Yet'",
    author: 'Dwayne Anthony E. Ilano',
  },
  {
    startPage: 24,
    pageRange: '24–27',
    category: 'Unit 03 • Visual Presence',
    title: 'Dress to Impress: Enclothed Cognition & Hybrid Attire',
    author: 'Joshua Jakob C. Roxas',
  },
  {
    startPage: 28,
    pageRange: '28–31',
    category: 'Unit 03 • Ergonomics',
    title: 'How to Gain Digital Aura: Media Richness & Posture',
    author: 'Ethan J. Santiago',
  },
  {
    startPage: 32,
    pageRange: '32',
    category: 'Interactive Feature',
    title: '"Self & System" Connections Puzzle & Frameworks Decoder',
    author: 'Dwayne Ilano & Andrei Cupalao',
  },
  {
    startPage: 33,
    pageRange: '33–35',
    category: 'Back Matter',
    title: 'APA 7th Master References, Acknowledgments & Ethical AI Colophon',
  },
];

export const EDITORIAL_BOARD_PROFILES: EditorialMemberProfile[] = [
  {
    id: 'anton',
    initials: 'AB',
    fullName: 'Buenafe, Antonio III B.',
    role: 'Editor-in-Chief & Author',
    operationalMandate:
      'Oversees thematic cohesion, rubric alignment, deadline adherence, and overall editorial architecture.',
    featureTitle: 'The Core of Who We Are in a Digital Age',
    startPage: 4,
    pageRange: '04–07',
    avatarPath: '/images/avatars/anton.jpg',
    bioPlaceholder:
      '[PLACEHOLDER BIO: 3rd-year BSCS student focused on systems architecture, full-stack engineering, and intentional cognitive agency alongside AI tools.]',
    signatureStrength: '[PLACEHOLDER: Strategic Synthesis]',
  },
  {
    id: 'althea',
    initials: 'AF',
    fullName: 'Fian, Althea Kate P.',
    role: 'Content & Copy Editor & Author',
    operationalMandate:
      'Audits language mechanics, editorial tone of voice, clarity, and APA 7th edition citation integrity.',
    featureTitle: 'The Big Five, Persuasion & Communicating Competence',
    startPage: 8,
    pageRange: '08–11',
    avatarPath: '/images/avatars/althea.jpg',
    bioPlaceholder:
      '[PLACEHOLDER BIO: BSCS student emphasizing clear technical documentation, audience-centered persuasion, and accountable scholarship.]',
    signatureStrength: '[PLACEHOLDER: Conscientious Precision]',
  },
  {
    id: 'marc',
    initials: 'MP',
    fullName: 'Pangan, Marc Stephen S.',
    role: 'Proposal & Logistics Manager & Author',
    operationalMandate:
      'Leads proposal documentation, milestone scheduling, and equitable workflow risk mitigation.',
    featureTitle: 'Debugging the Self: Psychological Architecture',
    startPage: 12,
    pageRange: '12–15',
    avatarPath: '/images/avatars/marc.jpg',
    bioPlaceholder:
      '[PLACEHOLDER BIO: BSCS developer exploring software architecture while refactoring imposter syndrome into deliberate technical practice.]',
    signatureStrength: '[PLACEHOLDER: Operational Steadiness]',
  },
  {
    id: 'andrei',
    initials: 'AC',
    fullName: 'Cupalao, Andrei Jonathan E.',
    role: 'Production & Media Coordinator & Author',
    operationalMandate:
      'Manages digital deployment, flipbook hyperlink integrity, and high-resolution print-to-PDF rendering.',
    featureTitle: 'The Digital Hall of Mirrors: Chasing Shadows',
    startPage: 16,
    pageRange: '16–19',
    avatarPath: '/images/avatars/andrei.jpg',
    bioPlaceholder:
      '[PLACEHOLDER BIO: BSCS student examining algorithmic culture, authentic peer connection, and resilient digital production workflows.]',
    signatureStrength: '[PLACEHOLDER: Grounded Authenticity]',
  },
  {
    id: 'dwayne',
    initials: 'DI',
    fullName: 'Ilano, Dwayne Anthony E.',
    role: 'Interactive Content & Ethics Coordinator & Author',
    operationalMandate:
      'Designs the "Self & System" interactive puzzle and oversees UST College of Science AI ethics compliance.',
    featureTitle: 'The Mindset Update & Mindset Upgrade',
    startPage: 20,
    pageRange: '20–23',
    avatarPath: '/images/avatars/dwayne.jpg',
    bioPlaceholder:
      '[PLACEHOLDER BIO: BSCS builder gamifying psychological literacy and applying growth-mindset habits to collaborative leadership.]',
    signatureStrength: '[PLACEHOLDER: Reflective Growth]',
  },
  {
    id: 'joshua',
    initials: 'JR',
    fullName: 'Roxas, Joshua Jakob C.',
    role: 'Art & Layout Director & Author',
    operationalMandate:
      'Directs editorial grid hierarchy, Libre Baskerville/Lora typography pairings, and warm journal color palettes.',
    featureTitle: 'Dress to Impress: Enclothed Cognition',
    startPage: 24,
    pageRange: '24–27',
    avatarPath: '/images/avatars/joshua.jpg',
    bioPlaceholder:
      '[PLACEHOLDER BIO: BSCS creative technologist bridging personal identity, visual design systems, and intentional professional presence.]',
    signatureStrength: '[PLACEHOLDER: Visual Direction]',
  },
  {
    id: 'ethan',
    initials: 'ES',
    fullName: 'Santiago, Ethan J.',
    role: 'Visual Assets & Infographics Specialist & Author',
    operationalMandate:
      'Designs custom vector infographics, visual diagrams, pull-quote styling, and ergonomic guides.',
    featureTitle: 'How to Gain Digital Aura: Ergonomics & Presence',
    startPage: 28,
    pageRange: '28–31',
    avatarPath: '/images/avatars/ethan.jpg',
    bioPlaceholder:
      '[PLACEHOLDER BIO: BSCS visual systems specialist translating complex behavioral and ergonomic frameworks into clear diagrams.]',
    signatureStrength: '[PLACEHOLDER: Visual Clarity]',
  },
];