<script setup lang="ts">
import { sections } from '~/data/sections'

const store = usePortfolioStore()

const positions: Record<string, { t: string; l: string }> = {
  home: { t: '72%', l: '46%' },
  about: { t: '48%', l: '68%' },
  skills: { t: '28%', l: '46%' },
  work: { t: '46%', l: '22%' },
  experience: { t: '58%', l: '48%' },
  services: { t: '62%', l: '18%' },
  lab: { t: '38%', l: '72%' },
  experiments: { t: '22%', l: '78%' },
  garden: { t: '18%', l: '28%' },
  contact: { t: '8%', l: '46%' }
}

function go(id: string) {
  store.cityMapOpen = false
  if (document.getElementById(id)) {
    document.getElementById(id)?.scrollIntoView({ behavior: store.reducedMotion ? 'auto' : 'smooth' })
  } else {
    navigateTo(`/#${id}`)
  }
}

function onKey(event: KeyboardEvent) {
  if (event.key === 'Escape') store.cityMapOpen = false
}

onMounted(() => window.addEventListener('keydown', onKey))
onUnmounted(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <div v-if="store.cityMapOpen" class="map-overlay" role="dialog" aria-label="City map" @click.self="store.cityMapOpen = false">
    <div>
      <p class="kicker">CITY MAP</p>
      <div class="city-map">
        <a
          v-for="section in sections"
          :key="section.id"
          :href="'#' + section.id"
          :style="{ top: (positions[section.id] ?? { t: '50%', l: '50%' }).t, left: (positions[section.id] ?? { t: '50%', l: '50%' }).l }"
          @click.prevent="go(section.id)"
        >
          {{ section.label }}
        </a>
      </div>
      <button class="btn ghost" style="margin-top: 1rem" type="button" @click="store.cityMapOpen = false">
        CLOSE
      </button>
    </div>
  </div>
</template>
