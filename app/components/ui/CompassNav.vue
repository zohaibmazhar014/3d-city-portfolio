<script setup lang="ts">
const store = usePortfolioStore()

function go(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: store.reducedMotion ? 'auto' : 'smooth' })
}
</script>

<template>
  <nav class="compass" aria-label="City compass">
    <a class="n" href="#skills" @click.prevent="go('skills')">TECH</a>
    <a class="w" href="#work" @click.prevent="go('work')">WORK</a>
    <a class="c" href="#home" @click.prevent="go('home')">CITY</a>
    <a class="e" href="#about" @click.prevent="go('about')">ABOUT</a>
    <a class="s" href="#contact" @click.prevent="go('contact')">CONTACT</a>
  </nav>
</template>
