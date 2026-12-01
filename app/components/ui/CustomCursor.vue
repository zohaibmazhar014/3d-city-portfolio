<script setup lang="ts">
const store = usePortfolioStore()
const { x, y } = useMousePosition()
const reduced = useReducedMotion()
const coarse = ref(true)

const label = computed(() => {
  if (store.cursorState === 'view') return 'VIEW'
  if (store.cursorState === 'explore') return 'EXPLORE'
  if (store.cursorState === 'go') return "LET'S GO"
  return ''
})

onMounted(() => {
  coarse.value = window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 900
  if (!coarse.value && !reduced.value) document.documentElement.classList.add('has-cursor')
})

onUnmounted(() => {
  document.documentElement.classList.remove('has-cursor')
})
</script>

<template>
  <div
    v-if="!coarse && !reduced"
    class="cursor"
    :class="{ 'is-hover': store.cursorState !== 'default' }"
    :style="{ left: x + 'px', top: y + 'px' }"
    aria-hidden="true"
  >
    <em>{{ label }}</em>
  </div>
</template>
