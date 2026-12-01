export function useScrollProgress() {
  const progress = ref(0)
  const y = ref(0)
  let ticking = false

  const read = () => {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
    y.value = window.scrollY
    progress.value = Math.min(1, Math.max(0, window.scrollY / max))
    ticking = false
  }

  const update = () => {
    if (ticking) return
    ticking = true
    requestAnimationFrame(read)
  }

  onMounted(() => {
    read()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update, { passive: true })
  })

  onUnmounted(() => {
    window.removeEventListener('scroll', update)
    window.removeEventListener('resize', update)
  })

  return { progress, y }
}
