<template>
  <div
    v-if="enabled"
    ref="ring"
    class="cursor-ring"
    :class="{ 'is-hover': hovering, 'has-label': !!label, 'is-hidden': hidden }"
    aria-hidden="true"
  >
    <span v-if="label" class="font-mono text-[0.65rem] tracking-widest uppercase">{{ label }}</span>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const enabled = ref(false)
const ring = ref(null)
const hovering = ref(false)
const label = ref('')
const hidden = ref(true)

let x = 0, y = 0, rx = 0, ry = 0, raf

function onMove(e) {
  x = e.clientX
  y = e.clientY
  hidden.value = false
  const target = e.target.closest?.('a, button, [data-cursor], [role="button"], input, label')
  hovering.value = !!target
  label.value = target?.dataset?.cursor || ''
}

function loop() {
  rx += (x - rx) * 0.3
  ry += (y - ry) * 0.3
  if (ring.value) ring.value.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`
  raf = requestAnimationFrame(loop)
}

const onLeave = () => (hidden.value = true)

onMounted(() => {
  const fine = window.matchMedia('(pointer: fine)').matches
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!fine || reduced) return
  enabled.value = true
  window.addEventListener('pointermove', onMove, { passive: true })
  document.addEventListener('pointerleave', onLeave)
  raf = requestAnimationFrame(loop)
})

onUnmounted(() => {
  window.removeEventListener('pointermove', onMove)
  document.removeEventListener('pointerleave', onLeave)
  cancelAnimationFrame(raf)
})
</script>

<style scoped>
.cursor-ring {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 200;
  /* small soft dot that trails the pointer */
  width: 10px;
  height: 10px;
  border-radius: 999px;
  background: #f2583e;
  opacity: 0.85;
  pointer-events: none;
  display: grid;
  place-items: center;
  color: #1d1618;
  transition: width 0.35s cubic-bezier(0.16, 1, 0.3, 1), height 0.35s cubic-bezier(0.16, 1, 0.3, 1),
    background 0.3s ease, opacity 0.3s ease;
}
.cursor-ring.is-hover {
  width: 44px;
  height: 44px;
  background: rgba(255, 154, 102, 0.28);
  opacity: 1;
}
.cursor-ring.has-label {
  width: 84px;
  height: 84px;
  background: #ff9a66;
}
.cursor-ring.is-hidden {
  opacity: 0;
}
</style>
