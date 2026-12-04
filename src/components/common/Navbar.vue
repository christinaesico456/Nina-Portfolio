<template>
  <!-- scroll progress -->
  <div class="fixed top-0 left-0 right-0 z-[60] h-[2px] pointer-events-none">
    <div class="h-full origin-left bg-gradient-to-r from-sun via-peach to-lilac" :style="{ transform: `scaleX(${progress})` }" />
  </div>

  <header class="fixed top-4 left-0 right-0 z-50 px-4 nav-in">
    <nav
      class="mx-auto flex max-w-5xl items-center justify-between gap-4 rounded-full border px-2 py-2 pl-5 transition-all duration-500"
      :class="scrolled ? 'border-ink/10 bg-paper/70 backdrop-blur-xl shadow-[0_10px_40px_-15px_rgba(0,0,0,0.8)]' : 'border-transparent bg-transparent'"
      aria-label="Main"
    >
      <!-- logo -->
      <a href="#home" class="group flex items-center gap-2.5" aria-label="Back to top">
        <span class="grid h-8 w-8 place-items-center rounded-full bg-ink text-paper transition-transform duration-500 group-hover:rotate-[360deg]">
          <span class="serif-accent text-lg leading-none -mt-0.5">n</span>
        </span>
        <span class="hidden sm:block font-medium tracking-tight">{{ data.personal.shortName }}</span>
      </a>

      <!-- desktop links -->
      <ul class="relative hidden md:flex items-center gap-1 text-sm">
        <li v-for="item in navItems" :key="item.id">
          <a
            :href="`#${item.id}`"
            class="relative block rounded-full px-4 py-2 transition-colors duration-300"
            :class="active === item.id ? 'text-paper' : 'text-mute hover:text-ink'"
          >
            <span
              class="absolute inset-0 rounded-full bg-ink transition-all duration-500"
              :class="active === item.id ? 'opacity-100 scale-100' : 'opacity-0 scale-75'"
            />
            <span class="relative">{{ item.label }}</span>
          </a>
        </li>
      </ul>

      <div class="flex items-center gap-2">
        <a href="#contact" class="btn btn-solid !py-2.5 !px-5 text-sm hidden sm:inline-flex">
          Let's talk <Icon name="arrow" :size="16" />
        </a>
        <button
          class="md:hidden grid h-10 w-10 place-items-center rounded-full border border-ink/15"
          :aria-expanded="open"
          aria-label="Toggle menu"
          @click="open = !open"
        >
          <Icon :name="open ? 'close' : 'menu'" :size="18" />
        </button>
      </div>
    </nav>
  </header>

  <!-- mobile overlay -->
  <Transition name="menu">
    <div v-if="open" class="fixed inset-0 z-40 bg-paper/95 backdrop-blur-xl md:hidden flex flex-col justify-center px-8">
      <ul class="space-y-2">
        <li v-for="(item, i) in [...navItems, { id: 'contact', label: 'Contact' }]" :key="item.id" class="menu-item" :style="{ '--i': i }">
          <a :href="`#${item.id}`" class="flex items-baseline gap-4 py-2 text-5xl font-semibold tracking-tight" @click="open = false">
            <span class="font-mono text-xs text-dim">0{{ i + 1 }}</span>
            <span :class="active === item.id && 'serif-accent text-aurora'">{{ item.label }}</span>
          </a>
        </li>
      </ul>
      <div class="mt-12 flex gap-3">
        <a v-for="s in socials" :key="s.name" :href="s.href" target="_blank" rel="noopener noreferrer"
          class="grid h-12 w-12 place-items-center rounded-full border border-ink/15" :aria-label="s.name">
          <Icon :name="s.name" :size="18" />
        </a>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { portfolioData as data } from '../../data/portfolio.js'
import Icon from './Icon.vue'

const navItems = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Work' },
  { id: 'education', label: 'Education' },
]

const socials = [
  { name: 'github', href: data.personal.github },
  { name: 'linkedin', href: data.personal.linkedin },
  { name: 'instagram', href: data.personal.instagram },
]

const open = ref(false)
const active = ref('home')
const scrolled = ref(false)
const progress = ref(0)

watch(open, (v) => (document.body.style.overflow = v ? 'hidden' : ''))

function onScroll() {
  scrolled.value = window.scrollY > 30
  const max = document.documentElement.scrollHeight - window.innerHeight
  progress.value = max > 0 ? window.scrollY / max : 0

  const probe = window.scrollY + window.innerHeight * 0.35
  let current = 'home'
  for (const id of ['home', ...navItems.map((i) => i.id), 'contact']) {
    const el = document.getElementById(id)
    if (el && el.offsetTop <= probe) current = id
  }
  active.value = current
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
.nav-in {
  animation: nav-in 1s cubic-bezier(0.16, 1, 0.3, 1) 0.6s both;
}
@keyframes nav-in {
  from { opacity: 0; transform: translateY(-20px); }
}

.menu-enter-active,
.menu-leave-active {
  transition: opacity 0.4s ease;
}
.menu-enter-from,
.menu-leave-to {
  opacity: 0;
}
.menu-enter-active .menu-item {
  animation: item-in 0.6s cubic-bezier(0.16, 1, 0.3, 1) calc(var(--i) * 60ms) both;
}
@keyframes item-in {
  from { opacity: 0; transform: translateY(24px); }
}
</style>
