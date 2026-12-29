import type { Directive } from 'vue'

interface ParallaxEntry {
  el: HTMLElement
  speed: number
  scale: number
}

const entries = new Set<ParallaxEntry>()
let rafId: number | null = null
let listening = false

const prefersReduced =
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

function updateAll() {
  rafId = null
  const vh = window.innerHeight || 800
  const vhCenter = vh / 2

  for (const item of entries) {
    const { el, speed, scale } = item
    const parent = el.parentElement ?? el
    const rect = parent.getBoundingClientRect()

    // Skip elements far outside viewport for smooth 60fps scrolling
    if (rect.bottom < -300 || rect.top > vh + 300) continue

    const elCenter = rect.top + rect.height / 2
    const delta = elCenter - vhCenter
    const offset = Math.max(-70, Math.min(70, delta * speed))

    if (scale > 1) {
      el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(${scale})`
    } else {
      el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`
    }
  }
}

function scheduleUpdate() {
  if (rafId !== null) return
  rafId = window.requestAnimationFrame(updateAll)
}

function ensureListeners() {
  if (listening || typeof window === 'undefined') return
  listening = true
  window.addEventListener('scroll', scheduleUpdate, { passive: true })
  window.addEventListener('resize', scheduleUpdate, { passive: true })
}

export interface ParallaxOptions {
  speed?: number
  scale?: number
}

/**
 * Scroll Speed / Parallax directive
 * Usage:
 *   v-parallax="{ speed: -0.14, scale: 1.18 }"  // window image parallax
 *   v-parallax="{ speed: 0.06 }"                // floating element parallax
 */
export const vParallax: Directive<HTMLElement, ParallaxOptions | number | undefined> = {
  mounted(el, binding) {
    if (prefersReduced) return

    const raw = binding.value
    const speed = typeof raw === 'number' ? raw : raw?.speed ?? -0.12
    const scale = typeof raw === 'object' && raw?.scale ? raw.scale : 1

    const entry: ParallaxEntry = { el, speed, scale }
    el.style.willChange = 'transform'
    entries.add(entry)
    ;(el as HTMLElement & { __parallaxEntry?: ParallaxEntry }).__parallaxEntry = entry

    ensureListeners()
    scheduleUpdate()
  },
  unmounted(el) {
    const entry = (el as HTMLElement & { __parallaxEntry?: ParallaxEntry }).__parallaxEntry
    if (entry) {
      entries.delete(entry)
      delete (el as HTMLElement & { __parallaxEntry?: ParallaxEntry }).__parallaxEntry
    }
  },
}
