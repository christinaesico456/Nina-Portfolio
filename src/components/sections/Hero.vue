<template>
  <section id="home" ref="root" class="hero relative min-h-[100svh] overflow-x-clip" @pointermove="onPointer">
    <!-- background: aurora blobs, grid, spotlight -->
    <div class="hero-bg pointer-events-none absolute inset-0" aria-hidden="true">
      <div class="blob blob-1" :style="parallax(0.15)" />
      <div class="blob blob-2" :style="parallax(-0.1)" />
      <div class="blob blob-3" :style="parallax(0.08)" />
      <div class="grid-lines" />
      <div class="spot" :style="{ '--sx': mouse.x + 'px', '--sy': mouse.y + 'px' }" />
    </div>

    <div class="relative mx-auto grid min-h-[100svh] max-w-7xl grid-cols-1 items-center gap-12 px-5 pt-28 pb-24 md:px-12 lg:grid-cols-12">
      <!-- copy -->
      <div class="lg:col-span-7">
        <div class="in" style="--d: 0.1s">
          <span class="inline-flex items-center gap-2.5 rounded-full border border-ink/10 bg-white/60 px-4 py-2 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-mute backdrop-blur">
            <span class="relative flex h-2 w-2">
              <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span class="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {{ data.personal.availability }}
          </span>
        </div>

        <p class="in mt-8 font-mono text-sm uppercase tracking-[0.2em] text-mute" style="--d: 0.15s">Hello, I'm</p>
        <h1 class="mt-3 text-[clamp(3.4rem,8.6vw,8rem)] font-semibold leading-[0.88] tracking-[-0.05em]">
          <span class="line"><span class="in-up" style="--d: 0.2s">Christina</span></span>
          <span class="line">
            <span class="in-up" style="--d: 0.32s"><span class="serif-accent text-aurora pr-[0.06em]">Nina</span> Esico<span class="text-coral">.</span></span>
          </span>
        </h1>

        <p class="in mt-8 max-w-xl text-lg leading-relaxed text-mute md:text-xl" style="--d: 0.55s">
          {{ data.personal.role }} specializing in Intelligent Systems — turning ideas into clean,
          human-centered software with a touch of AI.
        </p>

        <div class="in mt-5 flex items-center gap-3 text-base md:text-lg" style="--d: 0.65s">
          <span class="h-px w-8 bg-ink/30" />
          <span class="text-mute">Currently a</span>
          <span class="relative inline-block min-w-[11ch] font-medium">
            <span :key="roleIndex" class="role-in inline-block">{{ roles[roleIndex] }}</span>
          </span>
        </div>

        <div class="in mt-10 flex flex-wrap items-center gap-3" style="--d: 0.85s">
          <a v-magnetic href="#projects" class="btn btn-solid">
            View my work <Icon name="arrow" :size="18" />
          </a>
          <a :href="data.personal.resumeUrl" download class="btn btn-ghost">
            <Icon name="download" :size="18" /> Résumé
          </a>
          <div class="ml-1 flex items-center gap-1">
            <a
              v-for="s in socials"
              :key="s.name"
              :href="s.href"
              :target="s.name === 'mail' ? undefined : '_blank'"
              rel="noopener noreferrer"
              :aria-label="s.label"
              class="grid h-11 w-11 place-items-center rounded-full text-mute transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/70 hover:text-ink"
            >
              <Icon :name="s.name" :size="18" />
            </a>
          </div>
        </div>
      </div>

      <!-- portrait -->
      <div class="relative mx-auto w-full max-w-[22rem] lg:col-span-5 lg:max-w-[26rem] in-scale" style="--d: 0.35s">
        <div class="portrait-wrap" :style="tilt">
          <div class="portrait-glow" />
          <div class="portrait">
            <img :src="data.personal.profileImage" :alt="`Portrait of ${data.personal.fullName}`" class="h-full w-full object-cover object-[50%_30%]" />
          </div>

          <!-- rotating badge -->
          <div class="badge">
            <svg viewBox="0 0 120 120" class="badge-text">
              <defs>
                <path id="circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
              </defs>
              <text>
                <textPath href="#circle" startOffset="0" textLength="286" lengthAdjust="spacing">OPEN TO OJT • INTERNSHIPS • COLLABS •</textPath>
              </text>
            </svg>
            <span class="badge-core"><Icon name="arrow-up-right" :size="22" /></span>
          </div>

          <!-- floating chips -->
          <span class="float-chip chip-a">✦ Python</span>
          <span class="float-chip chip-b">Vue.js</span>
          <span class="float-chip chip-c">AI / ML</span>
        </div>
      </div>
    </div>

    <!-- bottom meta row -->
    <div class="in absolute bottom-6 left-0 right-0 mx-auto hidden max-w-7xl items-center justify-between px-12 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-dim md:flex" style="--d: 1.1s">
      <span>CS · Intelligent Systems</span>
      <a href="#about" class="group flex items-center gap-3 hover:text-ink transition-colors">
        Scroll to explore
        <span class="scroll-pill"><span /></span>
      </a>
      <span>Class of {{ gradYear }}</span>
    </div>
  </section>
