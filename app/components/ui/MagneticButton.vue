<script setup lang="ts">
defineProps<{ href?: string; ghost?: boolean; submit?: boolean }>()
const store = usePortfolioStore()
const reduced = useReducedMotion()
const el = ref<HTMLElement | null>(null)
const dx = ref(0)
const dy = ref(0)

function onMove(event: PointerEvent) {
  if (reduced.value || !el.value) return
  const box = el.value.getBoundingClientRect()
  const cx = box.left + box.width / 2
  const cy = box.top + box.height / 2
  dx.value = (event.clientX - cx) * 0.18
  dy.value = (event.clientY - cy) * 0.18
}

function reset() {
  dx.value = 0
  dy.value = 0
}

function enter() {
  store.setHover('cta', 'go')
}

function leave() {
  reset()
  store.setHover(null)
}
</script>

<template>
  <NuxtLink
    v-if="href?.startsWith('/')"
    ref="el"
    :to="href"
    class="btn"
    :class="{ ghost }"
    :style="{ transform: `translate(${dx}px, ${dy}px)` }"
    @pointermove="onMove"
    @pointerenter="enter"
    @pointerleave="leave"
  >
    <slot />
    <span class="arrow" aria-hidden="true">→</span>
  </NuxtLink>
  <a
    v-else-if="href"
    ref="el"
    :href="href"
    class="btn"
    :class="{ ghost }"
    :style="{ transform: `translate(${dx}px, ${dy}px)` }"
    @pointermove="onMove"
    @pointerenter="enter"
    @pointerleave="leave"
  >
    <slot />
    <span class="arrow" aria-hidden="true">→</span>
  </a>
  <button
    v-else
    ref="el"
    :type="submit ? 'submit' : 'button'"
    class="btn"
    :class="{ ghost }"
    :style="{ transform: `translate(${dx}px, ${dy}px)` }"
    @pointermove="onMove"
    @pointerenter="enter"
    @pointerleave="leave"
  >
    <slot />
    <span class="arrow" aria-hidden="true">→</span>
  </button>
</template>
