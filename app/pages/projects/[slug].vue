<script setup lang="ts">
import { getProject } from '~/data/projects'
import { site } from '~/data/site'

const route = useRoute()
const slug = computed(() => String(route.params.slug || ''))
const project = computed(() => getProject(slug.value))

if (!project.value) {
  throw createError({ statusCode: 404, statusMessage: 'Project not found' })
}

useSeoMeta({
  title: `${project.value.title} — ${site.name}`,
  description: project.value.description,
  ogTitle: `${project.value.title} — ${site.name}`,
  ogDescription: project.value.description
})
</script>

<template>
  <article v-if="project" class="project-page">
    <p class="kicker">PROJECT {{ project.number }} · {{ project.category }} · {{ project.year }}</p>
    <h1>{{ project.title }}</h1>
    <p class="lede">{{ project.description }}</p>
    <p class="meta" style="margin-top: 1rem">{{ project.technologies.join(' · ') }}</p>

    <section>
      <h2 class="kicker" style="margin-top: 3rem">Overview</h2>
      <p>{{ project.overview }}</p>
    </section>
    <section>
      <h2 class="kicker" style="margin-top: 2rem">Problem</h2>
      <p>{{ project.problem }}</p>
    </section>
    <section>
      <h2 class="kicker" style="margin-top: 2rem">Solution</h2>
      <p>{{ project.solution }}</p>
    </section>
    <section>
      <h2 class="kicker" style="margin-top: 2rem">Architecture</h2>
      <ArchitectureDiagram :layers="project.architecture" />
    </section>
    <section>
      <h2 class="kicker" style="margin-top: 2rem">Features</h2>
      <ul>
        <li v-for="item in project.features" :key="item">{{ item }}</li>
      </ul>
    </section>
    <section>
      <h2 class="kicker" style="margin-top: 2rem">Technology</h2>
      <p>{{ project.technologies.join(', ') }}</p>
    </section>
    <section>
      <h2 class="kicker" style="margin-top: 2rem">Development Process</h2>
      <ol>
        <li v-for="item in project.process" :key="item">{{ item }}</li>
      </ol>
    </section>
    <section v-if="project.screenshots.length">
      <h2 class="kicker" style="margin-top: 2rem">Screenshots</h2>
      <img v-for="src in project.screenshots" :key="src" :src="src" :alt="project.title + ' screenshot'">
    </section>
    <section v-if="project.results.length">
      <h2 class="kicker" style="margin-top: 2rem">Results</h2>
      <ul>
        <li v-for="item in project.results" :key="item">{{ item }}</li>
      </ul>
    </section>
    <div class="btn-row">
      <MagneticButton v-if="project.liveUrl" :href="project.liveUrl">LIVE WEBSITE</MagneticButton>
      <MagneticButton v-if="project.githubUrl" :href="project.githubUrl" ghost>GITHUB</MagneticButton>
      <MagneticButton href="/" ghost>BACK TO THE CITY</MagneticButton>
    </div>
  </article>
</template>
