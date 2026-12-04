<template>
  <footer class="theme-dark relative overflow-hidden border-t border-ink/[0.07]">
    <div class="mx-auto max-w-7xl px-5 pt-16 md:px-12">
      <div class="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <p class="max-w-sm text-mute">
          Designed &amp; built by {{ data.personal.fullName }} with Vue.js and Tailwind CSS.
        </p>

        <nav class="flex flex-wrap gap-x-8 gap-y-3 text-sm" aria-label="Footer">
          <a v-for="l in links" :key="l.id" :href="`#${l.id}`" class="link text-mute hover:text-ink">{{ l.label }}</a>
        </nav>

        <a href="#home" class="group inline-flex items-center gap-3 text-sm text-mute hover:text-ink">
          Back to top
          <span class="grid h-10 w-10 place-items-center rounded-full border border-ink/15 transition-all duration-500 group-hover:-translate-y-1 group-hover:bg-ink group-hover:text-paper">
            <Icon name="arrow-up" :size="16" />
          </span>
        </a>
      </div>

      <div class="mt-12 flex flex-wrap items-center justify-between gap-4 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-dim">
        <span>© {{ year }} {{ data.personal.shortName }}</span>
        <span class="flex items-center gap-2">
          <span class="h-1.5 w-1.5 rounded-full bg-emerald-400" /> {{ data.personal.availability }}
        </span>
      </div>
    </div>

    <!-- giant wordmark -->
    <div class="wordmark select-none" aria-hidden="true">
      <span>nina</span><span class="serif-accent">esico</span>
    </div>
  </footer>
</template>

<script setup>
import { portfolioData as data } from '../../data/portfolio.js'
import Icon from './Icon.vue'

const year = new Date().getFullYear()
const links = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Work' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]
</script>

<style scoped>
.wordmark {
  display: flex;
  justify-content: center;
  align-items: baseline;
  gap: 0.04em;
  margin-top: 2rem;
  margin-bottom: -0.22em;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: clamp(5rem, 22vw, 22rem);
  line-height: 0.8;
  letter-spacing: -0.06em;
  background: linear-gradient(180deg, rgba(244, 237, 228, 0.16), rgba(244, 237, 228, 0.02) 85%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.wordmark .serif-accent {
  font-weight: 400;
  letter-spacing: -0.03em;
}
.link {
  position: relative;
  transition: color 0.3s ease;
}
.link::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -3px;
  height: 1px;
  background: currentColor;
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}
.link:hover::after {
  transform: scaleX(1);
  transform-origin: left;
}
</style>
