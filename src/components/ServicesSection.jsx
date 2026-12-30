import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowUpRight, Check, Drill, Gauge, Radar, Wrench } from 'lucide-react'
import { SERVICES } from '../data/siteData'
import ServiceMachinePreview from './ServiceMachinePreview'

const SERVICE_ICONS = {
  drilling: Drill,
  surveys: Radar,
  pumps: Gauge,
  maintenance: Wrench,
}

/**
 * StackedServiceCard
 * Combines scroll-driven sticky stacking & depth scaling with
 * 3D perspective tilt, cursor spotlight glow, and rotating conic border trace.
 */
function StackedServiceCard({ service, index, total, scrollYProgress }) {
  const cardRef = useRef(null)
  const [hovered, setHovered] = useState(false)
  const [tiltEnabled, setTiltEnabled] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const check = () => setTiltEnabled(mq.matches && window.innerWidth >= 768)
    check()
    mq.addEventListener('change', check)
    window.addEventListener('resize', check)
    return () => {
      mq.removeEventListener('change', check)
      window.removeEventListener('resize', check)
    }
  }, [])

  const Icon = SERVICE_ICONS[service.id] || Drill
  const isLast = index === total - 1

  // Scroll-driven sticky scale & subtle depth dimming as later cards stack on top
  const rangeStart = index * 0.22
  const targetScale = 1 - (total - 1 - index) * 0.045
  const stackScale = useTransform(scrollYProgress, [rangeStart, 1], [1, targetScale])
  const depthDimOpacity = useTransform(
    scrollYProgress,
    [rangeStart, Math.min(1, rangeStart + 0.35)],
    [0, isLast ? 0 : 0.38]
  )

  // Interactive 3D perspective tilt + cursor spotlight
  const normX = useMotionValue(0)
  const normY = useMotionValue(0)
  const cursorX = useMotionValue(320)
  const cursorY = useMotionValue(160)

  const springConfig = { stiffness: 240, damping: 24, mass: 0.5 }
  const smoothX = useSpring(normX, springConfig)
  const smoothY = useSpring(normY, springConfig)
  const smoothCursorX = useSpring(cursorX, { stiffness: 320, damping: 28 })
  const smoothCursorY = useSpring(cursorY, { stiffness: 320, damping: 28 })

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6])
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-6, 6])

  const surfaceSpotlight = useMotionTemplate`radial-gradient(360px circle at ${smoothCursorX}px ${smoothCursorY}px, rgba(255, 255, 255, 0.12), rgba(56, 189, 248, 0.08) 45%, transparent 78%)`
  const borderSpotlight = useMotionTemplate`radial-gradient(260px circle at ${smoothCursorX}px ${smoothCursorY}px, rgba(255, 255, 255, 0.85), rgba(56, 189, 248, 0.5) 48%, transparent 76%)`

  const handleMouseMove = (e) => {
    if (!tiltEnabled) return
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    const px = e.clientX - rect.left
    const py = e.clientY - rect.top
    cursorX.set(px)
    cursorY.set(py)
    normX.set(px / rect.width - 0.5)
    normY.set(py / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    setHovered(false)
    normX.set(0)
    normY.set(0)
  }

  return (
    <div
      style={{
        '--stack-i': index,
        zIndex: index + 1,
        perspective: 1400,
      }}
      className="sticky top-[calc(70px+var(--stack-i)*18px)] mx-auto max-w-5xl sm:top-[calc(78px+var(--stack-i)*28px)]"
    >
      <motion.div
        ref={cardRef}
        onMouseEnter={() => tiltEnabled && setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          tiltEnabled
            ? {
                scale: stackScale,
                rotateX,
                rotateY,
                transformOrigin: 'top center',
                transformStyle: 'preserve-3d',
              }
            : {
                scale: stackScale,
                transformOrigin: 'top center',
              }
        }
        className="group relative rounded-2xl p-[1.5px] shadow-2xl shadow-black/75 will-change-transform"
      >
        {/* Base resting border */}
        <div className="pointer-events-none absolute inset-0 rounded-2xl bg-zinc-800/85 transition-opacity duration-300 group-hover:opacity-45" />

        {/* Rotating conic laser border trace on hover */}
        <div
          className={`service-border-trace pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-500 ${
            hovered ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Cursor-following border spotlight */}
        <motion.div
          style={{ background: borderSpotlight }}
          className={`pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300 ${
            hovered ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Inner Card Container */}
        <div
          style={{ transformStyle: 'preserve-3d' }}
          className="relative overflow-hidden rounded-[15px] bg-[#0a0f18]"
        >
          {/* Depth dimming overlay as subsequent cards stack over this card */}
          <motion.div
            style={{ opacity: depthDimOpacity }}
            className="pointer-events-none absolute inset-0 z-30 bg-[#05070c]"
          />

          {/* Cursor-tracking interior radial spotlight glow */}
          <motion.div
            style={{ background: surfaceSpotlight }}
            className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
              hovered ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {/* Subtle diagonal glass sheen sweep on hover */}
          <div className="pointer-events-none absolute -left-2/3 top-0 bottom-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.04] to-transparent opacity-0 transition-all duration-700 group-hover:left-[130%] group-hover:opacity-100" />

          {/* Top Index Strip (stays visible as a stacked tab when covered by next card) */}
          <div className="relative z-10 flex items-center justify-between border-b border-zinc-800/80 bg-[#0c121d]/95 px-5 py-2 sm:px-7">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-bold text-white">
                0{index + 1}
              </span>
              <span className="h-3 w-[1px] bg-zinc-700" />
              <span className="font-mono text-[11px] tracking-wider text-zinc-200 uppercase sm:text-xs">
                {service.title}
              </span>
            </div>
          </div>

          {/* Card Body */}
          <div className="relative z-10 grid gap-5 p-4 sm:p-7 lg:grid-cols-12 lg:items-center lg:gap-10">
            {/* Left Info */}
            <div style={{ transform: 'translateZ(20px)' }} className="lg:col-span-7">
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/90 text-white transition-all duration-300 group-hover:border-white/50 group-hover:bg-white/15 sm:h-12 sm:w-12">
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-white transition-colors group-hover:text-zinc-200 sm:text-[1.65rem]">
                    {service.title}
                  </h3>
                  <p className="font-mono text-xs text-sky-400">{service.subtitle}</p>
                </div>
              </div>

              <p className="mt-3.5 text-sm leading-relaxed text-zinc-300 sm:mt-4 sm:text-base">
                {service.description}
              </p>

              <a
                href="#contact"
                className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-white transition hover:text-zinc-300 sm:mt-5"
              >
                Book {service.title}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Right Animated Machine Preview & Key Specs */}
            <div
              style={{ transform: 'translateZ(12px)' }}
              className="space-y-3 rounded-xl border border-zinc-800/80 bg-zinc-900/55 p-3.5 sm:p-4 lg:col-span-5"
            >
              <ServiceMachinePreview serviceId={service.id} />

              <ul className="space-y-1.5 pt-1">
                {service.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-xs text-zinc-200">
                    <Check className="h-3.5 w-3.5 shrink-0 text-white" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default function ServicesSection() {
  const stackContainerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: stackContainerRef,
    offset: ['start start', 'end end'],
  })

  return (
    <section id="services" className="relative overflow-x-clip border-t border-zinc-900/80 bg-[#060a11]/45 py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl leading-[1.1] font-bold tracking-[-0.02em] text-sky-400 sm:text-4xl lg:text-[44px]">
              Our Services
            </h2>
            <p className="font-display mt-3 text-xl leading-snug font-semibold tracking-tight text-zinc-300 sm:text-2xl">
              Borewell Drilling &amp; Pump Installation in Vadodara
            </p>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            Complete borewell drilling, pump installation, TDS water quality testing, flushing,
            maintenance, and 24/7 emergency service across Vadodara, Gujarat.
          </p>
        </motion.div>

        {/* Sticky Stacking Cards Track (cards share one container so earlier cards stay pinned) */}
        <div ref={stackContainerRef} className="relative mt-10 space-y-[14vh] pb-6 sm:mt-14 sm:space-y-[24vh] sm:pb-8">
          {SERVICES.map((service, index) => (
            <StackedServiceCard
              key={service.id}
              service={service}
              index={index}
              total={SERVICES.length}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
