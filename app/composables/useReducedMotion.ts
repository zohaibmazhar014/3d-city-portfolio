export function useReducedMotion() {
  const reduced = ref(false)
  let media: MediaQueryList | null = null

  const onChange = () => {
    reduced.value = media?.matches ?? false
  }

  onMounted(() => {
    media = window.matchMedia('(prefers-reduced-motion: reduce)')
    reduced.value = media.matches
    media.addEventListener('change', onChange)
  })

  onUnmounted(() => {
    media?.removeEventListener('change', onChange)
  })

  return reduced
}