</template>

<script setup>
import { ref, reactive, computed, onMounted, onUnmounted } from 'vue'
import { portfolioData as data } from '../../data/portfolio.js'
import Icon from '../common/Icon.vue'

const roles = data.personal.roles
const roleIndex = ref(0)
const gradYear = (data.education[0]?.period.match(/Expected (\d{4})/) || [])[1] ?? ''

const socials = [
  { name: 'github', label: 'GitHub', href: data.personal.github },
  { name: 'linkedin', label: 'LinkedIn', href: data.personal.linkedin },
  { name: 'mail', label: 'Email', href: `mailto:${data.personal.email}` },
]

const root = ref(null)
const mouse = reactive({ x: -999, y: -999, nx: 0, ny: 0 })
const scrollY = ref(0)

function onPointer(e) {
  const r = root.value.getBoundingClientRect()
  mouse.x = e.clientX - r.left
  mouse.y = e.clientY - r.top
  mouse.nx = (e.clientX / window.innerWidth - 0.5) * 2
  mouse.ny = (e.clientY / window.innerHeight - 0.5) * 2
}

const parallax = (k) => ({
  transform: `translate3d(${mouse.nx * 40 * k * 3}px, ${scrollY.value * k + mouse.ny * 30 * k * 3}px, 0)`,
})
const tilt = computed(() => ({
  transform: `perspective(1200px) rotateY(${mouse.nx * 6}deg) rotateX(${-mouse.ny * 6}deg)`,
}))

const onScroll = () => (scrollY.value = window.scrollY)
let timer

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  timer = setInterval(() => (roleIndex.value = (roleIndex.value + 1) % roles.length), 2400)
})
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  clearInterval(timer)
})
</script>

