<template>
  <div class="city-fallback" aria-hidden="true">
    <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" class="skyline">
      <rect width="1440" height="900" fill="#07090D" />
      <g fill="#10141B">
        <rect x="80" y="420" width="70" height="480" />
        <rect x="170" y="360" width="90" height="540" />
        <rect x="280" y="480" width="60" height="420" />
        <rect x="360" y="300" width="80" height="600" />
        <rect x="620" y="180" width="100" height="720" />
        <rect x="760" y="340" width="70" height="560" />
        <rect x="860" y="280" width="110" height="620" />
        <rect x="1020" y="400" width="80" height="500" />
        <rect x="1140" y="240" width="70" height="660" />
        <rect x="1240" y="380" width="120" height="520" />
      </g>
      <g fill="#4D9FFF" opacity="0.35">
        <rect v-for="n in 40" :key="n" :x="90 + (n * 31) % 1200" :y="260 + (n * 17) % 400" width="6" height="8" />
      </g>
    </svg>
  </div>
</template>

<style scoped>
.skyline {
  width: 100%;
  height: 100%;
  display: block;
}
</style>
