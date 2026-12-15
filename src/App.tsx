import React from 'react';
import { MagazineViewer } from './components/layout/MagazineViewer';
import { MagazinePageSpec } from './types/magazine';
import { CoverProofPage } from './pages/proof/CoverProofPage';
import { EditorialProofPage } from './pages/proof/EditorialProofPage';

const CHECKPOINT_1_PAGES: MagazinePageSpec[] = [
  {
    pageNumber: 1,
    id: 'cover-proof',
    title: 'Human After All (Front Cover)',
    sectionTitle: 'Front Cover',
    isCoverOrBleed: true,
    render: () => <CoverProofPage />,
  },
  {
    pageNumber: 2,
    id: 'editorial-primitives-proof',
    title: 'The Core of Who We Are in a Digital Age (Primitives Proof)',
    sectionTitle: 'Unit 01 • Personality Architecture',
    author: 'Antonio III B. Buenafe',
    role: 'Editor-in-Chief',
    render: () => <EditorialProofPage />,
  },
];

export const App: React.FC = () => {
  return <MagazineViewer pages={CHECKPOINT_1_PAGES} totalPlannedPages={35} />;
};

export default App;