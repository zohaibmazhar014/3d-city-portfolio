<script setup lang="ts">
import { architectureLayers } from '~/data/skills'
import { site } from '~/data/site'

const store = usePortfolioStore()
const active = ref(architectureLayers[0]!.id)

watch(active, (id) => store.setHover(id, 'explore'))
</script>

<template>
  <section id="about" class="section" aria-labelledby="about-title">
    <div class="section-inner grid-2">
      <div>
        <p class="kicker">01 — ARCHITECTURE DISTRICT</p>
        <h2 id="about-title" class="display" style="font-size: clamp(2.1rem, 5.4vw, 4.4rem)">
          I TURN IDEAS INTO DIGITAL SYSTEMS.
        </h2>
        <div class="panel" style="margin-top: 1.6rem">
          <p>
            I work across the stack: frontend architecture, full-stack JavaScript, responsive interfaces,
            reusable components, API integration, performance, clean code and user experience.
          </p>
          <p class="lede" style="margin-top: 1rem">
            {{ site.name }} · {{ site.location }} · {{ site.yearsExperience }} years · {{ site.projectCount }} projects · {{ site.clientCount }} clients
          </p>
        </div>
      </div>
      <div>
        <p class="meta">FULL-STACK ARCHITECTURE</p>
        <div class="stack" style="margin-top: 1rem">
          <button
            v-for="layer in architectureLayers"
            :key="layer.id"
            class="layer"
            :aria-expanded="active === layer.id"
            @mouseenter="active = layer.id"
            @focus="active = layer.id"
          >
            <small>{{ layer.label }}</small>
            <span>
              <strong>{{ layer.tech }}</strong>
              <span style="display: block; color: var(--muted)">{{ layer.purpose }}</span>
              <span v-if="active === layer.id" style="display: block; margin-top: 0.35rem">{{ layer.explanation }}</span>
            </span>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
