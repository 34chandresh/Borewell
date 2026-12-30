import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { CheckCircle2, MapPin, Star, StarHalf } from 'lucide-react'
import { TESTIMONIALS } from '../data/siteData'

const REVIEW_META = [
  { initials: 'DG', location: 'Vadodara', gradient: 'from-blue-600 to-indigo-700' },
  { initials: 'MK', location: 'Vadodara', gradient: 'from-emerald-600 to-teal-700' },
  { initials: 'KS', location: 'Vadodara', gradient: 'from-sky-600 to-blue-700' },
  { initials: 'MR', location: 'Vadodara', gradient: 'from-indigo-600 to-purple-700' },
  { initials: 'SH', location: 'Tarsali, Vadodara', gradient: 'from-teal-600 to-cyan-700' },
  { initials: 'HR', location: 'Vadodara', gradient: 'from-blue-700 to-slate-800' },
]

function GoogleIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.45a5.52 5.52 0 0 1-2.39 3.62v3.01h3.87c2.26-2.08 3.56-5.15 3.56-8.87Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3.01c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.96H1.28v3.11A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.27A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.38-2.27V6.62H1.28A12 12 0 0 0 0 12c0 1.94.46 3.77 1.28 5.38l4-3.11Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.77c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.62l4 3.11c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  )
}

function DiagonalReviewCard({ item, index, total, progress, isMobile }) {
  const step = 1 / total
  const center = index * step + step * 0.5
  const start = Math.max(0, center - step * 0.95)
  const end = Math.min(1, center + step * 0.95)

  const xRange = isMobile ? ['-90vw', '0vw', '90vw'] : ['-65vw', '0vw', '65vw']
  const yRange = isMobile ? ['28vh', '0vh', '-28vh'] : ['45vh', '0vh', '-45vh']

  const x = useTransform(progress, [start, center, end], xRange)
  const y = useTransform(progress, [start, center, end], yRange)
  const rotate = useTransform(progress, [start, center, end], [-3, 0, 3])
  const scale = useTransform(progress, [start, center, end], [0.92, 1, 0.92])
  const opacity = useTransform(
    progress,
    [start, start + 0.05, center, end - 0.05, end],
    [0, 0.9, 1, 0.9, 0]
  )

  const meta = REVIEW_META[index % REVIEW_META.length]
  const isAlt = index % 2 === 1

  return (
    <motion.article
      style={{ x, y, rotate, scale, opacity }}
      className={`absolute w-[90vw] max-w-[600px] rounded-3xl border p-5 shadow-2xl sm:p-9 ${
        isAlt
          ? 'border-sky-400/25 bg-[#101829]/95'
          : 'border-zinc-800/90 bg-[#0c111a]/95'
      }`}
    >
      {/* Top Row: Stars + Google Review Badge */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-1">
          {Array.from({ length: Math.floor(item.rating) }).map((_, idx) => (
            <Star key={`f-${idx}`} className="h-4 w-4 fill-amber-400 text-amber-400" />
          ))}
          {item.rating % 1 !== 0 && (
            <StarHalf className="h-4 w-4 fill-amber-400 text-amber-400" />
          )}
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-900/90 px-3 py-1 text-xs font-semibold text-zinc-200 shadow-sm">
          <GoogleIcon className="h-3.5 w-3.5" />
          <span>Google Review</span>
        </div>
      </div>

      {/* Service Tag Pill */}
      <div className="mt-3">
        <span className="inline-block rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 text-xs font-semibold text-sky-300">
          {item.project}
        </span>
      </div>

      {/* Quote */}
      <p className="type-body my-3.5 font-medium text-zinc-100 sm:my-5 sm:text-lg">
        &ldquo;{item.quote}&rdquo;
      </p>

      {/* Bottom Row: Avatar + Name + Location + Rating Score */}
      <div className="flex items-center justify-between gap-3 border-t border-zinc-800/80 pt-4">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${meta.gradient} text-sm font-bold text-white shadow-sm`}
          >
            {meta.initials}
          </div>
          <div>
            <div className="font-display flex items-center gap-1.5 text-[15px] font-bold text-white sm:text-base">
              <span>{item.name}</span>
              <CheckCircle2 className="h-3.5 w-3.5 text-sky-400" />
            </div>
            <div className="flex items-center gap-1 text-xs text-zinc-300">
              <MapPin className="h-3 w-3 text-sky-400" />
              <span>{meta.location}</span>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-sm font-bold text-amber-300 tabular-nums">
          {item.rating}★
        </div>
      </div>
    </motion.article>
  )
}

export default function TestimonialsSection() {
  const containerRef = useRef(null)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640)
    check()
    window.addEventListener('resize', check, { passive: true })
    return () => window.removeEventListener('resize', check)
  }, [])

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    restDelta: 0.001,
  })

  return (
    <section
      id="google-reviews"
      ref={containerRef}
      style={{ height: `${TESTIMONIALS.length * 65}vh` }}
      className="relative border-t border-zinc-900/80 bg-[#060a11]/45"
    >
      <div className="sticky top-0 flex h-[100dvh] flex-col items-center justify-between overflow-hidden pt-20 pb-8 sm:pt-24">
        {/* Pinned Header */}
        <div className="relative z-20 mx-auto max-w-4xl px-4 text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-[#0c111a] px-4 py-1.5 text-xs font-semibold tracking-wide text-zinc-200 shadow-sm">
            <GoogleIcon className="h-4 w-4" />
            <span>Google Reviews &amp; Ratings</span>
          </div>

          <h2 className="type-section-h2 text-sky-400">
            Google Reviews
          </h2>

          <p className="type-body-sm mx-auto mt-2.5 max-w-2xl text-zinc-300">
            Real customer reviews for borewell drilling, pump installation, and water services
            across Vadodara.
          </p>

          {/* Summary Bar */}
          <div className="mt-4 inline-flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-zinc-800 bg-[#0c111a]/90 px-4 py-2 text-xs font-semibold text-zinc-200 tabular-nums shadow-sm sm:gap-4 sm:text-sm">
            <span className="font-bold text-amber-400">4.9★ Google Verified Rating</span>
            <span className="hidden text-zinc-700 sm:inline">|</span>
            <span>1,500+ Happy Customers Vadodara, Gujarat</span>
            <span className="hidden text-zinc-700 sm:inline">|</span>
            <span className="font-bold text-emerald-400">100% Water Success Rate</span>
          </div>
        </div>

        {/* Diagonal Scroll-Driven Card Stage */}
        <div className="relative flex w-full flex-1 items-center justify-center">
          {TESTIMONIALS.map((item, index) => (
            <DiagonalReviewCard
              key={item.id}
              item={item}
              index={index}
              total={TESTIMONIALS.length}
              progress={smoothProgress}
              isMobile={isMobile}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
