const KONAMI = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a'
]

export function useEasterEgg() {
  const store = usePortfolioStore()
  const buffer = ref('')
  const keys: string[] = []
  const message = ref('')
  const visible = ref(false)
  let hideTimer: ReturnType<typeof setTimeout> | null = null

  const show = (text: string) => {
    message.value = text
    visible.value = true
    if (hideTimer) clearTimeout(hideTimer)
    hideTimer = setTimeout(() => {
      visible.value = false
    }, 4200)
  }

  const onKey = (event: KeyboardEvent) => {
    const target = event.target as HTMLElement | null
    if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return

    keys.push(event.key)
    if (keys.length > KONAMI.length) keys.shift()
    if (KONAMI.every((key, index) => keys[index] === key)) {
      store.developerMode = true
      show('DEVELOPER MODE\nThe city schematics are unlocked.')
      keys.length = 0
    }

    if (event.key.length === 1 && /[a-z]/i.test(event.key)) {
      buffer.value = (buffer.value + event.key.toLowerCase()).slice(-8)
      if (buffer.value.endsWith('sudo')) {
        show('ACCESS GRANTED.\nYou found the hidden layer.')
        buffer.value = ''
      }
    }
  }

  onMounted(() => {
    window.addEventListener('keydown', onKey)
  })

  onUnmounted(() => {
    window.removeEventListener('keydown', onKey)
    if (hideTimer) clearTimeout(hideTimer)
  })

  return { message, visible }
}
