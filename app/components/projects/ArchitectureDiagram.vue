<script setup lang="ts">
defineProps<{ layers: string[] }>()
</script>

<template>
  <div class="diagram" aria-label="Project architecture">
    <div v-for="(layer, index) in layers" :key="layer" class="node">
      <strong>{{ layer }}</strong>
      <span class="meta">{{ String(index + 1).padStart(2, '0') }}</span>
    </div>
  </div>
</template>
