import type { Directive } from 'vue'

const prefersReduced =
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

let sharedObserver: IntersectionObserver | null = null

function getObserver(): IntersectionObserver | null {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
    return null
  }
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries, observer) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        }
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -36px 0px',
      },
    )
  }
  return sharedObserver
}

export interface RevealOptions {
  delay?: number
  variant?: 'up' | 'fade' | 'scale' | 'left' | 'right'
}

export const vReveal: Directive<HTMLElement, RevealOptions | number | undefined> = {
  mounted(el, binding) {
    const raw = binding.value
    const delay = typeof raw === 'number' ? raw : raw?.delay ?? 0
    const variant = typeof raw === 'object' && raw?.variant ? raw.variant : 'up'

    el.classList.add('reveal', `reveal-${variant}`)
    if (delay > 0) {
      el.style.transitionDelay = `${delay}ms`
    }

    if (prefersReduced) {
      el.classList.add('is-visible')
      return
    }

    const observer = getObserver()
    if (!observer) {
      el.classList.add('is-visible')
      return
    }
    observer.observe(el)
  },
  unmounted(el) {
    sharedObserver?.unobserve(el)
  },
}
