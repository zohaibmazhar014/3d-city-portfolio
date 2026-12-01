<script setup lang="ts">
import { snippets, type LabTab } from '~/data/codeSnippets'

const tab = ref<LabTab>('architecture')
const current = computed(() => snippets.find(s => s.id === tab.value) || snippets[0]!)
</script>

<template>
  <section id="lab" class="section" aria-labelledby="lab-title">
    <div class="section-inner">
      <p class="kicker">06 — THE CODE LAB</p>
      <h2 id="lab-title" class="display" style="font-size: clamp(2.1rem, 5.4vw, 4.4rem)">WRITE LESS. MEAN MORE.</h2>
      <div class="tabs" role="tablist" style="margin-top: 1.6rem">
        <button
          v-for="item in snippets"
          :key="item.id"
          type="button"
          role="tab"
          :class="{ 'is-on': tab === item.id }"
          :aria-selected="tab === item.id"
          @click="tab = item.id"
        >
          {{ item.id.toUpperCase() }}
        </button>
      </div>
      <div class="editor" role="tabpanel">
        <header>
          <span>{{ current.filename }}</span>
          <span>{{ current.language }}</span>
        </header>
        <pre><code><template v-for="(line, i) in current.lines" :key="i"><span v-if="line.type === 'comment'" class="meta">{{ line.html }}</span><span v-else v-html="line.html" /><br></template></code></pre>
      </div>
    </div>
  </section>
</template>
