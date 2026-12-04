<template>
  <section id="projects" class="section">
    <SectionHeading index="03" eyebrow="Selected work">
      Things I've<br /><span class="serif-accent text-aurora">made.</span>
      <template #aside>
        Real projects that taught me how to turn a problem into something people can actually use.
      </template>
    </SectionHeading>

    <div class="stack">
      <article
        v-for="(p, i) in projects"
        :key="p.id"
        class="card panel"
        :style="{ '--i': i, '--a': p.theme[0], '--b': p.theme[1] }"
      >
        <div class="grid h-full grid-cols-1 lg:grid-cols-12">
          <!-- copy -->
          <div class="flex flex-col p-7 md:p-10 lg:col-span-7">
            <div class="flex items-center justify-between font-mono text-xs text-dim">
              <span>{{ String(i + 1).padStart(2, '0') }} / {{ String(projects.length).padStart(2, '0') }}</span>
              <span v-if="p.featured" class="chip !text-[0.62rem]">★ Featured</span>
            </div>

            <h3 class="mt-8 text-[clamp(2rem,4.2vw,3.6rem)] font-semibold leading-[0.95]">{{ p.name }}</h3>
            <p v-if="p.subtitle" class="mt-3 serif-accent text-2xl md:text-3xl text-mute">{{ p.subtitle }}</p>

            <p class="mt-6 max-w-xl text-mute leading-relaxed">{{ p.description }}</p>

            <div class="mt-6 rounded-2xl border border-ink/[0.07] bg-ink/[0.03] p-5">
              <span class="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-coral">The problem</span>
              <p class="mt-2 text-sm leading-relaxed text-ink/80">{{ p.problem }}</p>
            </div>

            <div class="mt-auto pt-8 flex flex-wrap items-center justify-between gap-4">
              <div class="flex flex-wrap gap-2">
                <span v-for="t in p.tech" :key="t" class="chip">{{ t }}</span>
              </div>
              <div class="flex gap-2">
                <a v-if="p.demo" :href="p.demo" target="_blank" rel="noopener noreferrer" class="btn btn-solid !py-2.5 !px-4 text-sm">
                  Live <Icon name="arrow-up-right" :size="16" />
                </a>
                <a v-if="p.hasCode" :href="p.github" target="_blank" rel="noopener noreferrer" class="btn btn-ghost !py-2.5 !px-4 text-sm">
                  <Icon name="github" :size="16" /> Code
                </a>
              </div>
            </div>
          </div>

          <!-- generative cover -->
          <div class="cover relative hidden overflow-hidden lg:col-span-5 lg:block" data-cursor="✦">
            <svg class="absolute inset-0 h-full w-full" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <defs>
                <linearGradient :id="`g${i}`" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" :stop-color="p.theme[0]" />
                  <stop offset="1" :stop-color="p.theme[1]" />
                </linearGradient>
              </defs>
              <rect width="400" height="500" :fill="`url(#g${i})`" />
              <!-- pattern varies per project -->
              <g v-if="i % 3 === 0" fill="none" stroke="#0c0a0d" stroke-opacity="0.22">
                <circle v-for="r in 12" :key="r" cx="320" cy="420" :r="r * 34" />
              </g>
              <g v-else-if="i % 3 === 1" fill="#0c0a0d" fill-opacity="0.18">
                <template v-for="row in 13" :key="row">
                  <circle v-for="col in 10" :key="col" :cx="col * 40 - 10" :cy="row * 40 - 10" :r="((row + col) % 5) + 2" />
                </template>
              </g>
              <g v-else stroke="#0c0a0d" stroke-opacity="0.2" stroke-width="18">
                <line v-for="n in 16" :key="n" :x1="n * 50 - 300" y1="0" :x2="n * 50 + 100" y2="500" />
              </g>
            </svg>
            <span class="initial">{{ p.name.charAt(0) }}</span>
            <span class="absolute bottom-6 left-6 right-6 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-ink/70">
              {{ p.tech.slice(0, 3).join(' · ') }}
            </span>
          </div>
        </div>
      </article>
    </div>

    <div v-reveal class="mt-16 flex flex-col items-center gap-5 text-center">
      <p class="text-mute">Want to see more of what I'm tinkering with?</p>
      <a v-magnetic :href="data.personal.github" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">
        <Icon name="github" :size="18" /> Explore my GitHub <Icon name="arrow" :size="18" />
      </a>
    </div>
  </section>
</template>

<script setup>
import { portfolioData as data } from '../../data/portfolio.js'
import SectionHeading from '../common/SectionHeading.vue'
import Icon from '../common/Icon.vue'

const themes = [
  ['#ffc56b', '#ff7a5c'],
  ['#c3a7ff', '#ff8a7a'],
  ['#ff9f6e', '#ffd9a8'],
]

// Only show a "Code" button for real repository links (not the template placeholder)
const isRealLink = (url) => !!url && !url.includes('yourusername')

const projects = data.projects.map((p, i) => {
  const [name, ...rest] = p.title.split(':')
  return {
    ...p,
    name: name.trim(),
    subtitle: rest.join(':').trim(),
    hasCode: isRealLink(p.github),
    theme: themes[i % themes.length],
  }
})
</script>

<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}
.card {
  position: sticky;
  top: calc(6.5rem + var(--i) * 1.5rem);
  min-height: min(36rem, 80vh);
  background: var(--color-paper-2);
  border-radius: 2rem;
  box-shadow: 0 -10px 50px -25px rgba(90, 50, 30, 0.35);
}
.card::before {
  /* accent glow at the top edge */
  content: "";
  position: absolute;
  inset: 0 0 auto 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--a), var(--b), transparent);
  opacity: 0.7;
}

.cover {
  margin: 0.75rem;
  border-radius: 1.5rem;
}
.cover svg {
  transition: transform 1.2s cubic-bezier(0.16, 1, 0.3, 1);
}
.card:hover .cover svg {
  transform: scale(1.06) rotate(-1deg);
}
.initial {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -55%);
  font-family: var(--font-serif);
  font-style: italic;
  font-size: 16rem;
  line-height: 1;
  color: #0c0a0d;
  mix-blend-mode: soft-light;
  opacity: 0.9;
  transition: transform 1.2s cubic-bezier(0.16, 1, 0.3, 1);
}
.card:hover .initial {
  transform: translate(-50%, -55%) scale(1.08) rotate(-4deg);
}

@media (max-width: 1023px) {
  .card {
    position: relative;
    top: auto;
    min-height: 0;
  }
}
</style>
