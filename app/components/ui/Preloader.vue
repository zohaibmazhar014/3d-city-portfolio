<script setup lang="ts">
const store = usePortfolioStore()
const percent = ref(12)
const stage = ref('INITIALIZING ENGINE')
const visible = ref(true)
const stages = [
  'INITIALIZING ENGINE',
  'LOADING ARCHITECTURE',
  'CONNECTING SYSTEMS',
  'RENDERING EXPERIENCE',
  'ONLINE'
]
let raf = 0
let done = false

onMounted(() => {
  if (document.documentElement.classList.contains('city-warm') || store.reducedMotion) {
    finish()
    return
  }

  const started = performance.now()
  const maxWait = 520

  const tick = (now: number) => {
    if (done) return
    const t = Math.min(1, (now - started) / maxWait)
    percent.value = Math.round(t * 100)
    stage.value = stages[Math.min(stages.length - 1, Math.floor(t * stages.length))] ?? 'ONLINE'
    if (store.cityReady || t >= 1) finish()
    else raf = requestAnimationFrame(tick)
  }

  raf = requestAnimationFrame(tick)
})

watch(() => store.cityReady, (ready) => {
  if (ready) finish()
})

function finish() {
  if (done) return
  done = true
  cancelAnimationFrame(raf)
  stage.value = 'ONLINE'
  percent.value = 100
  sessionStorage.setItem('city-cached', '1')
  document.documentElement.classList.add('city-warm')
  visible.value = false
  store.preloaderDone = true
  store.introComplete = true
}

onUnmounted(() => cancelAnimationFrame(raf))
</script>

<template>
  <div v-if="visible" class="preloader" role="status" aria-live="polite">
    <div class="preloader-inner">
      <p class="kicker">CITY STATUS</p>
      <h1>BUILDING DIGITAL CITY...</h1>
      <p class="meta">{{ stage }}</p>
      <div class="preloader-bar" aria-hidden="true">
        <span :style="{ width: percent + '%' }" />
      </div>
      <p class="display" style="font-size: clamp(3rem, 10vw, 6rem)">{{ percent }}%</p>
      <p class="status-dot" style="margin-top: 1rem">{{ percent === 100 ? 'ONLINE' : 'BOOTING' }}</p>
    </div>
  </div>
</template>
