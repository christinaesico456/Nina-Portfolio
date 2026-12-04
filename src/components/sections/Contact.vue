<template>
  <section id="contact" class="section">
    <div v-reveal class="cta panel px-6 py-16 md:px-16 md:py-24 text-center">
      <div class="cta-glow" aria-hidden="true" />

      <span class="eyebrow justify-center">(05) Contact</span>
      <h2 class="mx-auto mt-8 max-w-5xl text-[clamp(2.8rem,8vw,7.5rem)] font-semibold leading-[0.92]">
        Let's build something
        <span class="serif-accent text-aurora">together.</span>
      </h2>
      <p class="mx-auto mt-8 max-w-xl text-lg text-mute">
        I'm actively looking for OJT and internship opportunities — and always happy to chat about
        collaborations, ideas, or a good café recommendation.
      </p>

      <!-- email -->
      <div class="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <a v-magnetic="0.2" :href="`mailto:${data.personal.email}`" class="btn btn-solid !px-7 !py-4 text-base">
          <Icon name="mail" :size="18" /> Say hello <Icon name="arrow" :size="18" />
        </a>
        <button class="btn btn-ghost !px-6 !py-4 text-base" @click="copyEmail">
          <Icon :name="copied ? 'check' : 'copy'" :size="18" :class="copied && 'text-emerald-400'" />
          <span class="font-mono text-sm">{{ copied ? 'Copied to clipboard!' : data.personal.email }}</span>
        </button>
      </div>
    </div>

    <!-- links grid -->
    <div class="mt-4 grid grid-cols-1 gap-4 md:grid-cols-12">
      <!-- profile -->
      <div v-reveal v-spotlight class="panel p-6 md:col-span-5 flex flex-col justify-between gap-8">
        <div class="flex items-center gap-4">
          <img :src="data.personal.profileImage" :alt="data.personal.fullName" class="h-16 w-16 rounded-2xl object-cover object-top" />
          <div>
            <p class="text-xl font-semibold tracking-tight">{{ data.personal.fullName }}</p>
            <p class="text-sm text-mute">{{ data.personal.role }}</p>
          </div>
        </div>
        <a :href="data.personal.resumeUrl" download class="btn btn-ghost w-full justify-between">
          <span class="flex items-center gap-2"><Icon name="download" :size="18" /> Download résumé</span>
          <span class="font-mono text-xs text-dim">PDF</span>
        </a>
      </div>

      <!-- socials -->
      <div class="md:col-span-7 grid grid-cols-2 gap-4">
        <a
          v-for="(s, i) in socials"
          :key="s.name"
          v-reveal="i * 70"
          v-spotlight
          :href="s.href"
          target="_blank"
          rel="noopener noreferrer"
          class="social panel group flex flex-col justify-between p-5 min-h-32"
          :style="{ '--brand': s.color, '--brand-fg': s.fg || '#fff' }"
        >
          <div class="flex items-start justify-between">
            <span class="icon grid h-11 w-11 place-items-center rounded-full border border-ink/10">
              <Icon :name="s.name" :size="18" />
            </span>
            <Icon name="arrow-up-right" :size="20" class="text-dim transition-all duration-500 group-hover:rotate-45 group-hover:text-ink" />
          </div>
          <div>
            <p class="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-dim">{{ s.label }}</p>
            <p class="mt-1 text-lg font-medium tracking-tight">{{ s.handle }}</p>
          </div>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { portfolioData as data } from '../../data/portfolio.js'
import Icon from '../common/Icon.vue'

const handle = (url) => url.replace(/\/$/, '').split('/').pop()

const socials = [
  { name: 'linkedin', label: 'LinkedIn', handle: 'Christina Esico', href: data.personal.linkedin, color: '#0a66c2' },
  { name: 'github', label: 'GitHub', handle: '@' + handle(data.personal.github), href: data.personal.github, color: '#1d1618', fg: '#fff' },
  { name: 'instagram', label: 'Instagram', handle: '@' + handle(data.personal.instagram), href: data.personal.instagram, color: '#e1306c' },
  { name: 'facebook', label: 'Facebook', handle: handle(data.personal.facebook), href: data.personal.facebook, color: '#1877f2' },
]

const copied = ref(false)
async function copyEmail() {
  try {
    await navigator.clipboard.writeText(data.personal.email)
    copied.value = true
    setTimeout(() => (copied.value = false), 2000)
  } catch {
    window.location.href = `mailto:${data.personal.email}`
  }
}
</script>

<style scoped>
.cta {
  border-radius: 2.5rem;
}
.cta-glow {
  position: absolute;
  inset: auto -20% -60% -20%;
  height: 120%;
  z-index: -1;
  background: radial-gradient(ellipse at center, rgba(255, 140, 90, 0.35), rgba(195, 167, 255, 0.12) 40%, transparent 70%);
  filter: blur(40px);
  animation: breathe 7s ease-in-out infinite alternate;
}
@keyframes breathe {
  to { transform: scale(1.1) translateY(-4%); opacity: 0.8; }
}

.social .icon {
  transition: background 0.4s ease, border-color 0.4s ease, color 0.4s ease;
}
.social:hover .icon {
  background: var(--brand);
  border-color: var(--brand);
  color: var(--brand-fg);
}
</style>
