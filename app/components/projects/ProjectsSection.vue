<script setup lang="ts">
import { projects } from '~/data/projects'

const store = usePortfolioStore()

function hover(slug: string | null) {
  store.setHover(slug, slug ? 'view' : 'default')
}
</script>

<template>
  <section id="work" class="section" aria-labelledby="work-title">
    <div class="section-inner">
      <p class="kicker">03 — APPLICATION DISTRICT</p>
      <h2 id="work-title" class="display" style="font-size: clamp(2.1rem, 5.4vw, 4.4rem)">BUILDINGS WITH A BRIEF.</h2>
      <p class="lede">Each structure is a project. Hover to inspect. Open a case study for architecture and process.</p>
      <div class="project-list" style="margin-top: 2rem">
        <NuxtLink
          v-for="project in projects"
          :key="project.slug"
          :to="`/projects/${project.slug}`"
          class="project-row"
          @mouseenter="hover(project.slug)"
          @mouseleave="hover(null)"
          @focus="hover(project.slug)"
          @blur="hover(null)"
        >
          <span class="meta">{{ project.number }}</span>
          <div>
            <h3>{{ project.title }}</h3>
            <p class="meta">{{ project.category }} · {{ project.technologies.join(' / ') }} · {{ project.year }}</p>
            <p class="lede" style="margin-top: 0.4rem">{{ project.description }}</p>
          </div>
          <span class="meta">VIEW CASE STUDY →</span>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
