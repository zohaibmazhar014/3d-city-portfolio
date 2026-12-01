<script setup lang="ts">
import { site } from '~/data/site'

const store = usePortfolioStore()

function explore() {
  document.getElementById('about')?.scrollIntoView({ behavior: store.reducedMotion ? 'auto' : 'smooth' })
}
</script>

<template>
  <section id="home" class="section" aria-labelledby="hero-title">
    <div class="section-inner">
      <p class="kicker">{{ site.role }}</p>
      <h1 id="hero-title" class="display">I BUILD THE WEB<br>FROM THE GROUND UP.</h1>
      <p class="lede">{{ site.summary }}</p>
      <div class="btn-row">
        <MagneticButton @click="explore">EXPLORE THE CITY</MagneticButton>
        <MagneticButton href="#work" ghost>VIEW MY WORK</MagneticButton>
      </div>
      <p class="status-dot" style="margin-top: 2rem">{{ site.status }}</p>
    </div>
  </section>
</template>
