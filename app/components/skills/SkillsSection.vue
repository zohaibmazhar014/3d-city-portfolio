<script setup lang="ts">
import { skills } from '~/data/skills'

const store = usePortfolioStore()
const active = ref(skills[0]!.id)
const current = computed(() => skills.find(s => s.id === active.value) ?? skills[0]!)

function hover(id: string) {
  active.value = id
  store.setHover(id, 'explore')
}
</script>

<template>
  <section id="skills" class="section" aria-labelledby="skills-title">
    <div class="section-inner grid-2">
      <div>
        <p class="kicker">02 — TECH TOWER</p>
        <h2 id="skills-title" class="display" style="font-size: clamp(2.1rem, 5.4vw, 4.4rem)">FLOORS OF THE STACK.</h2>
        <p class="lede">
          Each floor is a working layer of the city — not a score. Hover a technology to light the tower.
        </p>
        <div class="panel" style="margin-top: 1.6rem">
          <p class="meta">FLOOR {{ current.floor }} · {{ current.layer }}</p>
          <h3 class="display" style="font-size: 2.4rem; margin-top: 0.4rem">{{ current.name }}</h3>
          <p>{{ current.expertise }}</p>
          <p class="lede">{{ current.description }}</p>
        </div>
      </div>
      <div class="stack">
        <button
          v-for="skill in skills"
          :key="skill.id"
          class="layer"
          @mouseenter="hover(skill.id)"
          @focus="hover(skill.id)"
        >
          <small>FL {{ skill.floor }}</small>
          <span>
            <strong>{{ skill.name }}</strong>
            <span style="display: block; color: var(--muted)">{{ skill.purpose }}</span>
          </span>
        </button>
      </div>
    </div>
  </section>
</template>