<style scoped>
/* ---- background ---- */
.hero-bg {
  /* fade the glow/grid out so the hero blends into the next section (no hard edge) */
  -webkit-mask-image: linear-gradient(to bottom, #000 55%, transparent 100%);
  mask-image: linear-gradient(to bottom, #000 55%, transparent 100%);
}
.blob {
  position: absolute;
  border-radius: 999px;
  filter: blur(90px);
  opacity: 0.4;
  will-change: transform;
}
.blob-1 {
  width: 42rem; height: 42rem;
  top: -14rem; right: -10rem;
  background: radial-gradient(circle, #ff8a5c 0%, transparent 65%);
  animation: drift 18s ease-in-out infinite alternate;
}
.blob-2 {
  width: 36rem; height: 36rem;
  bottom: -16rem; left: -12rem;
  background: radial-gradient(circle, #b597ff 0%, transparent 65%);
  opacity: 0.32;
  animation: drift 22s ease-in-out infinite alternate-reverse;
}
.blob-3 {
  width: 24rem; height: 24rem;
  top: 30%; left: 40%;
  background: radial-gradient(circle, #ffbf5e 0%, transparent 65%);
  opacity: 0.3;
  animation: drift 16s ease-in-out infinite alternate;
}
@keyframes drift {
  to { translate: 4rem 3rem; scale: 1.15; }
}
.grid-lines {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(29, 22, 24, 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(29, 22, 24, 0.05) 1px, transparent 1px);
  background-size: 72px 72px;
  mask-image: radial-gradient(ellipse 70% 60% at 50% 40%, #000 30%, transparent 75%);
}
.spot {
  position: absolute;
  inset: 0;
  background: radial-gradient(500px circle at var(--sx) var(--sy), rgba(255, 154, 102, 0.12), transparent 60%);
}

/* ---- headline ---- */
.line {
  display: block;
  overflow: hidden;
  padding-bottom: 0.06em;
}
.in-up {
  display: inline-block;
  animation: up 1.1s cubic-bezier(0.16, 1, 0.3, 1) var(--d) both;
}
.in {
  animation: fade-up 1s cubic-bezier(0.16, 1, 0.3, 1) var(--d) both;
}
.in-scale {
  animation: scale-in 1.4s cubic-bezier(0.16, 1, 0.3, 1) var(--d) both;
}
@keyframes up {
  from { transform: translateY(110%); }
}
@keyframes fade-up {
  from { opacity: 0; transform: translateY(20px); }
}
@keyframes scale-in {
  from { opacity: 0; transform: scale(0.9) translateY(30px); filter: blur(10px); }
}

.role-in {
  animation: role-in 0.6s cubic-bezier(0.16, 1, 0.3, 1) both;
}
@keyframes role-in {
  from { opacity: 0; transform: translateY(60%); filter: blur(4px); }
}

/* ---- portrait ---- */
.portrait-wrap {
  position: relative;
  aspect-ratio: 4 / 5;
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
  transform-style: preserve-3d;
}
.portrait {
  position: absolute;
  inset: 0;
  border-radius: 999px 999px 2rem 2rem;
  overflow: hidden;
  background: #fff;
  border: 6px solid #fffaf4;
  box-shadow: 0 0 0 1px rgba(29, 22, 24, 0.08), 0 40px 80px -30px rgba(110, 60, 30, 0.45);
}
.portrait img {
  transition: transform 1.2s cubic-bezier(0.16, 1, 0.3, 1);
}
.portrait-wrap:hover .portrait img {
  transform: scale(1.04);
}
.portrait-glow {
  position: absolute;
  inset: -8%;
  border-radius: 999px 999px 3rem 3rem;
  background: conic-gradient(from 180deg, #ffbf5e, #f2583e, #b597ff, #ffbf5e);
  filter: blur(50px);
  opacity: 0.4;
  animation: spin 14s linear infinite;
}

.badge {
  position: absolute;
  left: -2.2rem;
  bottom: 12%;
  width: 7.5rem;
  height: 7.5rem;
  display: grid;
  place-items: center;
  border-radius: 999px;
  background: #1d1618;
  border: 4px solid #f7f1e9;
  transform: translateZ(40px);
}
.badge-text {
  position: absolute;
  inset: 0;
  animation: spin 16s linear infinite;
  fill: #f7f1e9;
  font-family: var(--font-mono);
  font-size: 9.6px;
  letter-spacing: 1.5px;
}
.badge-core {
  display: grid;
  place-items: center;
  width: 3rem;
  height: 3rem;
  border-radius: 999px;
  background: linear-gradient(135deg, #ffbf5e, #f2583e);
  color: #1d1618;
}

.float-chip {
  position: absolute;
  padding: 0.5rem 0.9rem;
  border-radius: 999px;
  background: rgba(255, 250, 244, 0.85);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(29, 22, 24, 0.1);
  box-shadow: 0 10px 30px -12px rgba(110, 60, 30, 0.35);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.06em;
  white-space: nowrap;
  transform: translateZ(60px);
  animation: bob 6s ease-in-out infinite;
}
.chip-a { top: 10%; right: -1.5rem; }
.chip-b { top: 46%; right: -2.5rem; animation-delay: -2s; color: #d9622f; }
.chip-c { top: 22%; left: -1.75rem; animation-delay: -4s; color: #7b54e0; }

@keyframes bob {
  50% { translate: 0 -10px; }
}
@keyframes spin {
  to { transform: rotate(360deg); }
}

.scroll-pill {
  position: relative;
  width: 1.25rem;
  height: 2rem;
  border-radius: 999px;
  border: 1px solid currentColor;
}
.scroll-pill span {
  position: absolute;
  left: 50%;
  top: 0.35rem;
  width: 3px;
  height: 6px;
  margin-left: -1.5px;
  border-radius: 3px;
  background: currentColor;
  animation: wheel 1.8s ease-in-out infinite;
}
@keyframes wheel {
  0% { opacity: 0; transform: translateY(0); }
  30% { opacity: 1; }
  100% { opacity: 0; transform: translateY(12px); }
}

@media (max-width: 640px) {
  .badge { left: -0.75rem; width: 6rem; height: 6rem; }
  .badge-text { font-size: 9px; }
  .chip-a, .chip-b { right: -0.5rem; }
  .chip-c { left: -0.5rem; }
}
</style>
