<script setup lang="ts">
const open = ref<string | null>(null)
const canvasRef = ref<HTMLCanvasElement | null>(null)
let raf = 0

const experiments = [
  { id: 'shader', title: 'SHADER FIELD', copy: 'A quiet noise field — atmosphere without spectacle.' },
  { id: 'particles', title: 'PARTICLE DRIFT', copy: 'Points with mass. Motion with restraint.' },
  { id: 'ui', title: 'UI TEMPO', copy: 'A layout that breathes on a measured beat.' },
  { id: 'spatial', title: '3D INTERACTION', copy: 'A small architectural object you can tilt.' },
  { id: 'type', title: 'KINETIC TYPE', copy: 'Letterforms as structure, not decoration.' }
]

watch(open, (id) => {
  cancelAnimationFrame(raf)
  if (!id) return
  nextTick(() => start(id))
})

function start(id: string) {
  const canvas = canvasRef.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const w = canvas.width = canvas.clientWidth
  const h = canvas.height = 360
  let t = 0

  const loop = () => {
    t += reduced ? 0 : 0.016
    ctx.fillStyle = '#0c1016'
    ctx.fillRect(0, 0, w, h)
    if (id === 'shader') drawShader(ctx, w, h, t)
    if (id === 'particles') drawParticles(ctx, w, h, t)
    if (id === 'ui') drawUi(ctx, w, h, t)
    if (id === 'spatial') drawSpatial(ctx, w, h, t)
    if (id === 'type') drawType(ctx, w, h, t)
    raf = requestAnimationFrame(loop)
  }
  loop()
}

function drawShader(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  const image = ctx.createImageData(w, h)
  for (let y = 0; y < h; y += 3) {
    for (let x = 0; x < w; x += 3) {
      const n = Math.sin(x * 0.02 + t) + Math.cos(y * 0.018 + t * 0.7)
      const i = (y * w + x) * 4
      image.data[i] = 20 + n * 30
      image.data[i + 1] = 40 + n * 40
      image.data[i + 2] = 70 + n * 80
      image.data[i + 3] = 255
    }
  }
  ctx.putImageData(image, 0, 0)
}

function drawParticles(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  ctx.fillStyle = 'rgba(77,159,255,0.8)'
  for (let i = 0; i < 80; i += 1) {
    const x = (Math.sin(t * 0.3 + i) * 0.4 + 0.5) * w
    const y = ((i * 17 + t * 30) % h)
    ctx.fillRect(x, y, 2, 2)
  }
}

function drawUi(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  const pulse = 0.5 + Math.sin(t) * 0.5
  ctx.strokeStyle = 'rgba(245,247,250,0.35)'
  ctx.strokeRect(40, 40, w - 80, h - 80)
  ctx.fillStyle = `rgba(77,159,255,${0.25 + pulse * 0.2})`
  ctx.fillRect(60, 70, (w - 140) * (0.4 + pulse * 0.2), 28)
  ctx.fillStyle = 'rgba(245,247,250,0.12)'
  ctx.fillRect(60, 120, w - 140, 12)
  ctx.fillRect(60, 150, (w - 140) * 0.7, 12)
}

function drawSpatial(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  const cx = w / 2
  const cy = h / 2
  const a = t * 0.6
  ctx.strokeStyle = '#4D9FFF'
  ctx.beginPath()
  const points: Array<[number, number, number]> = [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]]
  for (const [x, y, z] of points) {
    const rx = x * Math.cos(a) - z * Math.sin(a)
    const rz = x * Math.sin(a) + z * Math.cos(a)
    const px = cx + rx * 70
    const py = cy + y * 70 - rz * 20
    ctx.lineTo(px, py)
  }
  ctx.closePath()
  ctx.stroke()
}

function drawType(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  ctx.fillStyle = '#F5F7FA'
  ctx.font = '700 72px Syne, sans-serif'
  const words = ['BUILD', 'SYSTEM', 'CITY', 'CODE']
  words.forEach((word, i) => {
    ctx.fillText(word, 40 + Math.sin(t + i) * 12, 90 + i * 70)
  })
}

onUnmounted(() => cancelAnimationFrame(raf))
</script>

<template>
  <section id="experiments" class="section" aria-labelledby="exp-lab-title">
    <div class="section-inner">
      <p class="kicker">07 — ATELIER</p>
      <h2 id="exp-lab-title" class="display" style="font-size: clamp(2.1rem, 5.4vw, 4.4rem)">EXPERIMENTS</h2>
      <p class="lede">Small studies outside client work — proof that craft still wants a playground.</p>
      <div class="experiment-grid" style="margin-top: 1.6rem">
        <button
          v-for="item in experiments"
          :key="item.id"
          class="experiment-card"
          type="button"
          @click="open = item.id"
        >
          <p class="meta">{{ item.id.toUpperCase() }}</p>
          <h3>{{ item.title }}</h3>
          <p class="lede">{{ item.copy }}</p>
        </button>
      </div>
    </div>
    <div v-if="open" class="modal" role="dialog" :aria-label="open" @click.self="open = null">
      <div class="modal-frame">
        <canvas ref="canvasRef" />
        <button class="btn ghost" style="position:absolute;right:1rem;top:1rem" type="button" @click="open = null">CLOSE</button>
      </div>
    </div>
  </section>
</template>
