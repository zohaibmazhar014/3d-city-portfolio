<script setup lang="ts">
const error = useError()
</script>

<template>
  <div class="section">
    <div class="section-inner">
      <p class="kicker">SIGNAL LOST</p>
      <h1 class="display">{{ error?.statusCode || 404 }}</h1>
      <p class="lede">This district is not on the map.</p>
      <div class="btn-row">
        <MagneticButton href="/">RETURN TO THE CITY</MagneticButton>
      </div>
    </div>
  </div>
</template>
