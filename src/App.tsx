import React from 'react';
import { MagazineViewer } from './components/layout/MagazineViewer';
import { MagazinePageSpec } from './types/magazine';
import { FrontCoverPage } from './pages/front/FrontCoverPage';
import { EditorsNoteTocPage } from './pages/front/EditorsNoteTocPage';
import { MastheadProfilesPage } from './pages/front/MastheadProfilesPage';
import {
  AntonPage1,
  AntonPage2,
  AntonPage3,
  AntonPage4,
} from './pages/unit1/AntonSpread';
import {
  AltheaPage1,
  AltheaPage2,
  AltheaPage3,
  AltheaPage4,
} from './pages/unit1/AltheaSpread';
import {
  MarcPage1,
  MarcPage2,
  MarcPage3,
  MarcPage4,
} from './pages/unit2/MarcSpread';
import {
  AndreiPage1,
  AndreiPage2,
  AndreiPage3,
  AndreiPage4,
} from './pages/unit2/AndreiSpread';
import {
  DwaynePage1,
  DwaynePage2,
  DwaynePage3,
  DwaynePage4,
} from './pages/unit2/DwayneSpread';
import {
  JoshuaPage1,
  JoshuaPage2,
  JoshuaPage3,
  JoshuaPage4,
} from './pages/unit3/JoshuaSpread';
import {
  EthanPage1,
  EthanPage2,
  EthanPage3,
  EthanPage4,
} from './pages/unit3/EthanSpread';
import { GamePage } from './pages/back/GamePage';
import * as ReferencesAndColophonSpread from './pages/back/ReferencesAndColophonSpread';
import { BackCoverPage } from './pages/back/BackCoverPage';

const referencesModule = ReferencesAndColophonSpread as unknown as Record<string, unknown>;

const getReferencePage = (...names: string[]): React.ComponentType => {
  for (const name of names) {
    const component = referencesModule[name];
    if (typeof component === 'function') {
      return component as React.ComponentType;
    }
  }

  const exportedPages = Object.values(referencesModule).filter(
    (component): component is React.ComponentType => typeof component === 'function'
  );

  return exportedPages[names.includes('default') ? 1 : 0] ?? (() => null);
};

const ReferencesPage1 = getReferencePage(
  'ReferencesPage1',
  'ReferencesAndColophonPage1',
  'ReferencesColophonPage1',
  'ReferencesAndColophonSpreadPage1',
  'ReferencePage1',
  'default'
);

const ReferencesPage2 = getReferencePage(
  'ReferencesPage2',
  'ReferencesAndColophonPage2',
  'ReferencesColophonPage2',
  'ReferencesAndColophonSpreadPage2',
  'ReferencePage2'
);

