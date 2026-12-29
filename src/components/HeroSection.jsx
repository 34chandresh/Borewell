import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowRight } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import HeroCutoutStory from './HeroCutoutStory'

gsap.registerPlugin(ScrollTrigger)

export default function HeroSection() {
  const sectionRef = useRef(null)
  const progressRef = useRef(0)
  const progressBarRef = useRef(null)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReducedMotion(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const proxy = { p: 0 }

    const applyProgress = (val) => {
      const clamped = Math.max(0, Math.min(1, val))
      progressRef.current = clamped

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${clamped})`
      }
    }

    applyProgress(0)

    const ctx = gsap.context(() => {
      gsap.to(proxy, {
        p: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => applyProgress(self.progress),
        },
      })
    }, section)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative h-[360vh] w-full bg-[#080d16] text-slate-50"
    >
      <div className="sticky top-0 flex h-[100dvh] w-full flex-col justify-between overflow-hidden pt-20 sm:pt-24">
        {/* Background Scroll-Scrubbed Drilling Video */}
        <HeroCutoutStory progressRef={progressRef} reducedMotion={reducedMotion} />

        {/* Left-Aligned Hero Copy */}
        <div className="relative z-10 flex flex-1 items-center">
          <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-8 lg:px-10">
            <div className="max-w-[490px] text-left">
              <h1 className="font-display text-[28px] leading-[1.08] font-bold tracking-[-0.02em] text-white uppercase sm:text-5xl lg:text-[52px]">
                RELIABLE BOREWELL DRILLING SOLUTIONS{' '}
                <span className="bg-gradient-to-r from-sky-200 via-[#38bdf8] to-[#0ea5e9] bg-clip-text text-transparent drop-shadow-[0_2px_12px_rgba(14,165,233,0.45)]">
                  IN VADODARA
                </span>
              </h1>

              <p className="mt-3.5 max-w-[450px] text-sm leading-relaxed text-slate-200 sm:mt-5 sm:text-lg">
                Advanced Technology. Expert Drilling. Reliable Water Solutions.
              </p>

              <div className="mt-5 sm:mt-8">
                <a
                  href="#services"
                  className="inline-flex items-center gap-2.5 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#080d16] shadow-xl shadow-white/15 transition-colors hover:bg-slate-200 sm:px-7 sm:py-4 sm:text-[15px]"
                >
                  Explore Our Services
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Indicator & Progress */}
        <div className="relative z-10 w-full bg-gradient-to-t from-[#080d16]/90 via-[#080d16]/55 to-transparent">
          <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-4 px-4 py-4 sm:gap-6 sm:px-8 sm:py-5 lg:px-10">
            <div className="flex items-center gap-2.5 font-mono text-[10px] tracking-[0.12em] text-slate-300 uppercase sm:gap-3 sm:text-[11px] sm:tracking-[0.14em]">
              <ArrowDown
                className={`h-3.5 w-3.5 shrink-0 text-white ${reducedMotion ? '' : 'animate-bounce'}`}
              />
              <span>Scroll down to experience the drilling story</span>
            </div>

            <div className="h-[2px] w-16 shrink-0 overflow-hidden bg-white/15 sm:w-28">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left bg-white"
                style={{ transform: 'scaleX(0)' }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}