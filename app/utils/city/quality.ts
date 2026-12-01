export type QualityTier = 'high' | 'medium' | 'low' | 'css'

export interface QualityResult {
  quality: QualityTier
  webgl: boolean
}

export function isWebGLAvailable() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
}

export function detectQuality(): QualityResult {
  if (typeof window === 'undefined') {
    return { quality: 'medium', webgl: true }
  }

  if (!isWebGLAvailable()) {
    return { quality: 'css', webgl: false }
  }

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const cores = navigator.hardwareConcurrency || 4
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory || 4
  const touch = window.matchMedia('(pointer: coarse)').matches
  const small = window.innerWidth < 768
  const saveData = Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData)
  const connection = (navigator as Navigator & { connection?: { effectiveType?: string } }).connection?.effectiveType
  const slowNet = connection === 'slow-2g' || connection === '2g' || connection === '3g'

  if (saveData || slowNet || (small && cores <= 4 && memory <= 4)) {
    return { quality: 'low', webgl: true }
  }

  if (reduced || touch || small || cores <= 4 || memory <= 4) {
    return { quality: 'medium', webgl: true }
  }

  return { quality: 'high', webgl: true }
}

export function pixelRatioFor(quality: QualityTier) {
  const dpr = typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1
  if (quality === 'high') return Math.min(dpr, 1.25)
  if (quality === 'medium') return Math.min(dpr, 1)
  return 1
}

export function cityDensity(quality: QualityTier) {
  if (quality === 'high') {
    return { buildings: 0.72, vehicles: 6, particles: 160, trees: 0.55, shadows: false }
  }
  if (quality === 'medium') {
    return { buildings: 0.42, vehicles: 3, particles: 70, trees: 0.35, shadows: false }
  }
  return { buildings: 0.22, vehicles: 0, particles: 0, trees: 0.15, shadows: false }
}