const MAGAZINE_PAGES: MagazinePageSpec[] = [
  {
    pageNumber: 1,
    id: 'p01-front-cover',
    title: 'Human After All (Front Cover)',
    sectionTitle: 'Front Cover',
    isCoverOrBleed: true,
    render: () => <FrontCoverPage />,
  },
  {
    pageNumber: 2,
    id: 'p02-editors-note-toc',
    title: "Editor's Note, UN SDGs & Table of Contents",
    sectionTitle: 'Front Matter',
    author: 'Antonio III B. Buenafe',
    role: 'Editor-in-Chief',
    render: (onNavigate) => <EditorsNoteTocPage onNavigate={onNavigate} />,
  },
  {
    pageNumber: 3,
    id: 'p03-masthead-profiles',
    title: 'Editorial Masthead & Peer Profiles',
    sectionTitle: 'Front Matter',
    render: (onNavigate) => <MastheadProfilesPage onNavigate={onNavigate} />,
  },
  {
    pageNumber: 4,
    id: 'p04-anton-1',
    title: 'The Core of Who We Are in a Digital Age (1/4)',
    sectionTitle: 'Unit 01 • Personality Systems',
    author: 'Antonio III B. Buenafe',
    role: 'Editor-in-Chief',
    render: () => <AntonPage1 />,
  },
  {
    pageNumber: 5,
    id: 'p05-anton-2',
    title: 'Hardware vs. Software & Reciprocal Determinism (2/4)',
    sectionTitle: 'Unit 01 • Personality Systems',
    author: 'Antonio III B. Buenafe',
    role: 'Editor-in-Chief',
    render: () => <AntonPage2 />,
  },
  {
    pageNumber: 6,
    id: 'p06-anton-3',
    title: 'Cognitive Offloading & Personal Disclosure (3/4)',
    sectionTitle: 'Unit 01 • Personality Systems',
    author: 'Antonio III B. Buenafe',
    role: 'Editor-in-Chief',
    render: () => <AntonPage3 />,
  },
  {
    pageNumber: 7,
    id: 'p07-anton-4',
    title: 'Intentional Change Roadmap & Compiling the Future (4/4)',
    sectionTitle: 'Unit 01 • Personality Systems',
    author: 'Antonio III B. Buenafe',
    role: 'Editor-in-Chief',
    render: () => <AntonPage4 />,
  },
  {
    pageNumber: 8,
    id: 'p08-althea-1',
    title: 'The Big Five, Persuasion & Communicating Competence (1/4)',
    sectionTitle: 'Unit 01 • Trait Profiles & Persuasion',
    author: 'Althea Kate P. Fian',
    role: 'Content & Copy Editor',
    render: () => <AltheaPage1 />,
  },
  {
    pageNumber: 9,
    id: 'p09-althea-2',
    title: 'Ethos, Pathos, Logos & Audience Switcher (2/4)',
    sectionTitle: 'Unit 01 • Trait Profiles & Persuasion',
    author: 'Althea Kate P. Fian',
    role: 'Content & Copy Editor',
    render: () => <AltheaPage2 />,
  },
  {
    pageNumber: 10,
    id: 'p10-althea-3',
    title: 'From Self-Awareness to Adaptability: 5-Step Roadmap (3/4)',
    sectionTitle: 'Unit 01 • Trait Profiles & Persuasion',
    author: 'Althea Kate P. Fian',
    role: 'Content & Copy Editor',
    render: () => <AltheaPage3 />,
  },
  {
    pageNumber: 11,
    id: 'p11-althea-4',
    title: 'When Efficiency Meets Accountability & Synthesis (4/4)',
    sectionTitle: 'Unit 01 • Trait Profiles & Persuasion',
    author: 'Althea Kate P. Fian',
    role: 'Content & Copy Editor',
    render: () => <AltheaPage4 />,
  },
  {
    pageNumber: 12,
    id: 'p12-marc-1',
    title: 'Debugging the Self: Structure of Self-Concept (1/4)',
    sectionTitle: 'Unit 02 • Self-Concept Architecture',
    author: 'Marc Stephen S. Pangan',
    role: 'Proposal & Logistics Manager',
    render: () => <MarcPage1 />,
  },
  {
    pageNumber: 13,
    id: 'p13-marc-2',
    title: 'Psycho-Cybernetics & Automated Servo-Mechanisms (2/4)',
    sectionTitle: 'Unit 02 • Self-Concept Architecture',
    author: 'Marc Stephen S. Pangan',
    role: 'Proposal & Logistics Manager',
    render: () => <MarcPage2 />,
  },
  {
    pageNumber: 14,
    id: 'p14-marc-3',
    title: 'Psychological Refactoring Roadmap: Bridging the Gap (3/4)',
    sectionTitle: 'Unit 02 • Self-Concept Architecture',
    author: 'Marc Stephen S. Pangan',
    role: 'Proposal & Logistics Manager',
    render: (onNavigate) => <MarcPage3 onNavigate={onNavigate} />,
  },
  {
    pageNumber: 15,
    id: 'p15-marc-4',
    title: 'Debugging the Servo-Mechanism of Imposter Syndrome (4/4)',
    sectionTitle: 'Unit 02 • Self-Concept Architecture',
    author: 'Marc Stephen S. Pangan',
    role: 'Proposal & Logistics Manager',
    render: () => <MarcPage4 />,
  },
  {
    pageNumber: 16,
    id: 'p16-andrei-1',
    title: 'The Digital Hall of Mirrors: Chasing Shadows in the Feed (1/4)',
    sectionTitle: 'Unit 02 • Algorithmic Self-Image',
    author: 'Andrei Jonathan E. Cupalao',
    role: 'Production & Media Coordinator',
    render: () => <AndreiPage1 />,
  },
  {
    pageNumber: 17,
    id: 'p17-andrei-2',
    title: 'Decentering the Sociometer & Disrupting Prophecies (2/4)',
    sectionTitle: 'Unit 02 • Algorithmic Self-Image',
    author: 'Andrei Jonathan E. Cupalao',
    role: 'Production & Media Coordinator',
    render: () => <AndreiPage2 />,
  },
  {
    pageNumber: 18,
    id: 'p18-andrei-3',
    title: 'Recalibrating the Gauge: 3-Phase Roadmap (3/4)',
    sectionTitle: 'Unit 02 • Algorithmic Self-Image',
    author: 'Andrei Jonathan E. Cupalao',
    role: 'Production & Media Coordinator',
    render: (onNavigate) => <AndreiPage3 onNavigate={onNavigate} />,
  },
  {
    pageNumber: 19,
    id: 'p19-andrei-4',
    title: 'The Echo Chamber in My Head: Personal Reflection (4/4)',
    sectionTitle: 'Unit 02 • Algorithmic Self-Image',
    author: 'Andrei Jonathan E. Cupalao',
    role: 'Production & Media Coordinator',
    render: () => <AndreiPage4 />,
  },
  {
    pageNumber: 20,
    id: 'p20-dwayne-1',
    title: 'The Mindset Update: Mindset, Compassion & Affirmation (1/4)',
    sectionTitle: 'Unit 02 • Cognitive Reprogramming',
    author: 'Dwayne Anthony E. Ilano',
    role: 'Interactive Content & Ethics Coordinator',
    render: () => <DwaynePage1 />,
  },
  {
    pageNumber: 21,
    id: 'p21-dwayne-2',
    title: "Quit, Don't Quit 'Yet': Personal Reflection & Reframer (2/4)",
    sectionTitle: 'Unit 02 • Cognitive Reprogramming',
    author: 'Dwayne Anthony E. Ilano',
    role: 'Interactive Content & Ethics Coordinator',
    render: () => <DwaynePage2 />,
  },
  {
    pageNumber: 22,
    id: 'p22-dwayne-3',
    title: 'Your Mindset Upgrade: Weeks 1–3 Workbook (3/4)',
    sectionTitle: 'Unit 02 • Cognitive Reprogramming',
    author: 'Dwayne Anthony E. Ilano',
    role: 'Interactive Content & Ethics Coordinator',
    render: () => <DwaynePage3 />,
  },
  {
    pageNumber: 23,
    id: 'p23-dwayne-4',
    title: 'Week 4 Integration, Ongoing Principles & Puzzle Bridge (4/4)',
    sectionTitle: 'Unit 02 • Cognitive Reprogramming',
    author: 'Dwayne Anthony E. Ilano',
    role: 'Interactive Content & Ethics Coordinator',
    render: (onNavigate) => <DwaynePage4 onNavigate={onNavigate} />,
  },
  {
    pageNumber: 24,
    id: 'p24-joshua-1',
    title: 'Dress to Impress: Enclothed Cognition & Thin Slicing (1/4)',
    sectionTitle: 'Unit 03 • Visual Presence & Cognition',
    author: 'Joshua Jakob C. Roxas',
    role: 'Art & Layout Director',
    render: () => <JoshuaPage1 />,
  },
  {
    pageNumber: 25,
    id: 'p25-joshua-2',
    title: 'Professional Dress Code Editorial Lookbook (2/4)',
    sectionTitle: 'Unit 03 • Visual Presence & Cognition',
    author: 'Joshua Jakob C. Roxas',
    role: 'Art & Layout Director',
    render: () => <JoshuaPage2 />,
  },
  {
    pageNumber: 26,
    id: 'p26-joshua-3',
    title: 'The Hybrid Workplace & Wardrobe Context Matcher (3/4)',
    sectionTitle: 'Unit 03 • Visual Presence & Cognition',
    author: 'Joshua Jakob C. Roxas',
    role: 'Art & Layout Director',
    render: () => <JoshuaPage3 />,
  },
  {
    pageNumber: 27,
    id: 'p27-joshua-4',
    title: 'How Changing My Attire Changed My Focus (4/4)',
    sectionTitle: 'Unit 03 • Visual Presence & Cognition',
    author: 'Joshua Jakob C. Roxas',
    role: 'Art & Layout Director',
    render: () => <JoshuaPage4 />,
  },
  {
    pageNumber: 28,
    id: 'p28-ethan-1',
    title: 'How to Gain Digital Aura: Media Richness & Framing (1/4)',
    sectionTitle: 'Unit 03 • Ergonomics & Virtual Kinesics',
    author: 'Ethan J. Santiago',
    role: 'Visual Assets & Infographics Specialist',
    render: () => <EthanPage1 />,
  },
  {
    pageNumber: 29,
    id: 'p29-ethan-2',
    title: 'Expansive Postures & Cross-Cultural Context Spectrum (2/4)',
    sectionTitle: 'Unit 03 • Ergonomics & Virtual Kinesics',
    author: 'Ethan J. Santiago',
    role: 'Visual Assets & Infographics Specialist',
    render: () => <EthanPage2 />,
  },
  {
    pageNumber: 30,
    id: 'p30-ethan-3',
    title: 'Ergonomics Roadmap & Pre-Call Framing Checklist (3/4)',
    sectionTitle: 'Unit 03 • Ergonomics & Virtual Kinesics',
    author: 'Ethan J. Santiago',
    role: 'Visual Assets & Infographics Specialist',
    render: () => <EthanPage3 />,
  },
  {
    pageNumber: 31,
    id: 'p31-ethan-4',
    title: "From Bed-Table 'Tech Neck' to Mindful Framing (4/4)",
    sectionTitle: 'Unit 03 • Ergonomics & Virtual Kinesics',
    author: 'Ethan J. Santiago',
    role: 'Visual Assets & Infographics Specialist',
    render: () => <EthanPage4 />,
  },
  {
    pageNumber: 32,
    id: 'p32-interactive-game',
    title: '"Self & System" Interactive Connections Puzzle',
    sectionTitle: 'Interactive Feature • Synthesis Challenge',
    author: 'Dwayne Ilano & Andrei Cupalao',
    role: 'Interactive Content & Production',
    render: () => <GamePage />,
  },
  {
    pageNumber: 33,
    id: 'p33-references-1',
    title: 'APA 7th Master References (A–L)',
    sectionTitle: 'Back Matter • Master Bibliography',
    author: 'Althea Kate P. Fian',
    role: 'Content & Copy Editor',
    render: () => <ReferencesPage1 />,
  },
  {
    pageNumber: 34,
    id: 'p34-references-2',
    title: 'Master References (M–W), Acknowledgments & Ethical AI Colophon',
    sectionTitle: 'Back Matter • Credits & Ethics',
    render: () => <ReferencesPage2 />,
  },
  {
    pageNumber: 35,
    id: 'p35-back-cover',
    title: 'Human After All (Back Cover & Colophon)',
    sectionTitle: 'Back Cover',
    isCoverOrBleed: true,
    render: (onNavigate) => <BackCoverPage onNavigate={onNavigate} />,
  },
];

export const App: React.FC = () => {
  return <MagazineViewer pages={MAGAZINE_PAGES} totalPlannedPages={35} />;
};

export default App;