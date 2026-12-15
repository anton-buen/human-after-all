import { ReactNode } from 'react';

export interface CitationEntry {
  id: string;
  shortLabel: string;
  fullApa: string;
  url?: string;
}

export interface MagazinePageSpec {
  pageNumber: number;
  id: string;
  title: string;
  sectionTitle: string;
  author?: string;
  role?: string;
  isCoverOrBleed?: boolean;
  showInToc?: boolean;
  tocCategory?: string;
  render: (onNavigate: (pageNumber: number) => void) => ReactNode;
}