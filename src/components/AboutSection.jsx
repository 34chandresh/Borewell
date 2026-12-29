import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { BorewellPartDiagram } from './BorewellPartsArtwork'

const BOREWELL_PARTS = [
  {
    id: 'dth-bit',
    step: '01',
    name: 'Tungsten DTH Hammer & Bit',
    description:
      'High-impact pneumatic percussion hammer fitted with tungsten-carbide inserts to fracture hard basalt and granite strata cleanly.',
    material: 'Forged Alloy + Carbide',
    rating: '6.5″–12″ Ø · 350 PSI',
  },
  {
    id: 'drill-rod',
    step: '02',
    name: 'Seamless API Drill Rod Pipe',
    description:
      'Heavy-wall steel drill pipes carry high rotary torque and 1,200 CFM compressed air down to the DTH hammer while flushing rock cuttings upward.',
    material: 'Heat-Treated Chrome Steel',
    rating: '20 ft Joints · API Thread',
  },
  {
    id: 'casing-pipe',
    step: '03',
    name: 'Ribbed uPVC & MS Casing Pipe',
    description:
      'Corrosion-proof casing seals off loose topsoil, clay, and weathered overburden so borehole walls never collapse or mix contaminated runoff.',
    material: 'ISI Schedule-80 uPVC / MS',
    rating: 'Anti-Collapse · Food-Grade',
  },
  {
    id: 'screen-filter',
    step: '04',
    name: 'Laser-Slotted Screen Filter',
    description:
      'Precision vertical micro-slots paired with pea-gravel packing let clean groundwater enter freely while blocking sand and silt from entering the pump.',
    material: 'Laser-Slotted Rigid uPVC',
    rating: '1.5 mm Slot · Silt Shield',
  },
  {
    id: 'submersible-pump',
    step: '05',
    name: 'Multi-Stage Submersible Pump',
    description:
      'Water-lubricated stainless steel multi-stage impeller pump matched to static water level and LPH yield for vibration-free continuous delivery.',
    material: 'SS-304 Impeller + Copper',
    rating: '3–25 HP · Up to 45,000 LPH',
  },
  {
    id: 'wellhead-assembly',
    step: '06',
    name: 'Sanitary Wellhead Cap & Column',
    description:
      'Bolted waterproof flange, non-return check valve, GI/HDPE riser pipe, and pressure gauge keep groundwater sealed and ready for distribution.',
    material: 'Cast Iron Flange + HDPE',
    rating: 'Bentonite Grout · Zero Leak',
  },
]

const ABOUT_HIGHLIGHTS = [
  'Experienced and certified professionals',
  'Modern equipment and technology',
  'Transparent pricing with no hidden costs',
  '24/7 customer support and emergency services',
  '100% customer satisfaction guarantee',
]

const MILESTONES = [
  { value: '25+', label: 'Years Experience' },
  { value: '4,800+', label: 'Borewells Drilled' },
  { value: '98.4%', label: 'Water Strike Rate' },
]

