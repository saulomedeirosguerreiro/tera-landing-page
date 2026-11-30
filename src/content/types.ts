export type Lang = 'pt' | 'en'
export type UnitId = 'lab' | 'kids' | 'studio'
export type ProjectStatus = 'executed' | 'prototype' | 'concept'
export type SectionId = 'top' | 'manifesto' | 'units' | 'solutions' | 'projects' | 'about' | 'contact'

export const UNIT_COLORS: Record<UnitId, { accent: string; label: string }> = {
  lab: { accent: '#2EE6B0', label: 'TERA LAB' },
  kids: { accent: '#FFB020', label: 'TERA KIDS' },
  studio: { accent: '#F4F6FA', label: 'TERA STUDIO' },
}

/** Ordem da navegação principal (Documento Mestre, seção 5). */
export const NAV: SectionId[] = ['about', 'units', 'solutions', 'projects', 'contact']
