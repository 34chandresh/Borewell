import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Droplets, Gauge, Layers, Radar } from 'lucide-react'
import { PROCESS_STEPS } from '../data/siteData'

gsap.registerPlugin(ScrollTrigger)

const STEP_VISUALS = [
  {
    icon: Radar,
    badge: 'Groundwater Survey',
    accent: 'from-sky-400/25 via-cyan-400/10 to-transparent',
    ringColor: 'rgba(56, 189, 248, 0.38)',
  },
  {
    icon: Gauge,
    badge: 'Hydraulic DTH / Rotary',
    accent: 'from-sky-400/22 via-blue-500/10 to-transparent',
    ringColor: 'rgba(56, 189, 248, 0.34)',
  },
  {
    icon: Layers,
    badge: 'ISI PVC / HDPE Casing',
    accent: 'from-cyan-400/22 via-sky-500/10 to-transparent',
    ringColor: 'rgba(34, 211, 238, 0.34)',
  },
  {
    icon: Droplets,
    badge: 'Pump & Water Testing',
    accent: 'from-emerald-400/20 via-sky-400/10 to-transparent',
    ringColor: 'rgba(52, 211, 153, 0.32)',
  },
]

// Layered stacking depth poses (depth 0 = active front card, 1..3 = stacked behind)
function getStackedPose(depth) {
  const poses = [
    { y: 24, z: 36, scale: 1, rotationX: 0, opacity: 1 },
    { y: -6, z: -36, scale: 0.95, rotationX: 2.5, opacity: 0.9 },
    { y: -34, z: -90, scale: 0.9, rotationX: 4.5, opacity: 0.78 },
    { y: -60, z: -145, scale: 0.85, rotationX: 6.5, opacity: 0.64 },
  ]
  return poses[depth] || poses[3]
}

// Normalized hold points along the 4.55s master timeline so dot clicks align cleanly
const STAGE_HOLD_PROGRESS = [0.85 / 4.55, 1.98 / 4.55, 3.12 / 4.55, 4.3 / 4.55]

