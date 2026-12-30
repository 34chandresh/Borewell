import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Check, ChevronLeft, ChevronRight } from 'lucide-react'
import { PRODUCTS } from '../data/siteData'
import { scrollToSection } from '../utils/scrollToSection'

export default function ProductsSection() {
  const [activeIndex, setActiveIndex] = useState(1)
  const touchStartXRef = useRef(0)

  const stepCarousel = (delta) => {
    setActiveIndex((prev) => (prev + delta + PRODUCTS.length) % PRODUCTS.length)
  }

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches?.[0]?.clientX ?? 0
  }

  const handleTouchEnd = (e) => {
    const endX = e.changedTouches?.[0]?.clientX ?? 0
    const diff = touchStartXRef.current - endX
    if (Math.abs(diff) > 42) {
      stepCarousel(diff > 0 ? 1 : -1)
    }
  }

  const handleQuoteClick = (e) => {
    e.stopPropagation()
    scrollToSection('#contact')
  }

  return (
    <section
      id="products"
      className="relative overflow-hidden border-t border-zinc-900/80 bg-[#060a11]/45 py-16 sm:py-24 lg:py-28"
    >
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: 'radial-gradient(closest-side, rgba(14,165,233,0.08), transparent)' }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-block rounded-full border border-sky-400/30 bg-sky-400/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-sky-300 uppercase">
            Catalog • Vadodara
          </span>
          <h2 className="type-section-h2 mt-3 text-sky-400">
            Borewell Pumps, Pipes &amp; Accessories
          </h2>
          <p className="type-body-sm mt-3 text-zinc-300">
            Stainless-steel single &amp; three-phase submersible pumps with complete fitting, starter
            panel, and 1-year warranty across Vadodara.
          </p>
        </motion.div>

        {/* Horizontal Focus Carousel */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative mt-8 flex min-h-[710px] items-center justify-center overflow-hidden py-4 sm:mt-10 sm:min-h-[770px] lg:min-h-[790px]"
        >
          {PRODUCTS.map((product, index) => {
            const total = PRODUCTS.length
            let offset = index - activeIndex
            if (offset > 1) offset -= total
            if (offset < -1) offset += total

            const isCenter = offset === 0
            const xPos = offset === 0 ? '0%' : offset < 0 ? '-88%' : '88%'

            return (
              <motion.article
                key={product.id}
                onClick={() => {
                  if (!isCenter) setActiveIndex(index)
                }}
                animate={{
                  x: xPos,
                  scale: isCenter ? 1 : 0.85,
                  opacity: isCenter ? 1 : 0.45,
                }}
                transition={{ type: 'spring', stiffness: 250, damping: 28 }}
                style={{ zIndex: isCenter ? 20 : 10 }}
                className={`absolute flex w-[84vw] max-w-[330px] flex-col justify-between rounded-[26px] border p-4 shadow-[0_24px_60px_-18px_rgba(0,0,0,0.9)] sm:max-w-[395px] sm:p-6 ${
                  isCenter
                    ? 'cursor-default border-sky-400/45 bg-gradient-to-b from-[#11192a]/98 via-[#0c121f]/98 to-[#070b14]/98 shadow-[0_28px_72px_-16px_rgba(0,0,0,0.95),0_0_44px_-16px_rgba(56,189,248,0.28)]'
                    : 'cursor-pointer border-zinc-800/80 bg-[#0b101a]/90'
                }`}
              >
                {/* Studio Product Image Pod */}
                <div className="mb-4 flex h-40 items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-white p-2.5 shadow-inner sm:h-44">
                  <img
                    src={product.img}
                    alt={product.name}
                    width="400"
                    height="400"
                    loading="lazy"
                    decoding="async"
                    className="max-h-full w-auto object-contain"
                  />
                </div>

                {/* Product Details */}
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <h3 className="font-display text-lg font-bold tracking-tight text-white sm:text-xl">
                      {product.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                      {product.desc}
                    </p>

                    <div className="mt-2.5 flex flex-wrap items-baseline gap-2">
                      <span className="font-display text-2xl font-extrabold text-sky-400 tabular-nums">
                        {product.price}
                      </span>
                      <span className="text-[11px] font-medium text-zinc-400">
                        {product.gst}
                      </span>
                    </div>

                    {/* Specs Table */}
                    <div className="mt-3 space-y-1.5 rounded-xl border border-zinc-800/90 bg-[#070a11]/90 p-3 text-xs tabular-nums">
                      <div className="flex justify-between gap-2">
                        <span className="font-semibold text-zinc-400">Power:</span>
                        <span className="font-semibold text-zinc-100">{product.power}</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="font-semibold text-zinc-400">Phase:</span>
                        <span className="font-semibold text-zinc-100">{product.phase}</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="font-semibold text-zinc-400">Max Head:</span>
                        <span className="font-semibold text-zinc-100">{product.head}</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="font-semibold text-zinc-400">Flow Rate:</span>
                        <span className="font-semibold text-zinc-100">{product.flow}</span>
                      </div>
                    </div>

                    {/* Feature List */}
                    <ul className="mt-3 space-y-1.5 text-xs text-zinc-300">
                      {product.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-2">
                          <Check className="h-3.5 w-3.5 shrink-0 text-sky-400" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={handleQuoteClick}
                    className="type-btn mt-5 flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-5 py-3 text-white shadow-lg shadow-sky-500/20 transition hover:from-sky-400 hover:to-blue-500 active:scale-[0.99]"
                  >
                    <span>Get Free Quote</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.article>
            )
          })}

          {/* Previous / Next Buttons (44px+ touch targets) */}
          <button
            type="button"
            onClick={() => stepCarousel(-1)}
            aria-label="Previous pump product"
            className="absolute top-1/2 left-1 z-30 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-zinc-700/80 bg-[#0b101a]/90 text-white shadow-xl backdrop-blur-md transition hover:border-sky-400/60 hover:bg-sky-500/20 active:scale-95 sm:left-3"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => stepCarousel(1)}
            aria-label="Next pump product"
            className="absolute top-1/2 right-1 z-30 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-zinc-700/80 bg-[#0b101a]/90 text-white shadow-xl backdrop-blur-md transition hover:border-sky-400/60 hover:bg-sky-500/20 active:scale-95 sm:right-3"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Pagination Dots */}
        <div className="mt-4 flex items-center justify-center gap-2">
          {PRODUCTS.map((product, index) => (
            <button
              key={product.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Select ${product.name}`}
              className="flex min-h-[36px] items-center justify-center px-1 cursor-pointer"
            >
              <span
                className={`block h-2 rounded-full transition-all duration-300 ${
                  activeIndex === index ? 'w-7 bg-sky-400' : 'w-2 bg-zinc-700 hover:bg-zinc-500'
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
