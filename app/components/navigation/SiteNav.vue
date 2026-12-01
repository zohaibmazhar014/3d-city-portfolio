<script setup lang="ts">
import { navItems } from '~/data/sections'

const store = usePortfolioStore()
const route = useRoute()
const isHome = computed(() => route.path === '/')

function go(id: string) {
  store.navigationOpen = false
  document.body.classList.remove('nav-open')
  if (!isHome.value) {
    navigateTo(`/#${id}`)
    return
  }
  document.getElementById(id)?.scrollIntoView({ behavior: store.reducedMotion ? 'auto' : 'smooth' })
}

function toggle() {
  store.navigationOpen = !store.navigationOpen
  document.body.classList.toggle('nav-open', store.navigationOpen)
}

function openMap() {
  store.cityMapOpen = true
  store.navigationOpen = false
  document.body.classList.remove('nav-open')
}

watch(() => store.navigationOpen, (open) => {
  document.body.classList.toggle('nav-open', open)
})
</script>

<template>
  <nav class="nav-desktop" aria-label="Primary">
    <a
      v-for="item in navItems"
      :key="item.id"
      :href="'#' + item.id"
      :class="{ 'is-active': store.activeSection === item.id }"
      @click.prevent="go(item.id)"
    >
      {{ item.label }}
    </a>
    <button type="button" @click="openMap">CITY MAP</button>
  </nav>

  <button class="nav-toggle" type="button" :aria-expanded="store.navigationOpen" aria-controls="mobile-menu" @click="toggle">
    <span />
    <span class="sr-only">Menu</span>
  </button>

  <div v-if="store.navigationOpen" id="mobile-menu" class="mobile-nav">
    <div>
      <a
        v-for="item in navItems"
        :key="item.id"
        :href="'#' + item.id"
        @click.prevent="go(item.id)"
      >
        {{ item.label }}
      </a>
      <button type="button" @click="openMap">CITY MAP</button>
    </div>
  </div>
</template>

<style scoped>
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
}
</style>
