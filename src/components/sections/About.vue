<template>
  <section id="about" class="section">
    <SectionHeading index="01" eyebrow="About me">
      A curious mind,<br />
      <span class="serif-accent text-aurora">one commit</span> at a time.
    </SectionHeading>

    <!-- scroll-lit intro paragraph -->
    <p ref="introEl" class="intro max-w-5xl text-[clamp(1.5rem,3.2vw,2.6rem)] font-medium leading-[1.25] tracking-[-0.02em]">
      <span
        v-for="(word, i) in words"
        :key="i"
        class="word"
        :class="{ lit: i < litCount }"
      >{{ word }}{{ ' ' }}</span>
    </p>

    <!-- bento -->
    <div class="mt-20 grid grid-cols-1 gap-4 md:grid-cols-6">
      <!-- stats -->
      <div
        v-for="(stat, i) in stats"
        :key="stat.label"
        v-reveal="i * 80"
        v-spotlight
        class="panel p-6 md:col-span-3 lg:col-span-2 flex flex-col justify-between min-h-44"
      >
        <span class="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-dim">{{ stat.label }}</span>
        <div class="mt-6 flex items-end justify-between gap-4">
          <span class="text-6xl md:text-7xl font-semibold tracking-[-0.05em] leading-none">
            {{ stat.value }}<span class="text-peach">{{ stat.suffix }}</span>
          </span>
          <span class="max-w-[10rem] text-right text-sm text-mute">{{ stat.note }}</span>
        </div>
      </div>

      <!-- highlights -->
      <div v-reveal v-spotlight class="panel p-6 md:p-8 md:col-span-6 lg:col-span-4">
        <span class="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-dim">What I bring</span>
        <ul class="mt-6 divide-y divide-ink/[0.08]">
          <li
            v-for="(h, i) in data.about.highlights"
            :key="h"
            class="group flex items-center gap-5 py-4 transition-colors duration-300"
          >
            <span class="font-mono text-xs text-dim group-hover:text-peach transition-colors">0{{ i + 1 }}</span>
            <span class="flex-1 text-lg md:text-xl tracking-tight text-ink/90 transition-transform duration-500 group-hover:translate-x-2">{{ h }}</span>
            <Icon name="arrow-up-right" :size="18" class="text-dim opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-peach" />
          </li>
        </ul>
      </div>

      <!-- learning now -->
      <div v-reveal="100" class="learning panel p-6 md:p-8 md:col-span-6 lg:col-span-2 flex flex-col">
        <div class="flex items-center justify-between">
          <span class="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-ink/60">Learning now</span>
          <span class="relative flex h-2.5 w-2.5">
            <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-paper/60" />
            <span class="relative inline-flex h-2.5 w-2.5 rounded-full bg-paper" />
          </span>
        </div>
        <ul class="mt-auto pt-10 space-y-2">
          <li v-for="item in data.about.learning" :key="item" class="text-2xl font-semibold tracking-tight leading-tight text-ink">
            {{ item }}
          </li>
        </ul>
      </div>

      <!-- interests -->
      <div v-reveal v-spotlight class="panel p-6 md:p-8 md:col-span-6">
        <div class="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <span class="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-dim">Things I'm into</span>
          <div class="flex flex-wrap gap-3">
            <span
              v-for="(interest, i) in data.about.interests"
              :key="interest"
              class="interest rounded-full border border-ink/10 px-5 py-2.5 text-base md:text-lg"
              :style="{ '--c': accent[i % accent.length] }"
            >
              {{ interest }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { portfolioData as data } from '../../data/portfolio.js'
import SectionHeading from '../common/SectionHeading.vue'
import Icon from '../common/Icon.vue'

const words = data.about.introduction.replace(/\s+/g, ' ').trim().split(' ')
const introEl = ref(null)
const litCount = ref(0)
const accent = ['#ffc56b', '#ff9f6e', '#ff6a4d', '#c3a7ff']

const stats = computed(() => [
  { label: 'Year level', value: '3', suffix: 'rd', note: 'BS Computer Science, Intelligent Systems' },
  { label: 'Projects shipped', value: data.projects.length, suffix: '+', note: 'From café discovery to deepfake detection' },
  { label: 'Certifications', value: data.certifications.length, suffix: '', note: 'AI, JavaScript, and hackathons' },
])

function update() {
  const el = introEl.value
  if (!el) return
  const r = el.getBoundingClientRect()
  const vh = window.innerHeight
  // 0 when the paragraph top hits 85% of viewport, 1 when its bottom reaches 45%
  const start = vh * 0.85
  const end = vh * 0.45
  const total = r.height + (start - end)
  const p = Math.min(1, Math.max(0, (start - r.top) / total))
  litCount.value = Math.round(p * words.length)
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    litCount.value = words.length
    return
  }
  window.addEventListener('scroll', update, { passive: true })
  update()
})
onUnmounted(() => window.removeEventListener('scroll', update))
</script>

<style scoped>
.word {
  color: rgba(29, 22, 24, 0.13);
  transition: color 0.4s ease;
}
.word.lit {
  color: var(--color-cream);
}

.learning {
  background: linear-gradient(150deg, #ffc56b 0%, #ff9f6e 45%, #ff7a5c 100%);
  border-color: transparent;
}

.interest {
  transition: background 0.35s ease, color 0.35s ease, border-color 0.35s ease, transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}
.interest:hover {
  background: var(--c);
  border-color: var(--c);
  color: #1d1618;
  transform: rotate(-3deg) scale(1.06);
}
</style>
