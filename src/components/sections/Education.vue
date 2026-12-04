<template>
  <section id="education" class="section">
    <SectionHeading index="04" eyebrow="Education">
      Still learning,<br /><span class="serif-accent text-aurora">always.</span>
    </SectionHeading>

    <!-- degree -->
    <div v-for="edu in education" :key="edu.degree" v-reveal v-spotlight class="panel p-7 md:p-12">
      <div class="grid gap-10 lg:grid-cols-12">
        <div class="lg:col-span-7">
          <div class="flex flex-wrap items-center gap-3">
            <span class="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-sun to-coral text-ink">
              <Icon name="cap" :size="20" />
            </span>
            <span class="chip"><Icon name="calendar" :size="13" /> {{ edu.period }}</span>
          </div>
          <h3 class="mt-8 text-[clamp(1.8rem,3.4vw,3rem)] font-semibold leading-[1.02]">
            {{ edu.degreeMain }}
            <span v-if="edu.degreeSpec" class="block mt-2 serif-accent text-mute font-normal">{{ edu.degreeSpec }}</span>
          </h3>
          <p class="mt-5 text-lg text-ink/80">{{ edu.school }}</p>

          <div v-if="edu.honors.length" class="mt-8 flex flex-wrap gap-3">
            <span
              v-for="h in edu.honors"
              :key="h"
              class="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-medium text-paper"
            >
              <Icon name="award" :size="16" /> {{ h }}
            </span>
          </div>
        </div>

        <div class="lg:col-span-5 lg:border-l lg:border-ink/[0.07] lg:pl-10">
          <span class="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-dim">Relevant coursework</span>
          <div class="mt-5 flex flex-wrap gap-2">
            <span
              v-for="c in edu.coursework"
              :key="c"
              class="rounded-full border border-ink/10 px-3.5 py-1.5 text-sm text-ink/85 transition-colors duration-300 hover:border-peach hover:text-peach"
            >
              {{ c }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- certifications -->
    <div v-if="certs.length" class="mt-24">
      <div v-reveal class="mb-8 flex items-end justify-between gap-6">
        <div>
          <span class="eyebrow">Certifications</span>
          <h3 class="mt-4 text-3xl md:text-5xl font-semibold">
            {{ certs.length }} <span class="serif-accent text-mute font-normal">badges of</span> curiosity
          </h3>
        </div>
        <div class="hidden sm:flex gap-2">
          <button class="nav-btn" aria-label="Previous certificates" :disabled="atStart" @click="scrollRail(-1)">
            <Icon name="chevron-left" :size="20" />
          </button>
          <button class="nav-btn" aria-label="Next certificates" :disabled="atEnd" @click="scrollRail(1)">
            <Icon name="chevron-right" :size="20" />
          </button>
        </div>
      </div>

      <div ref="rail" v-reveal="100" class="rail" @scroll.passive="onRailScroll">
        <button
          v-for="(cert, i) in certs"
          :key="cert.name"
          class="cert panel text-left group"
          data-cursor="View"
          @click="open(i)"
        >
          <div class="relative aspect-[16/11] overflow-hidden rounded-[1.1rem] bg-paper-3">
            <img :src="cert.image" :alt="cert.name" loading="lazy" class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <span class="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-paper/70 backdrop-blur opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <Icon name="expand" :size="16" />
            </span>
          </div>
          <div class="p-4 pt-5">
            <span class="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-peach">{{ cert.date }}</span>
            <h4 class="mt-2 text-lg font-medium leading-snug tracking-tight">{{ cert.name }}</h4>
            <p class="mt-1 text-sm text-dim">{{ cert.issuer }}</p>
          </div>
        </button>
      </div>
    </div>

    <!-- lightbox -->
    <Teleport to="body">
      <Transition name="lightbox">
        <div
          v-if="current !== null"
          class="fixed inset-0 z-[150] flex items-center justify-center bg-paper/90 p-4 backdrop-blur-xl"
          role="dialog"
          aria-modal="true"
          :aria-label="certs[current].name"
          @click.self="close"
        >
          <button class="nav-btn absolute right-5 top-5" aria-label="Close" @click="close"><Icon name="close" :size="20" /></button>
          <button class="nav-btn absolute left-4 top-1/2 -translate-y-1/2 hidden sm:grid" aria-label="Previous" @click="step(-1)"><Icon name="chevron-left" :size="20" /></button>
          <button class="nav-btn absolute right-4 top-1/2 -translate-y-1/2 hidden sm:grid" aria-label="Next" @click="step(1)"><Icon name="chevron-right" :size="20" /></button>

          <figure class="lb-card w-full max-w-4xl">
            <img :src="certs[current].image" :alt="certs[current].name" class="max-h-[72vh] w-full rounded-2xl object-contain" />
            <figcaption class="mt-5 flex flex-wrap items-baseline justify-between gap-3">
              <div>
                <p class="text-xl font-medium">{{ certs[current].name }}</p>
                <p class="text-sm text-mute">{{ certs[current].issuer }} · {{ certs[current].date }}</p>
              </div>
              <span class="font-mono text-xs text-dim">{{ current + 1 }} / {{ certs.length }}</span>
            </figcaption>
          </figure>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { portfolioData as data } from '../../data/portfolio.js'
import SectionHeading from '../common/SectionHeading.vue'
import Icon from '../common/Icon.vue'

// Split the raw education data into display-friendly parts
const education = data.education.map((e) => {
  const [degreeMain, degreeSpec] = e.degree.split(/ with (?=Specialization)/)
  const honors = []
  let coursework = []
  e.achievements.forEach((a) => {
    if (/^Relevant Coursework:/i.test(a)) {
      coursework = a.replace(/^Relevant Coursework:\s*/i, '').split(',').map((s) => s.trim()).filter(Boolean)
    } else {
      honors.push(a)
    }
  })
  return { ...e, degreeMain, degreeSpec: degreeSpec ? `with ${degreeSpec}` : '', honors, coursework }
})

const certs = data.certifications || []

// rail
const rail = ref(null)
const atStart = ref(true)
const atEnd = ref(false)
function onRailScroll() {
  const el = rail.value
  if (!el) return
  atStart.value = el.scrollLeft < 8
  atEnd.value = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8
}
function scrollRail(dir) {
  const el = rail.value
  const card = el.querySelector('.cert')
  el.scrollBy({ left: dir * (card.offsetWidth + 16), behavior: 'smooth' })
}

// lightbox
const current = ref(null)
const open = (i) => {
  current.value = i
  document.body.style.overflow = 'hidden'
}
const close = () => {
  current.value = null
  document.body.style.overflow = ''
}
const step = (d) => (current.value = (current.value + d + certs.length) % certs.length)
function onKey(e) {
  if (current.value === null) return
  if (e.key === 'Escape') close()
  if (e.key === 'ArrowRight') step(1)
  if (e.key === 'ArrowLeft') step(-1)
}

onMounted(() => {
  window.addEventListener('keydown', onKey)
  onRailScroll()
})
onUnmounted(() => {
  window.removeEventListener('keydown', onKey)
  document.body.style.overflow = ''
})
</script>

<style scoped>
.rail {
  display: flex;
  gap: 1rem;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  padding-bottom: 1rem;
  scrollbar-width: none;
  mask-image: linear-gradient(90deg, #000 85%, transparent);
}
.rail::-webkit-scrollbar {
  display: none;
}
.cert {
  flex: 0 0 min(80vw, 22rem);
  scroll-snap-align: start;
  padding: 0.6rem;
  border-radius: 1.5rem;
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s ease;
}
.cert:hover {
  transform: translateY(-6px);
  border-color: rgba(255, 159, 110, 0.4);
}

.nav-btn {
  display: grid;
  place-items: center;
  width: 3rem;
  height: 3rem;
  border-radius: 999px;
  border: 1px solid var(--line-strong);
  color: var(--color-ink);
  background: rgba(255, 255, 255, 0.7);
  transition: background 0.3s ease, color 0.3s ease, opacity 0.3s ease;
}
.nav-btn:hover:not(:disabled) {
  background: var(--color-ink);
  color: var(--color-paper);
}
.nav-btn:disabled {
  opacity: 0.3;
}

.lightbox-enter-active,
.lightbox-leave-active {
  transition: opacity 0.35s ease;
}
.lightbox-enter-from,
.lightbox-leave-to {
  opacity: 0;
}
.lightbox-enter-active .lb-card {
  animation: pop 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}
@keyframes pop {
  from { transform: scale(0.94) translateY(20px); opacity: 0; }
}
</style>
