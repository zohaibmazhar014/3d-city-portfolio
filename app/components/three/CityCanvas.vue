<script setup lang="ts">
import type { CursorKind } from '~/utils/city/types'
import { afterFirstPaint } from '~/utils/idle'

const store = usePortfolioStore()
const route = useRoute()
const router = useRouter()
const canvasRef = ref<HTMLCanvasElement | null>(null)
const hostRef = ref<HTMLElement | null>(null)
let engine: InstanceType<typeof import('~/utils/city/engine').CityEngine> | null = null
let onResize: (() => void) | null = null
let onVisibility: (() => void) | null = null
let onPointer: ((e: PointerEvent) => void) | null = null
let onClick: (() => void) | null = null

onMounted(() => {
  afterFirstPaint(() => {
    void initCity()
  })
})

async function initCity() {
  if (!canvasRef.value) return
  const { detectQuality } = await import('~/utils/city/quality')
  const detected = detectQuality()
  store.quality = detected.quality
  store.webgl = detected.webgl
  if (detected.quality === 'css' || !detected.webgl) {
    store.cityReady = true
    return
  }

  const { CityEngine: Engine } = await import('~/utils/city/engine')
  engine = new Engine(canvasRef.value, detected.quality, store.reducedMotion, {
    onHover: (id, cursor) => store.setHover(id, cursor as CursorKind),
    onClick: (id, type) => {
      if (type === 'project') router.push(`/projects/${id}`)
      else {
        const el = document.getElementById(type === 'skill' ? 'skills' : type === 'station' ? 'experience' : type === 'service' ? 'services' : type === 'experiment' ? 'experiments' : type === 'lab' ? 'lab' : type === 'arch' ? 'about' : id)
        el?.scrollIntoView({ behavior: store.reducedMotion ? 'auto' : 'smooth' })
      }
    },
    onReady: () => {
      store.cityReady = true
    }
  })
  engine.setDay(store.cityMode === 'day')
  engine.setProgress(store.scrollProgress)
  engine.start()

  if (typeof route.params.slug === 'string') {
    engine.focusProject(route.params.slug)
  }

  onResize = () => engine?.resize()
  onVisibility = () => engine?.setVisible(document.visibilityState === 'visible')
  onPointer = (event: PointerEvent) => {
    const nx = (event.clientX / window.innerWidth) * 2 - 1
    const ny = -(event.clientY / window.innerHeight) * 2 + 1
    engine?.setPointer(nx, ny)
  }
  onClick = () => engine?.click()

  window.addEventListener('resize', onResize, { passive: true })
  document.addEventListener('visibilitychange', onVisibility)
  window.addEventListener('pointermove', onPointer, { passive: true })
  hostRef.value?.addEventListener('click', onClick)
}

watch(() => store.scrollProgress, (value) => engine?.setProgress(value))
watch(() => store.activeSection, (value) => engine?.setSection(value))
watch(() => store.cityMode, (value) => engine?.setDay(value === 'day'))
watch(() => store.reducedMotion, (value) => engine?.setReducedMotion(value))
watch(() => route.params.slug, (slug) => {
  if (typeof slug === 'string') engine?.focusProject(slug)
})

onUnmounted(() => {
  if (onResize) window.removeEventListener('resize', onResize)
  if (onVisibility) document.removeEventListener('visibilitychange', onVisibility)
  if (onPointer) window.removeEventListener('pointermove', onPointer)
  if (onClick) hostRef.value?.removeEventListener('click', onClick)
  engine?.dispose()
  engine = null
})
</script>

<template>
  <div
    ref="hostRef"
    class="city-canvas"
    :class="{ 'is-live': store.cityReady }"
    :style="{ pointerEvents: store.preloaderDone ? 'auto' : 'none' }"
    aria-hidden="true"
  >
    <canvas ref="canvasRef" />
  </div>
</template>
