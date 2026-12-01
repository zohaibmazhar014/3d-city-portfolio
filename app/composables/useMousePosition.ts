export function useMousePosition() {
  const x = ref(0)
  const y = ref(0)
  const nx = ref(0)
  const ny = ref(0)

  const onMove = (event: PointerEvent) => {
    x.value = event.clientX
    y.value = event.clientY
    nx.value = event.clientX / window.innerWidth * 2 - 1
    ny.value = -(event.clientY / window.innerHeight * 2 - 1)
  }

  onMounted(() => {
    window.addEventListener('pointermove', onMove, { passive: true })
  })

  onUnmounted(() => {
    window.removeEventListener('pointermove', onMove)
  })

  return { x, y, nx, ny }
}
