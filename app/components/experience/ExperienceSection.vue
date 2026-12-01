<script setup lang="ts">
import { experience } from '~/data/experience'

const active = ref(experience[0]!.id)
const current = computed(() => experience.find(s => s.id === active.value) || experience[0]!)
</script>

<template>
  <section id="experience" class="section" aria-labelledby="exp-title">
    <div class="section-inner grid-2">
      <div>
        <p class="kicker">04 — JOURNEY STATION</p>
        <h2 id="exp-title" class="display" style="font-size: clamp(2.1rem, 5.4vw, 4.4rem)">A LINE THROUGH THE WORK.</h2>
        <p class="lede">Not a ladder — a metro. Each station is a milestone on the same route.</p>
        <div class="panel" style="margin-top: 1.6rem">
          <p class="meta">{{ current.code }} · {{ current.period }} · {{ current.place }}</p>
          <h3 class="display" style="font-size: 2rem; margin: 0.4rem 0">{{ current.title }}</h3>
          <p>{{ current.summary }}</p>
        </div>
      </div>
      <div class="metro">
        <button
          v-for="station in experience"
          :key="station.id"
          class="station"
          @mouseenter="active = station.id"
          @focus="active = station.id"
        >
          <span class="meta">{{ station.code }}</span>
          <span>
            <strong>{{ station.title }}</strong>
            <span class="meta" style="display: block">{{ station.period }}</span>
          </span>
        </button>
      </div>
    </div>
  </section>
</template>
