import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react'
import { TESTIMONIALS } from '../data/siteData'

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
    <section className="relative border-t border-zinc-900/80 bg-[#060a11]/45 py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="font-display text-3xl leading-[1.1] font-bold tracking-[-0.02em] text-sky-400 sm:text-4xl lg:text-[44px]">
            Testimonials
          </h2>
          <p className="font-display mt-3 text-xl leading-snug font-semibold tracking-tight text-zinc-300 sm:text-2xl">
            Trusted by Farms, Plants &amp; Societies
          </p>
        </motion.div>

        {/* Slider Card */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="relative mt-10 rounded-3xl border border-zinc-800 bg-[#0c111a]/95 p-5 shadow-2xl sm:mt-12 sm:p-8 lg:p-11"
        >
          <Quote className="h-8 w-8 text-white/25 sm:h-10 sm:w-10" />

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
                <div className="flex items-center gap-1">
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-white text-white" />
                  ))}
                </div>

                <p className="mt-4 text-lg leading-relaxed font-medium text-zinc-100 sm:text-xl">
                  &ldquo;{review.quote}&rdquo;
                </p>

                <div className="mt-6 flex flex-col justify-between gap-2 border-t border-zinc-800/80 pt-5 sm:flex-row sm:items-center">
                  <div>
                    <div className="font-display text-base font-bold text-white">
                      {review.name}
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
                  aria-label={`View testimonial ${idx + 1}`}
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
                aria-label="Previous testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 text-zinc-300 transition hover:border-white/40 hover:text-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next testimonial"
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
