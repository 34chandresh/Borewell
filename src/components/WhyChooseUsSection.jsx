import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import {
  Award,
  BadgeIndianRupee,
  Drill,
  ShieldCheck,
  Users,
  Zap,
} from 'lucide-react'
import WhyChooseCard from './WhyChooseCard'

const WHY_CHOOSE_CARDS = [
  {
    id: 'experienced-team',
    title: 'Experienced Team',
    badge: '25+ Yrs',
    icon: Users,
    description:
      'In-house hydrogeologists, master drillers, and pump technicians with decades of hands-on experience across granite, basalt, and coastal strata.',
    highlight: 'Certified geological & drilling crew on every site',
  },
  {
    id: 'advanced-equipment',
    title: 'Advanced Drilling Equipment',
    badge: 'High-CFM',
    icon: Drill,
    description:
      'Computerized twin-compressor DTH and rotary hydraulic rigs built for straight, laser-aligned boreholes reaching depths up to 1,500 ft.',
    highlight: '1,200 CFM / 350 PSI modern rig fleet',
  },
  {
    id: 'quality-service',
    title: 'Quality Service',
    badge: 'ISO 9001',
    icon: ShieldCheck,
    description:
      'Heavy-duty ISI MS and ribbed uPVC casing installation, thorough air-surge flushing, and documented yield testing for long borewell life.',
    highlight: 'Zero-compromise casing & sanitary sealing',
  },
  {
    id: 'affordable-pricing',
    title: 'Affordable Pricing',
    badge: 'Fair Rates',
    icon: BadgeIndianRupee,
    description:
      'Honest, itemized per-foot estimates shared upfront before rig mobilization—ensuring premium borewell engineering within your budget.',
    highlight: '100% transparent billing with zero hidden fees',
  },
  {
    id: 'fast-reliable',
    title: 'Fast & Reliable Work',
    badge: 'On-Time',
    icon: Zap,
    description:
      'Rapid site dispatch and high-penetration hydraulic percussion rigs that complete residential and farm drilling in minimal turnaround time.',
    highlight: 'Same-day mobilization & 24/7 dispatch support',
  },
  {
    id: 'customer-satisfaction',
    title: 'Customer Satisfaction',
    badge: '98.4% Hit',
    icon: Award,
    description:
      'Over 4,800 successful residential, agricultural, and industrial borewells backed by post-commissioning care and camera diagnostics.',
    highlight: 'Dedicated after-service & maintenance desk',
  },
]

function OrbitalWheelCard({ item, index, total, scrollYProgress, activeIndex, isMobile }) {
  const stepDeg = isMobile ? 42 : 34

  const x = useTransform(scrollYProgress, (p) => {
    const activeFloat = p * (total - 1)
    const theta = (index - activeFloat) * stepDeg * (Math.PI / 180)
    const radiusX = isMobile ? 200 : 520
    return Math.sin(theta) * radiusX
  })

  const y = useTransform(scrollYProgress, (p) => {
    const activeFloat = p * (total - 1)
    const theta = (index - activeFloat) * stepDeg * (Math.PI / 180)
    const radiusY = isMobile ? 140 : 360
    return (1 - Math.cos(theta)) * radiusY
  })

  const rotate = useTransform(scrollYProgress, (p) => {
    const activeFloat = p * (total - 1)
    return (index - activeFloat) * (isMobile ? 12 : 11)
  })

  const scale = useTransform(scrollYProgress, (p) => {
    const dist = Math.abs(index - p * (total - 1))
    return Math.max(0.68, 1 - dist * 0.13)
  })

  const opacity = useTransform(scrollYProgress, (p) => {
    const dist = Math.abs(index - p * (total - 1))
    return Math.max(0, 1 - dist * 0.42)
  })

  const zIndex = useTransform(scrollYProgress, (p) => {
    const dist = Math.abs(index - p * (total - 1))
    return Math.round(30 - dist * 6)
  })

  return (
    <motion.div
      style={{ x, y, rotate, scale, opacity, zIndex }}
      className="absolute top-3 left-1/2 w-[min(86vw,310px)] -translate-x-1/2 sm:top-6 sm:w-[350px] md:w-[360px]"
    >
      <WhyChooseCard item={item} index={index} isActive={activeIndex === index} />
    </motion.div>
  )
}

