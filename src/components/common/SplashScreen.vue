<template>
  <div
    class="splash fixed inset-0 z-[100] flex flex-col justify-between bg-paper p-6 md:p-10 cursor-pointer select-none"
    :class="{ 'is-leaving': leaving }"
    role="button"
    tabindex="0"
    aria-label="Skip intro"
    @click="finish"
    @keydown.enter.space.prevent="finish"
    @transitionend.self="onTransitionEnd"
  >
    <!-- top row -->
    <div class="flex items-center justify-between font-mono text-[0.7rem] tracking-[0.18em] uppercase text-mute">
      <span>Portfolio — {{ year }}</span>
      <span class="hidden sm:inline">Click anywhere to skip</span>
    </div>

    <!-- name -->
    <div class="text-center">
      <h1 class="font-display font-semibold leading-[0.9] text-[clamp(3rem,11vw,9.5rem)]">
        <span class="line"><span class="word" style="--d: 0.1s">Christina</span></span>
        <span class="line">
          <span class="word serif-accent text-aurora" style="--d: 0.25s">“Nina”</span>
          <span class="word" style="--d: 0.35s">&nbsp;Esico</span>
        </span>
      </h1>
      <p class="sub mt-6 font-mono text-xs md:text-sm tracking-[0.3em] uppercase text-mute">
        Aspiring Software Engineer
      </p>
    </div>

    <!-- counter + progress -->
    <div>
      <div class="flex items-end justify-between">
        <span class="font-mono text-xs text-dim">Loading experience</span>
        <span class="font-display font-light text-6xl md:text-8xl tabular-nums leading-none">
          {{ String(count).padStart(3, '0') }}
        </span>
      </div>
      <div class="mt-4 h-px w-full bg-ink/10 overflow-hidden">
        <div class="h-full bg-gradient-to-r from-sun via-peach to-lilac" :style="{ width: count + '%' }" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const emit = defineEmits(['reveal', 'done'])
const year = new Date().getFullYear()
const count = ref(0)
const leaving = ref(false)
let raf

function finish() {
  if (leaving.value) return
  count.value = 100
  leaving.value = true
  emit('reveal')
  // Fallback in case transitionend doesn't fire (e.g. reduced motion)
  setTimeout(() => emit('done'), 1400)
}

function onTransitionEnd() {
  if (leaving.value) emit('done')
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    finish()
    return
  }
  const duration = 2000
  const start = performance.now()
  const tick = (now) => {
    const t = Math.min(1, (now - start) / duration)
    // ease-in-out so the counter feels organic
    const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
    count.value = Math.round(eased * 100)
    if (t < 1) raf = requestAnimationFrame(tick)
    else setTimeout(finish, 250)
  }
  raf = requestAnimationFrame(tick)
})

onUnmounted(() => cancelAnimationFrame(raf))
</script>

<style scoped>
.splash {
  transition: clip-path 1.1s cubic-bezier(0.76, 0, 0.24, 1);
  clip-path: inset(0 0 0 0);
}
.splash.is-leaving {
  clip-path: inset(0 0 100% 0);
}

.line {
  display: block;
  overflow: hidden;
  padding-bottom: 0.08em;
}
.word {
  display: inline-block;
  transform: translateY(110%);
  animation: rise 1s cubic-bezier(0.16, 1, 0.3, 1) var(--d) forwards;
}
.sub {
  opacity: 0;
  animation: fade 1s ease 0.7s forwards;
}

@keyframes rise {
  to { transform: translateY(0); }
}
@keyframes fade {
  to { opacity: 1; }
}
</style>
