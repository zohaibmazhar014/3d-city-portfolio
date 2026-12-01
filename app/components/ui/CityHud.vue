<script setup lang="ts">
import { sections, navItems } from '~/data/sections'
import { site } from '~/data/site'

const store = usePortfolioStore()

const current = computed(() => sections.find(s => s.id === store.activeSection) ?? sections[0]!)

function toggleDay() {
  store.toggleCityMode()
  document.documentElement.classList.toggle('is-day', store.cityMode === 'day')
}
</script>

<template>
  <div class="hud hud-tl">
    CITY STATUS
    <b>{{ store.cityReady ? 'ONLINE' : 'STANDBY' }}</b>
  </div>
  <div class="hud hud-tr">
    LOCATION
    <b>DIGITAL SPACE / {{ site.location }}</b>
  </div>
  <div class="hud hud-bl">
    SECTION
    <b>{{ current.index }} / {{ String(navItems.length).padStart(2, '0') }} · {{ current.district }}</b>
  </div>
  <div class="hud hud-br">
    SCROLL
    <b>TO EXPLORE · {{ Math.round(store.scrollProgress * 100) }}%</b>
    <button class="day-toggle" type="button" @click="toggleDay">
      {{ store.cityMode === 'night' ? 'NIGHT → DAY' : 'DAY → NIGHT' }}
    </button>
  </div>
</template>
