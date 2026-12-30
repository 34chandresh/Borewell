import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, ChevronLeft, ChevronRight, Quote, Star, StarHalf } from 'lucide-react'
import { TESTIMONIALS } from '../data/siteData'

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

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)
  const [paused, setPaused] = useState(false)

  const total = TESTIMONIALS.length

  const goNext = () => {
    setDirection(1)
    setCurrent((prev) => (prev + 1) % total)
  }

  const goPrev = () => {
    setDirection(-1)
    setCurrent((prev) => (prev - 1 + total) % total)
  }

  useEffect(() => {
    if (paused) return
    const timer = setInterval(() => {
      setDirection(1)
      setCurrent((prev) => (prev + 1) % total)
    }, 5500)
    return () => clearInterval(timer)
  }, [paused, total])

  const review = TESTIMONIALS[current]

  return (
    <section
      id="google-reviews"
      className="relative border-t border-zinc-900/80 bg-[#060a11]/45 py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-[#0c111a] px-3.5 py-1.5 font-mono text-xs font-semibold text-zinc-200">
            <GoogleIcon className="h-4 w-4" />
            <span>Google Reviews &amp; Ratings</span>
          </div>

          <h2 className="font-display text-3xl leading-[1.1] font-bold tracking-[-0.02em] text-sky-400 sm:text-4xl lg:text-[44px]">
            Google Reviews
          </h2>
          <p className="font-display mt-3 text-xl leading-snug font-semibold tracking-tight text-zinc-300 sm:text-2xl">
            Real Customer Reviews Across Vadodara
          </p>

          <div className="mt-4 inline-flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-zinc-800 bg-[#0c111a]/90 px-4 py-2 text-xs font-medium text-zinc-300 sm:gap-3.5 sm:text-sm">
            <span className="font-semibold text-amber-400">4.9★ Google Verified Rating</span>
            <span className="hidden text-zinc-700 sm:inline">|</span>
            <span>1,500+ Happy Customers in Vadodara</span>
            <span className="hidden text-zinc-700 sm:inline">|</span>
            <span className="font-semibold text-emerald-400">100% Water Success Rate</span>
          </div>
        </motion.div>

        {/* Slider Card */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="relative mt-10 rounded-3xl border border-zinc-800 bg-[#0c111a]/95 p-5 shadow-2xl sm:mt-12 sm:p-8 lg:p-11"
        >
          <div className="flex items-center justify-between gap-3">
            <Quote className="h-8 w-8 text-white/25 sm:h-10 sm:w-10" />
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/90 px-3 py-1 text-xs font-semibold text-zinc-200">
              <GoogleIcon className="h-3.5 w-3.5" />
              <span>Google Review</span>
            </div>
          </div>

          <div className="relative mt-4 min-h-[210px] overflow-hidden sm:min-h-[155px]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={review.id}
                custom={direction}
                initial={{ opacity: 0, x: direction * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -40 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Star Rating */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: Math.floor(review.rating) }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                    {review.rating % 1 !== 0 && (
                      <StarHalf className="h-4 w-4 fill-amber-400 text-amber-400" />
                    )}
                  </div>
                  <span className="rounded-lg border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 font-mono text-xs font-bold text-amber-300">
                    {review.rating}★
                  </span>
                </div>

                <p className="mt-4 text-lg leading-relaxed font-medium text-zinc-100 sm:text-xl">
                  &ldquo;{review.quote}&rdquo;
                </p>

                <div className="mt-6 flex flex-col justify-between gap-2 border-t border-zinc-800/80 pt-5 sm:flex-row sm:items-center">
                  <div>
                    <div className="font-display flex items-center gap-1.5 text-base font-bold text-white">
                      <span>{review.name}</span>
                      <CheckCircle2 className="h-4 w-4 text-sky-400" />
                    </div>
                    <div className="text-xs text-zinc-400">{review.role}</div>
                  </div>
                  <span className="w-fit rounded-md border border-sky-500/25 bg-sky-500/10 px-3 py-1 font-mono text-xs text-sky-300">
                    {review.project}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slider Controls */}
          <div className="mt-8 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`View Google review ${idx + 1}`}
                  onClick={() => {
                    setDirection(idx > current ? 1 : -1)
                    setCurrent(idx)
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === current ? 'w-8 bg-white' : 'w-2 bg-zinc-700 hover:bg-zinc-500'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous Google review"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 text-zinc-300 transition hover:border-white/40 hover:text-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next Google review"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 text-zinc-300 transition hover:border-white/40 hover:text-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
