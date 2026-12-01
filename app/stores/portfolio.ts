import { defineStore } from 'pinia'
import type { QualityTier } from '~/utils/city/quality'

export const usePortfolioStore = defineStore('portfolio', {
  state: () => ({
    activeSection: 'home',
    cityMode: 'night' as 'day' | 'night',
    navigationOpen: false,
    selectedProject: null as string | null,
    reducedMotion: false,
    cityMapOpen: false,
    cityReady: false,
    webgl: true,
    quality: 'high' as QualityTier,
    hoveredId: null as string | null,
    cursorState: 'default' as 'default' | 'view' | 'explore' | 'go',
    preloaderDone: false,
    developerMode: false,
    introComplete: false,
    scrollProgress: 0
  }),
  getters: {
    isDay: state => state.cityMode === 'day'
  },
  actions: {
    setSection(id: string) {
      this.activeSection = id
    },
    toggleCityMode() {
      this.cityMode = this.cityMode === 'night' ? 'day' : 'night'
    },
    setHover(id: string | null, cursor: 'default' | 'view' | 'explore' | 'go' = 'default') {
      this.hoveredId = id
      this.cursorState = id ? cursor : 'default'
    }
  }
})
