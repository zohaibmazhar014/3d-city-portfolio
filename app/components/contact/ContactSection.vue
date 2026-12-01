<script setup lang="ts">
import { site } from '~/data/site'

const store = usePortfolioStore()
</script>

<template>
  <section id="contact" class="section" aria-labelledby="contact-title">
    <div class="section-inner grid-2">
      <div>
        <p class="kicker">09 — COMMUNICATION HUB</p>
        <h2 id="contact-title" class="display" style="font-size: clamp(2.1rem, 5.4vw, 4.6rem)">LET'S BUILD SOMETHING.</h2>
        <p class="lede">Have an idea, product or digital experience in mind? Let's turn it into something real.</p>
        <div class="btn-row">
          <MagneticButton :href="`mailto:${site.email}`">START A PROJECT</MagneticButton>
          <MagneticButton :href="site.linkedin" ghost>LET'S CONNECT</MagneticButton>
        </div>
        <p class="meta" style="margin-top: 1.4rem">
          {{ site.email }} · {{ site.github }} · {{ site.linkedin }}
        </p>
      </div>
      <ContactForm @mouseenter="store.setHover('contact', 'go')" @mouseleave="store.setHover(null)" />
    </div>
  </section>
</template>