export default function ProcessSection() {
  const sectionRef = useRef(null)
  const cardRefs = useRef([])
  const tiltRefs = useRef([])
  const glowRefs = useRef([])
  const progressBarRef = useRef(null)
  const scrollTriggerRef = useRef(null)
  const activeIdxRef = useRef(-1)

  const [activeIndex, setActiveIndex] = useState(0)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReducedMotion(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  const scrollToStage = useCallback((idx) => {
    const st = scrollTriggerRef.current
    const clamped = Math.max(0, Math.min(PROCESS_STEPS.length - 1, idx))
    if (st) {
      const targetY = st.start + STAGE_HOLD_PROGRESS[clamped] * (st.end - st.start)
      window.scrollTo({ top: targetY, behavior: 'smooth' })
      return
    }
    const section = sectionRef.current
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const total = PROCESS_STEPS.length

    const ctx = gsap.context(() => {
      if (reducedMotion) {
        // Accessible static layered view when reduced motion is enabled
        for (let i = 0; i < total; i++) {
          const el = cardRefs.current[i]
          if (!el) continue
          const depth = total - 1 - i
          gsap.set(el, {
            ...getStackedPose(depth),
            zIndex: 10 + i * 10,
            force3D: true,
            transformPerspective: 1400,
          })
        }
        setActiveIndex(total - 1)
        return
      }

      const getOffscreenY = () => Math.max(460, Math.round(window.innerHeight * 0.85))

      // Every card starts below the bottom edge of the screen with ascending z-index
      // so each incoming card naturally overlaps in front of all previous cards.
      for (let i = 0; i < total; i++) {
        const el = cardRefs.current[i]
        if (!el) continue
        gsap.set(el, {
          y: getOffscreenY(),
          z: 65,
          scale: 0.96,
          rotationX: 7,
          opacity: 1,
          zIndex: 10 + i * 10,
          force3D: true,
          transformPerspective: 1400,
        })
      }

      const masterTl = gsap.timeline({
        defaults: { force3D: true },
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=320%',
          pin: true,
          pinSpacing: true,
          scrub: 0.55,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${p})`
            }

            // Track whichever card is currently in foreground (or sliding in)
            const currentStage =
              p < 0.24 ? 0 : p < 0.49 ? 1 : p < 0.74 ? 2 : 3

            if (currentStage !== activeIdxRef.current) {
              activeIdxRef.current = currentStage
              setActiveIndex(currentStage)
              tiltRefs.current.forEach((tiltEl, cardIdx) => {
                if (tiltEl && cardIdx !== currentStage) {
                  gsap.to(tiltEl, {
                    rotationX: 0,
                    rotationY: 0,
                    duration: 0.3,
                    ease: 'power2.out',
                  })
                }
              })
            }
          },
        },
      })

      scrollTriggerRef.current = masterTl.scrollTrigger

      // Sequence timings (enter individually from bottom + brief hold before next card):
      // Card 0: 0.00 -> 0.70 (hold until 1.05)
      // Card 1: 1.05 -> 1.80 (hold until 2.18)
      // Card 2: 2.18 -> 2.93 (hold until 3.32)
      // Card 3: 3.32 -> 4.10 (hold until 4.55)
      const enterStarts = [0, 1.05, 2.18, 3.32]
      const enterDurations = [0.7, 0.75, 0.75, 0.78]

      for (let stepIdx = 0; stepIdx < total; stepIdx++) {
        const startT = enterStarts[stepIdx]
        const dur = enterDurations[stepIdx]
        const incomingEl = cardRefs.current[stepIdx]
        const frontPose = getStackedPose(0)

        // Slide incoming card smoothly upward from bottom into active foreground
        if (incomingEl) {
          masterTl.to(
            incomingEl,
            {
              y: frontPose.y,
              z: frontPose.z,
              scale: frontPose.scale,
              rotationX: frontPose.rotationX,
              opacity: frontPose.opacity,
              duration: dur,
              ease: 'power3.out',
            },
            startT
          )
        }

        // Simultaneously push all previously entered cards slightly smaller & higher behind
        for (let prevIdx = 0; prevIdx < stepIdx; prevIdx++) {
          const prevEl = cardRefs.current[prevIdx]
          if (!prevEl) continue
          const depth = stepIdx - prevIdx
          const backPose = getStackedPose(depth)

          masterTl.to(
            prevEl,
            {
              y: backPose.y,
              z: backPose.z,
              scale: backPose.scale,
              rotationX: backPose.rotationX,
              opacity: backPose.opacity,
              duration: dur,
              ease: 'power2.inOut',
            },
            startT
          )
        }
      }

      // Final hold spacer so Card 04 pauses briefly in foreground before unpinning
      masterTl.to({}, { duration: 0.45 }, 4.1)
    }, section)

    return () => {
      scrollTriggerRef.current = null
      ctx.revert()
    }
  }, [reducedMotion])

  const handleCardPointerMove = (e, cardIdx) => {
    if (reducedMotion || cardIdx !== activeIdxRef.current) return
    const tiltEl = tiltRefs.current[cardIdx]
    const glowEl = glowRefs.current[cardIdx]
    if (!tiltEl) return

    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5

    gsap.to(tiltEl, {
      rotationY: nx * 8,
      rotationX: -ny * 6,
      duration: 0.35,
      ease: 'power2.out',
      force3D: true,
    })

    if (glowEl) {
      const px = ((e.clientX - rect.left) / rect.width) * 100
      const py = ((e.clientY - rect.top) / rect.height) * 100
      glowEl.style.opacity = '1'
      glowEl.style.background = `radial-gradient(340px circle at ${px}% ${py}%, rgba(56, 189, 248, 0.16), transparent 65%)`
    }
  }

  const handleCardPointerLeave = (cardIdx) => {
    const tiltEl = tiltRefs.current[cardIdx]
    const glowEl = glowRefs.current[cardIdx]
    if (tiltEl) {
      gsap.to(tiltEl, {
        rotationX: 0,
        rotationY: 0,
        duration: 0.5,
        ease: 'power3.out',
        force3D: true,
      })
    }
    if (glowEl) {
      glowEl.style.opacity = '0'
    }
  }

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen flex-col justify-center overflow-hidden border-t border-zinc-900/80 bg-[#060911]/50 pt-16 pb-6 sm:pt-20 sm:pb-10"
    >
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl leading-[1.1] font-bold tracking-[-0.02em] text-sky-400 sm:text-4xl lg:text-[44px]">
            Working Process
          </h2>
          <p className="font-display mt-2 text-lg leading-snug font-semibold tracking-tight text-zinc-200 sm:mt-2.5 sm:text-2xl">
            From Groundwater Survey to Reliable Water Flow
          </p>
          <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:mt-2.5 sm:text-base">
            Most borewell drilling and pump installation projects across Vadodara complete within
            3–7 days through this 4-stage workflow.
          </p>
        </div>

        {/* Scroll-Driven Layered 3D Card Stacking Stage */}
        <div
          className="relative mx-auto mt-6 flex h-[340px] w-full items-center justify-center sm:mt-10 sm:h-[395px] lg:mt-12 lg:h-[420px]"
          style={{
            perspective: '1400px',
            perspectiveOrigin: '50% 42%',
          }}
        >
          {/* Ambient Soft Radial Glow */}
          <div
            className="pointer-events-none absolute top-1/2 left-1/2 h-[320px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-[400px] sm:w-[540px]"
            style={{ background: 'radial-gradient(closest-side, rgba(14,165,233,0.16), transparent)' }}
          />

          {/* Stacked Cards Container */}
          <div
            className="relative h-[272px] w-full max-w-[min(90vw,350px)] sm:h-[315px] sm:max-w-[490px] lg:h-[340px] lg:max-w-[560px]"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {PROCESS_STEPS.map((item, idx) => {
              const isActive = idx === activeIndex
              const visual = STEP_VISUALS[idx]
              const Icon = visual.icon

              return (
                <div
                  key={item.step}
                  ref={(el) => {
                    cardRefs.current[idx] = el
                  }}
                  onClick={() => scrollToStage(idx)}
                  className="absolute inset-0 cursor-pointer select-none"
                  style={{
                    transformStyle: 'preserve-3d',
                    willChange: 'transform, opacity',
                  }}
                >
                  <div
                    ref={(el) => {
                      tiltRefs.current[idx] = el
                    }}
                    onMouseMove={(e) => handleCardPointerMove(e, idx)}
                    onMouseLeave={() => handleCardPointerLeave(idx)}
                    className={`relative flex h-full w-full flex-col justify-between overflow-hidden rounded-3xl border p-5 transition-colors duration-300 sm:p-8 ${
                      isActive
                        ? 'border-sky-400/50 bg-gradient-to-br from-[#121c2e] via-[#0c1322] to-[#070b14] shadow-[0_32px_72px_-16px_rgba(0,0,0,0.92),0_0_44px_-12px_rgba(56,189,248,0.26)]'
                        : 'border-white/15 bg-gradient-to-br from-[#0e1524] via-[#0a101b] to-[#060910] shadow-[0_24px_56px_-14px_rgba(0,0,0,0.88)]'
                    }`}
                    style={{
                      transformStyle: 'preserve-3d',
                      backfaceVisibility: 'hidden',
                    }}
                  >
                    {/* Top Edge Highlight */}
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent" />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.06] via-transparent to-black/30" />

                    {/* Subtle Corner Wash */}
                    <div
                      className={`pointer-events-none absolute -top-12 -right-12 h-48 w-48 rounded-full bg-gradient-to-br ${visual.accent} blur-2xl`}
                    />

                    {/* Cursor Specular Highlight */}
                    <div
                      ref={(el) => {
                        glowRefs.current[idx] = el
                      }}
                      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
                    />

                    {/* Top Row: Step Badge, Label & Duration (remains visible when card stacks behind) */}
                    <div
                      className="relative z-10 flex items-center justify-between gap-3"
                      style={{ transform: 'translateZ(24px)' }}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="font-mono flex h-11 w-11 items-center justify-center rounded-2xl border border-white/25 bg-[#070b13]/90 text-base font-bold text-white shadow-lg sm:h-12 sm:w-12"
                          style={{
                            boxShadow: isActive
                              ? `0 10px 26px -6px ${visual.ringColor}`
                              : '0 8px 18px -6px rgba(0,0,0,0.7)',
                          }}
                        >
                          {item.step}
                        </div>
                        <span className="font-display text-xs font-semibold tracking-wide text-sky-300 sm:text-sm">
                          {visual.badge}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="rounded-lg border border-zinc-700/80 bg-zinc-900/90 px-2.5 py-1 font-mono text-[11px] text-zinc-300">
                          {item.duration}
                        </span>
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-400/10 text-sky-300">
                          <Icon className="h-4 w-4" />
                        </div>
                      </div>
                    </div>

                    {/* Center Content */}
                    <div
                      className="relative z-10 my-auto pt-3"
                      style={{ transform: 'translateZ(34px)' }}
                    >
                      <h3 className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-zinc-300 sm:mt-3 sm:text-[15px]">
                        {item.description}
                      </p>
                    </div>

                    {/* Bottom Footer */}
                    <div
                      className="relative z-10 flex items-center justify-between border-t border-white/10 pt-3.5"
                      style={{ transform: 'translateZ(16px)' }}
                    >
                      <span className="font-mono text-[11px] tracking-[0.14em] text-zinc-400 uppercase">
                        Stage {item.step} of 04
                      </span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Bottom Stage Progress Indicator */}
        <div className="mx-auto mt-3 flex max-w-xs flex-col items-center gap-2.5">
          <div className="flex items-center gap-2">
            {PROCESS_STEPS.map((item, idx) => (
              <button
                key={item.step}
                type="button"
                aria-label={`Jump to stage ${item.step}: ${item.title}`}
                onClick={() => scrollToStage(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === activeIndex ? 'w-8 bg-sky-400' : 'w-2 bg-zinc-700 hover:bg-zinc-500'
                }`}
              />
            ))}
          </div>
          <div className="h-[2px] w-36 overflow-hidden rounded-full bg-white/10">
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left bg-sky-400"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
