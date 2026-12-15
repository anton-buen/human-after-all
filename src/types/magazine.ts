import type { ReactNode } from 'react'

export type MagazinePageId = 'cover' | 'editorial'

export interface MagazinePageProps {
  children: ReactNode
  className?: string
}

export interface Citation {
  id: string
  label: string
  url: string
}
