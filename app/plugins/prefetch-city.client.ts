export default defineNuxtPlugin(() => {
  if (typeof window === 'undefined') return

  const warm = () => {
    void import('~/utils/city/engine')
  }

  requestAnimationFrame(() => {
    const idle = window.requestIdleCallback
    if (typeof idle === 'function') idle(warm, { timeout: 700 })
    else window.setTimeout(warm, 120)
  })
})
