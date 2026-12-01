<script setup lang="ts">
import { site } from '~/data/site'
import { sections } from '~/data/sections'

const store = usePortfolioStore()
const route = useRoute()
const reduced = useReducedMotion()
const { quality, webgl } = useDevicePerformance()
const { progress } = useScrollProgress()
const { message, visible } = useEasterEgg()
const observers: IntersectionObserver[] = []

useHead({
  title: site.seoTitle,
  link: [{ rel: 'canonical', href: site.siteUrl + route.path }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: site.name,
        jobTitle: site.role,
        url: site.siteUrl,
        email: site.email,
        address: site.location
      })
    }
  ]
})

useSeoMeta({
  title: site.seoTitle,
  description: site.seoDescription,
  ogTitle: site.seoTitle,
  ogDescription: site.seoDescription,
  ogType: 'website',
  ogUrl: site.siteUrl,
  ogImage: site.siteUrl + site.ogImage,
  twitterCard: 'summary_large_image',
  twitterTitle: site.seoTitle,
  twitterDescription: site.seoDescription
})

watch(reduced, (value) => {
  store.reducedMotion = value
}, { immediate: true })

watch(quality, (value) => {
  store.quality = value
})

watch(webgl, (value) => {
  store.webgl = value
})

watch(progress, (value) => {
  store.scrollProgress = value
})

onMounted(() => {
  store.reducedMotion = reduced.value
  store.quality = quality.value
  store.webgl = webgl.value

  const io = new IntersectionObserver((entries) => {
    const visibleSection = entries
      .filter(entry => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
    if (visibleSection?.target.id) store.setSection(visibleSection.target.id)
  }, { threshold: [0.25, 0.45, 0.6] })

  for (const section of sections) {
    const el = document.getElementById(section.id)
    if (el) {
      io.observe(el)
      observers.push(io)
    }
  }
})

onUnmounted(() => {
  observers[0]?.disconnect()
})
</script>

<template>
  <div>
    <a class="skip-link" href="#home">Skip to content</a>
    <Preloader />
    <ClientOnly>
      <LazyCityCanvas hydrate-on-idle />
    </ClientOnly>
    <FallbackCity v-show="!store.cityReady || !store.webgl || store.quality === 'css'" />
    <div class="grain" aria-hidden="true" />
    <SiteNav />
    <CityMap />
    <CompassNav v-if="route.path === '/'" />
    <CityHud v-if="route.path === '/'" />
    <LazyCustomCursor hydrate-on-idle />
    <main class="page-root">
      <NuxtPage />
    </main>
    <div v-if="visible" class="egg" role="status">{{ message }}</div>
  </div>
</template>