export default function AboutSection() {
  const sectionRef = useRef(null)
  const [isDesktop, setIsDesktop] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const sync = () => setIsDesktop(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  })

  const maxOffset = (BOREWELL_PARTS.length - 1) * 100
  const scrollX = useTransform(smoothProgress, [0, 1], ['0%', `-${maxOffset}%`])
  const progressScale = useTransform(smoothProgress, [0, 1], [1 / BOREWELL_PARTS.length, 1])

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    if (!isDesktop) return
    const nextIdx = Math.min(
      BOREWELL_PARTS.length - 1,
      Math.max(0, Math.round(latest * (BOREWELL_PARTS.length - 1)))
    )
    setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx))
  })

  const selectPart = (idx) => {
    const clamped = Math.min(BOREWELL_PARTS.length - 1, Math.max(0, idx))
    setActiveIndex(clamped)

    if (isDesktop && sectionRef.current) {
      const rect = sectionRef.current.getBoundingClientRect()
      const sectionTop = rect.top + window.scrollY
      const scrollableSpan = Math.max(1, sectionRef.current.offsetHeight - window.innerHeight)
      const targetTop = sectionTop + (clamped / (BOREWELL_PARTS.length - 1)) * scrollableSpan
      window.scrollTo({ top: targetTop, behavior: 'smooth' })
    }
  }

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-x-clip border-t border-white/10 bg-[#070b12]/48 py-16 text-slate-50 sm:py-24 lg:h-[260vh] lg:py-0"
    >
      <div className="lg:sticky lg:top-0 lg:flex lg:min-h-screen lg:items-center lg:pt-20 lg:pb-10">
        {/* Subtle Ambient Glows */}
        <div
          className="pointer-events-none absolute -top-24 left-[-6%] h-96 w-96 rounded-full"
          style={{ background: 'radial-gradient(closest-side, rgba(255,255,255,0.05), transparent)' }}
        />
        <div
          className="pointer-events-none absolute right-[-6%] bottom-[-10%] h-96 w-96 rounded-full"
          style={{ background: 'radial-gradient(closest-side, rgba(14,165,233,0.07), transparent)' }}
        />

        <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 sm:px-6 md:px-8 lg:px-10">
          <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-14">
            {/* LEFT: Borewell Parts Cards with Horizontal Slide Scroll Animation */}
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="w-full min-w-0 lg:col-span-6"
            >
              <div className="mx-auto w-full max-w-[440px] min-w-0 rounded-3xl border border-white/10 bg-[#101621]/95 p-3.5 shadow-2xl shadow-black/75 sm:max-w-[540px] sm:p-5 md:p-6 lg:max-w-none lg:p-7">
                {/* Deck Header */}
                <div className="mb-3.5 flex items-center justify-between gap-2 sm:mb-5 sm:gap-3">
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] font-semibold tracking-[0.14em] text-white/80 uppercase sm:text-xs sm:tracking-[0.16em]">
                      Borewell Parts · {BOREWELL_PARTS[activeIndex].step} / 0
                      {BOREWELL_PARTS.length}
                    </div>
                    <h3 className="font-display mt-0.5 truncate text-base font-bold text-white sm:mt-1 sm:text-xl lg:text-2xl">
                      Inside Every Borewell Assembly
                    </h3>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                    <button
                      type="button"
                      onClick={() => selectPart(activeIndex - 1)}
                      disabled={activeIndex === 0}
                      aria-label="Previous borewell part"
                      className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/15 bg-white/[0.05] text-slate-200 transition hover:border-white/60 hover:text-white disabled:cursor-not-allowed disabled:opacity-35 sm:h-10 sm:w-10"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => selectPart(activeIndex + 1)}
                      disabled={activeIndex === BOREWELL_PARTS.length - 1}
                      aria-label="Next borewell part"
                      className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/15 bg-white/[0.05] text-slate-200 transition hover:border-white/60 hover:text-white disabled:cursor-not-allowed disabled:opacity-35 sm:h-10 sm:w-10"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Horizontal Sliding Part Card Viewport */}
                <div className="w-full min-w-0 overflow-hidden rounded-2xl">
                  <motion.div
                    className="flex w-full"
                    style={isDesktop ? { x: scrollX } : undefined}
                    animate={!isDesktop ? { x: `-${activeIndex * 100}%` } : undefined}
                    transition={{ type: 'spring', stiffness: 220, damping: 28 }}
                  >
                    {BOREWELL_PARTS.map((part) => (
                      <article key={part.id} className="w-full min-w-full shrink-0">
                        <div className="w-full rounded-2xl border border-white/10 bg-[#0B0F14]/90 p-3.5 sm:p-5 lg:p-6">
                          <BorewellPartDiagram partId={part.id} />

                          <div className="mt-3.5 flex items-start justify-between gap-2 sm:mt-4 lg:mt-5 lg:items-center lg:gap-3">
                            <h4 className="font-display min-w-0 text-base leading-snug font-bold text-white sm:text-xl lg:text-[26px]">
                              {part.name}
                            </h4>
                            <span className="shrink-0 pt-0.5 font-mono text-[10px] font-semibold text-slate-400 sm:text-xs lg:pt-0">
                              PART {part.step}
                            </span>
                          </div>

                          <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:mt-2.5 sm:min-h-[54px] sm:text-sm lg:min-h-[68px] lg:text-base">
                            {part.description}
                          </p>

                          <div className="mt-3.5 grid grid-cols-2 gap-3 border-t border-white/10 pt-3 sm:mt-4 sm:gap-4 sm:pt-4 lg:mt-5">
                            <div className="min-w-0">
                              <div className="font-mono text-[9px] tracking-[0.12em] text-slate-400 uppercase sm:text-[10px] sm:tracking-[0.14em]">
                                Material
                              </div>
                              <div className="mt-0.5 break-words text-xs font-semibold text-white sm:text-sm">
                                {part.material}
                              </div>
                            </div>
                            <div className="min-w-0">
                              <div className="font-mono text-[9px] tracking-[0.12em] text-slate-400 uppercase sm:text-[10px] sm:tracking-[0.14em]">
                                Standard Spec
                              </div>
                              <div className="mt-0.5 break-words font-mono text-xs font-semibold text-white sm:text-sm">
                                {part.rating}
                              </div>
                            </div>
                          </div>
                        </div>
                      </article>
                    ))}
                  </motion.div>
                </div>

                {/* Slide Scroll Progress Bar */}
                <div className="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10 sm:mt-5">
                  <motion.div
                    className="h-full w-full origin-left rounded-full bg-white"
                    style={isDesktop ? { scaleX: progressScale } : undefined}
                    animate={
                      !isDesktop
                        ? { scaleX: (activeIndex + 1) / BOREWELL_PARTS.length }
                        : undefined
                    }
                    transition={{ type: 'spring', stiffness: 220, damping: 28 }}
                  />
                </div>

                {/* Interactive Part Selector Pills + Scroll Cue */}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 sm:mt-4">
                  <div className="flex flex-wrap items-center gap-1 sm:gap-1.5">
                    {BOREWELL_PARTS.map((part, idx) => {
                      const active = idx === activeIndex
                      return (
                        <button
                          key={part.id}
                          type="button"
                          onClick={() => selectPart(idx)}
                          className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold transition sm:px-3 sm:text-xs ${active
                            ? 'bg-white text-[#0B0F14]'
                            : 'border border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/25 hover:text-white'
                            }`}
                        >
                          {part.step}
                        </button>
                      )
                    })}
                  </div>
                  <span className="hidden font-mono text-[11px] tracking-[0.14em] text-slate-400 uppercase lg:inline">
                    Scroll to slide parts
                  </span>
                </div>
              </div>
            </motion.div>

            {/* RIGHT: Clean Large Editorial Company Introduction */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65 }}
              className="w-full min-w-0 lg:col-span-6"
            >
              <h2 className="font-display text-3xl leading-[1.1] font-bold tracking-[-0.02em] text-sky-400 sm:text-4xl lg:text-[44px]">
                About Amidhara Borewell
              </h2>

              <h3 className="font-display mt-3 text-xl leading-snug font-semibold tracking-tight text-slate-200 sm:text-2xl">
                Reliable groundwater surveys, precision borewell drilling, and{' '}
                <span className="text-white">
                  submersible pump solutions across Vadodara and Gujarat.
                </span>
              </h3>

              <p className="mt-6 text-base leading-relaxed text-slate-300 sm:text-lg">
                Expert Borewell Contractors With{' '}
                <span className="font-semibold text-white">18+ Years Experience</span>
              </p>

              <p className="mt-4 text-base leading-relaxed text-slate-300">
                With years of experience in the industry,{' '}
                <span className="font-semibold text-white">Amidhara Borewell</span> has established
                itself as a leading provider of borewell services. We combine technical expertise
                with a commitment to quality and customer satisfaction.
              </p>

              <p className="mt-4 text-base leading-relaxed text-slate-400">
                Our team of skilled professionals uses state-of-the-art equipment and follows
                industry best practices to deliver reliable and efficient water solutions for both
                residential and commercial clients.
              </p>

              {/* Highlight Checklist */}
              <ul className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-3.5">
                {ABOUT_HIGHLIGHTS.map((item, idx) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: 0.08 + idx * 0.06 }}
                    className={`flex items-center gap-3.5 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 transition-colors hover:border-sky-400/35 hover:bg-white/[0.05] ${
                      idx === ABOUT_HIGHLIGHTS.length - 1 ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-sky-400/15 text-sky-400">
                      <Check className="h-4 w-4 stroke-[2.5]" />
                    </span>
                    <span className="text-sm font-medium text-slate-200 sm:text-[15px]">
                      {item}
                    </span>
                  </motion.li>
                ))}
              </ul>

              {/* Bottom Milestones & Action */}
              <div className="mt-7 flex flex-wrap items-center justify-between gap-5 border-t border-white/10 pt-6 sm:mt-9 sm:gap-6 sm:pt-7">
                <div className="flex flex-wrap items-center gap-6 sm:gap-9">
                  {MILESTONES.map((m) => (
                    <div key={m.label}>
                      <div className="font-mono text-2xl font-bold text-white sm:text-3xl">
                        {m.value}
                      </div>
                      <div className="mt-1 text-xs font-medium text-slate-400 sm:text-sm">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-white transition hover:text-slate-300"
                >
                  Speak With an Engineer
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
