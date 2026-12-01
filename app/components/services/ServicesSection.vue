<script setup lang="ts">
import { services } from '~/data/services'

const store = usePortfolioStore()
const active = ref(services[0]!.id)
const current = computed(() => services.find(s => s.id === active.value) ?? services[0]!)

function hover(id: string) {
  active.value = id
  store.setHover(id, 'explore')
}
</script>

<template>
  <section id="services" class="section" aria-labelledby="svc-title">
    <div class="section-inner grid-2">
      <div>
        <p class="kicker">05 — BUILDING SERVICES</p>
        <h2 id="svc-title" class="display" style="font-size: clamp(2.1rem, 5.4vw, 4.4rem)">SIGNS ON THE STREET.</h2>
        <div class="panel" style="margin-top: 1.6rem">
          <p class="meta">{{ current.number }}</p>
          <h3 class="display" style="font-size: 2rem; margin: 0.35rem 0">{{ current.title }}</h3>
          <p>{{ current.description }}</p>
        </div>
      </div>
      <div class="stack">
        <button
          v-for="service in services"
          :key="service.id"
          class="layer"
          @mouseenter="hover(service.id)"
          @focus="hover(service.id)"
        >
          <small>{{ service.number }}</small>
          <strong>{{ service.title }}</strong>
        </button>
      </div>
    </div>
  </section>
</template>
