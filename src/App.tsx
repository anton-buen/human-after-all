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
];

export const App: React.FC = () => {
  return <MagazineViewer pages={MAGAZINE_PAGES} totalPlannedPages={35} />;
};

export default App;