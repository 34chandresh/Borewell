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
    id: 'experience',
    title: '18+ Years Experience',
    badge: '18+ Yrs',
    icon: Users,
    description:
      'Experienced and certified borewell professionals serving 1,500+ residential, agricultural, and industrial clients across Vadodara and Gujarat.',
    highlight: 'Certified geological & drilling crew on every site',
  },
  {
    id: 'accurate-survey',
    title: 'Accurate Water Survey',
    badge: 'Survey',
    icon: Drill,
    description:
      'Geological and geophysical resistivity groundwater checks to pinpoint the strongest underground water source before drilling begins.',
    highlight: 'Tractor-mounted DTH & rotary rigs up to 1,500 ft',
  },
  {
    id: 'quality-casing',
    title: 'Quality Casing & Pipes',
    badge: 'ISI Grade',
    icon: ShieldCheck,
    description:
      'Heavy-duty ISI-grade PVC and HDPE casing pipes paired with high-pressure compressor flushing that protect your borewell for decades.',
    highlight: 'Built for long-term water clarity & durability',
  },
  {
    id: 'transparent-pricing',
    title: 'Transparent Per-Foot Pricing',
    badge: 'Fair Rates',
    icon: BadgeIndianRupee,
    description:
      'Clear upfront per-foot estimates with zero hidden costs for residential homes, farms, and industrial estates across Vadodara.',
    highlight: 'Honest rates & free site estimate before work starts',
  },
  {
    id: 'fast-reliable',
    title: 'Fast Modern Drilling Rigs',
    badge: '3–7 Days',
    icon: Zap,
    description:
      'High-capacity tractor-mounted hydraulic DTH and rotary rigs that fit narrow residential lanes and complete most installations in 3–7 days.',
    highlight: '24/7 customer support & emergency breakdown service',
  },
  {
    id: 'customer-satisfaction',
    title: 'Customer Satisfaction',
    badge: '4.9★ Rated',
    icon: Award,
    description:
      'Backed by a 4.9★ Google rating and 100% water success commitment across Tarsali, Gotri, Manjalpur, Makarpura GIDC, and nearby Vadodara.',
    highlight: '100% customer satisfaction guarantee & after-care',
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
              Why Choose{' '}
              <span className="bg-gradient-to-r from-white via-zinc-200 to-sky-400 bg-clip-text text-transparent">
                Amidhara Borewell
              </span>
            </p>

            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Accurate groundwater surveys, ISI-grade casing, and honest per-foot pricing across
              Vadodara.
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
