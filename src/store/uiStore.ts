import { create } from 'zustand'
import type { Street, PotType, Position, Difficulty } from '../types'

// ─── Drill Bank filter state ──────────────────────────────────────────────────

export interface DrillFilters {
  street: Street | 'all'
  position: Position | 'all'
  potType: PotType | 'all'
  conceptTag: string | 'all'
  difficulty: Difficulty | 'all'
}

const DEFAULT_FILTERS: DrillFilters = {
  street: 'all',
  position: 'all',
  potType: 'all',
  conceptTag: 'all',
  difficulty: 'all',
}

interface UIState {
  // Drill Bank filters
  drillFilters: DrillFilters
  setDrillFilter: <K extends keyof DrillFilters>(key: K, value: DrillFilters[K]) => void
  resetDrillFilters: () => void

  // Active modal (if any)
  activeModal: string | null
  openModal: (id: string) => void
  closeModal: () => void
}

export const useUIStore = create<UIState>()((set) => ({
  drillFilters: DEFAULT_FILTERS,

  setDrillFilter(key, value) {
    set(state => ({
      drillFilters: { ...state.drillFilters, [key]: value }
    }))
  },

  resetDrillFilters() {
    set({ drillFilters: DEFAULT_FILTERS })
  },

  activeModal: null,
  openModal: (id) => set({ activeModal: id }),
  closeModal: () => set({ activeModal: null }),
}))
