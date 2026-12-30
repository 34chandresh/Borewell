import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

let cancelActiveScroll = null

function stopActiveScroll() {
  if (cancelActiveScroll) {
    cancelActiveScroll()
    cancelActiveScroll = null
  }
}

function animateScrollTo(getTargetY, durationMs = 650) {
  stopActiveScroll()

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.scrollTo({ top: Math.round(getTargetY()), behavior: 'instant' })
    return Promise.resolve()
  }

  return new Promise((resolve) => {
    let rafId = 0
    let done = false
    const startY = window.scrollY
    const startTime = performance.now()

    const cleanup = () => {
      if (done) return
      done = true
      cancelAnimationFrame(rafId)
      window.removeEventListener('wheel', onUserInterrupt)
      window.removeEventListener('touchstart', onUserInterrupt)
      if (cancelActiveScroll === cleanup) cancelActiveScroll = null
      resolve()
    }

    const onUserInterrupt = () => cleanup()

    cancelActiveScroll = cleanup
    window.addEventListener('wheel', onUserInterrupt, { passive: true, once: true })
    window.addEventListener('touchstart', onUserInterrupt, { passive: true, once: true })

    const step = (now) => {
      if (done) return
      const elapsed = now - startTime
      const t = Math.min(1, elapsed / durationMs)
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2

      const liveTargetY = getTargetY()
      const nextY = startY + (liveTargetY - startY) * eased
      window.scrollTo({ top: Math.round(nextY), behavior: 'instant' })

      if (t < 1) {
        rafId = requestAnimationFrame(step)
      } else {
        ScrollTrigger.refresh()
        window.scrollTo({ top: Math.round(getTargetY()), behavior: 'instant' })
        cleanup()
      }
    }

    rafId = requestAnimationFrame(step)
  })
}

export async function scrollToSection(href) {
  if (!href || !href.startsWith('#')) return

  if (href === '#home') {
    await animateScrollTo(() => 0, 620)
    return
  }

  window.dispatchEvent(new CustomEvent('amidhara:mount-all'))

  // Wait for lazy below-the-fold sections & GSAP pin spacers to mount before computing target Y
  const deadline = performance.now() + 1800
  while (performance.now() < deadline) {
    const unmounted = document.querySelectorAll('main > [aria-hidden="true"]').length
    const target = document.querySelector(href)
    if (unmounted === 0 && target && target.tagName === 'SECTION') {
      break
    }
    await new Promise((r) => requestAnimationFrame(r))
  }

  ScrollTrigger.refresh()
  await new Promise((r) => requestAnimationFrame(r))

  await animateScrollTo(() => {
    const el = document.querySelector(href)
    if (!el) return window.scrollY
    return Math.max(0, el.getBoundingClientRect().top + window.scrollY - 72)
  }, 680)
}