export default function WhyChooseUsSection() {
  const sectionRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768)
    onResize()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  const wheelRotation = useTransform(scrollYProgress, [0, 1], [0, -170])

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = Math.min(
      WHY_CHOOSE_CARDS.length - 1,
      Math.max(0, Math.round(latest * (WHY_CHOOSE_CARDS.length - 1)))
    )
    setActiveIndex(idx)
  })

  const scrollToWheelIndex = (idx) => {
    const el = sectionRef.current
    if (!el) return
    const sectionTop = el.getBoundingClientRect().top + window.scrollY
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight)
    const targetTop = sectionTop + (idx / Math.max(1, WHY_CHOOSE_CARDS.length - 1)) * scrollable
    window.scrollTo({ top: targetTop, behavior: 'smooth' })
  }

  return (
    <section
      id="why-choose-us"
      ref={sectionRef}
      className="relative h-[260vh] border-t border-zinc-900/80 bg-[#060911]/45 text-zinc-100"
    >
      {/* Sticky Pinned Viewport for the Round Scroll Wheel */}
      <div className="sticky top-0 flex min-h-screen flex-col justify-center overflow-hidden pt-16 pb-6 sm:pt-20 sm:pb-10">
        {/* Subtle radial glows matching liquid background */}
        <div
          className="pointer-events-none absolute top-1/3 left-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ background: 'radial-gradient(closest-side, rgba(14,165,233,0.08), transparent)' }}
        />
        <div
          className="pointer-events-none absolute right-[-6%] bottom-[-8%] h-80 w-80 rounded-full"
          style={{ background: 'radial-gradient(closest-side, rgba(255,255,255,0.05), transparent)' }}
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="font-display text-3xl leading-[1.1] font-bold tracking-[-0.02em] text-sky-400 sm:text-4xl lg:text-[44px]">
              Why Choose Us
            </h2>

            <p className="font-display mt-3 text-xl leading-snug font-semibold tracking-tight text-zinc-200 sm:text-2xl">
              Precision Engineering You Can{' '}
              <span className="bg-gradient-to-r from-white via-zinc-200 to-sky-400 bg-clip-text text-transparent">
                Rely On
              </span>
            </p>

            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Scroll to rotate through our six core pillars of borewell drilling excellence.
            </p>
          </motion.div>

          {/* Round Orbital Scroll Track & Cards */}
          <div className="relative mx-auto mt-5 h-[365px] w-full max-w-5xl sm:mt-8 sm:h-[420px] md:h-[450px]">
            {/* Rotating Circular Dial Ring Behind Cards */}
            <motion.svg
              style={{ rotate: wheelRotation }}
              viewBox="0 0 600 600"
              className="pointer-events-none absolute top-10 left-1/2 h-[540px] w-[540px] -translate-x-1/2 text-zinc-700/45 sm:top-14 sm:h-[680px] sm:w-[680px] md:h-[860px] md:w-[860px]"
              fill="none"
            >
              <circle
                cx="300"
                cy="300"
                r="270"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray="8 10"
              />
              <circle
                cx="300"
                cy="300"
                r="235"
                stroke="#ffffff"
                strokeOpacity="0.22"
                strokeWidth="1.5"
              />
              {/* Dial degree ticks */}
              {Array.from({ length: 24 }).map((_, idx) => {
                const a = (idx / 24) * Math.PI * 2
                const x1 = 300 + Math.cos(a) * 260
                const y1 = 300 + Math.sin(a) * 260
                const x2 = 300 + Math.cos(a) * 270
                const y2 = 300 + Math.sin(a) * 270
                return (
                  <line
                    key={idx}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="#38bdf8"
                    strokeOpacity="0.3"
                    strokeWidth="2"
                  />
                )
              })}
            </motion.svg>

            {/* 6 Cards Travelling Around the Round Arc */}
            {WHY_CHOOSE_CARDS.map((item, index) => (
              <OrbitalWheelCard
                key={item.id}
                item={item}
                index={index}
                total={WHY_CHOOSE_CARDS.length}
                scrollYProgress={scrollYProgress}
                activeIndex={activeIndex}
                isMobile={isMobile}
              />
            ))}
          </div>

          {/* Round Wheel Step Indicator Pills */}
          <div className="relative z-20 mt-3 flex flex-wrap items-center justify-center gap-1.5 sm:mt-4 sm:gap-2">
            {WHY_CHOOSE_CARDS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToWheelIndex(idx)}
                className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] transition-all duration-300 sm:px-3 ${
                  activeIndex === idx
                    ? 'border-white bg-white font-semibold text-zinc-950 shadow-sm shadow-white/25'
                    : 'border-zinc-800 bg-zinc-900/80 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                }`}
              >
                <span>0{idx + 1}</span>
                <span className="hidden sm:inline">{item.title}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
