import type { QualityTier } from '~/utils/city/quality'
import { detectQuality } from '~/utils/city/quality'

export function useDevicePerformance() {
  const quality = ref<QualityTier>('medium')
  const webgl = ref(true)

  onMounted(() => {
    const result = detectQuality()
    quality.value = result.quality
    webgl.value = result.webgl
  })

  return { quality, webgl }
}
