const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const finePointer = () => window.matchMedia('(pointer: fine)').matches

// Fade/slide elements in once they enter the viewport.
// Usage: v-reveal  or  v-reveal="150" (delay in ms)
let revealObserver
function getRevealObserver() {
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            revealObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
  }
  return revealObserver
}

export const reveal = {
  mounted(el, binding) {
    el.classList.add('reveal')
    if (binding.value) el.style.transitionDelay = `${binding.value}ms`
    if (reducedMotion()) {
      el.classList.add('is-in')
      return
    }
    getRevealObserver().observe(el)
  },
  unmounted(el) {
    revealObserver?.unobserve(el)
  },
}

// Cursor-following glow: sets --mx / --my on the element. Pair with the .spotlight class.
export const spotlight = {
  mounted(el) {
    el.classList.add('spotlight')
    el._spot = (e) => {
      const r = el.getBoundingClientRect()
      el.style.setProperty('--mx', `${e.clientX - r.left}px`)
      el.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    el.addEventListener('pointermove', el._spot)
  },
  unmounted(el) {
    el.removeEventListener('pointermove', el._spot)
  },
}

// Element drifts slightly toward the cursor. Usage: v-magnetic or v-magnetic="0.3"
export const magnetic = {
  mounted(el, binding) {
    if (!finePointer() || reducedMotion()) return
    const strength = binding.value ?? 0.25
    el._magMove = (e) => {
      const r = el.getBoundingClientRect()
      const x = e.clientX - r.left - r.width / 2
      const y = e.clientY - r.top - r.height / 2
      el.style.transform = `translate(${x * strength}px, ${y * strength}px)`
    }
    el._magLeave = () => {
      el.style.transform = ''
    }
    el.addEventListener('pointermove', el._magMove)
    el.addEventListener('pointerleave', el._magLeave)
  },
  unmounted(el) {
    if (!el._magMove) return
    el.removeEventListener('pointermove', el._magMove)
    el.removeEventListener('pointerleave', el._magLeave)
  },
}

export default {
  install(app) {
    app.directive('reveal', reveal)
    app.directive('spotlight', spotlight)
    app.directive('magnetic', magnetic)
  },
}
