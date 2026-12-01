// https://nuxt.com/docs/api/configuration/nuxt-config
const FONT_URL =
  'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400&family=Manrope:wght@400;500&family=Syne:wght@700&display=swap'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  modules: ['@pinia/nuxt'],
  css: ['~/assets/css/main.css'],
  components: [
    {
      path: '~/components',
      pathPrefix: false
    }
  ],
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'preload',
          as: 'style',
          href: FONT_URL,
          onload: 'this.onload=null;this.rel="stylesheet"'
        }
      ],
      noscript: [
        { innerHTML: `<link rel="stylesheet" href="${FONT_URL}">` }
      ],
      script: [
        {
          innerHTML:
            "try{if(sessionStorage.getItem('city-cached')==='1')document.documentElement.classList.add('city-warm')}catch(e){}",
          tagPosition: 'head'
        }
      ],
      meta: [
        { name: 'theme-color', content: '#07090D' },
        { name: 'color-scheme', content: 'dark light' }
      ]
    },
    pageTransition: false
  },
  nitro: {
    compressPublicAssets: true,
    prerender: {
      routes: ['/', '/projects/ecommerce-platform', '/projects/saas-application', '/projects/operations-dashboard', '/projects/creative-web-experience', '/projects/fullstack-application']
    },
    routeRules: {
      '/_nuxt/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
      '/favicon.svg': { headers: { 'cache-control': 'public, max-age=86400' } }
    }
  },
  experimental: {
    payloadExtraction: true
  },
  vite: {
    optimizeDeps: {
      include: ['three']
    },
    build: {
      cssCodeSplit: true,
      chunkSizeWarningLimit: 700
    }
  },
  typescript: {
    strict: true
  }
})
