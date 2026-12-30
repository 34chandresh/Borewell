import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ChevronDown, HelpCircle } from 'lucide-react'
import { FAQS } from '../data/siteData'
import { scrollToSection } from '../utils/scrollToSection'

export default function FaqSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const selectedFaq = activeIndex !== null ? FAQS[activeIndex] : FAQS[0]

  return (
    <section
      id="faq"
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
          <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-400/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-sky-300 uppercase">
            <HelpCircle className="h-3.5 w-3.5" />
            <span>Borewell FAQ • Vadodara</span>
          </span>
          <h2 className="type-section-h2 mt-3 text-sky-400">
            Frequently Asked Questions
          </h2>
          <p className="type-body-sm mt-3 text-zinc-300">
            Helpful answers related to borewell drilling, maintenance, submersible pumps, and water
            solutions across Vadodara &amp; Gujarat.
          </p>
        </motion.div>

        {/* Desktop Layout: Equal 50/50 Split-Panel Card */}
        <div className="mx-auto mt-10 hidden max-w-5xl grid-cols-2 gap-6 rounded-[28px] border border-zinc-800/90 bg-[#0b101a]/95 p-6 shadow-2xl shadow-black/75 lg:grid">
          {/* Left Panel: Scrollable Questions List */}
          <div className="flex max-h-[520px] flex-col rounded-[22px] border border-zinc-800/80 bg-[#070b13] p-5">
            <h3 className="font-display mb-4 text-lg font-bold text-white">Questions</h3>
            <div className="faq-thin-scrollbar space-y-2 overflow-y-auto pr-2">
              {FAQS.map((faq, index) => {
                const isActive = (activeIndex ?? 0) === index
                return (
                  <button
                    key={faq.question}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className={`w-full cursor-pointer rounded-xl border p-4 text-left text-sm leading-relaxed transition-all ${
                      isActive
                        ? 'border-sky-400/45 bg-sky-500/15 font-semibold text-white shadow-sm'
                        : 'border-transparent text-zinc-300 hover:border-zinc-800 hover:bg-white/[0.04] hover:text-white'
                    }`}
                  >
                    {faq.question}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Right Panel: Chat-Style Answer Display */}
          <div className="flex flex-col justify-between rounded-[22px] border border-zinc-800/60 bg-[#090e18]/80 p-6">
            <div>
              <h3 className="font-display text-lg font-bold text-sky-400">Answer</h3>
              <div
                key={activeIndex ?? 0}
                className="mt-5 flex flex-col gap-3.5 animate-[faqFadeIn_0.18s_ease-out_both]"
              >
                {/* Selected Question Bubble (Right-Aligned) */}
                <div className="max-w-[85%] self-end rounded-2xl rounded-br-sm border border-sky-400/35 bg-sky-500/18 px-4 py-3 text-right text-sm font-medium leading-relaxed text-sky-100">
                  {selectedFaq.question}
                </div>

                {/* Amidhara Answer Bubble (Left-Aligned) */}
                <div className="w-fit max-w-[90%] self-start rounded-2xl rounded-bl-sm border border-zinc-700/80 bg-[#101829] px-5 py-4 text-[15px] leading-relaxed text-zinc-100 shadow-lg">
                  {selectedFaq.answer}
                </div>

                {/* Brand Avatar Row */}
                <div className="mt-1 flex items-center gap-2.5 self-start">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-blue-600 text-xs font-bold text-white shadow-sm">
                    AB
                  </div>
                  <span className="text-xs font-medium text-zinc-300">
                    Amidhara Borewell Support · Vadodara
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-zinc-800/80 pt-4">
              <span className="text-xs text-zinc-400">
                Have a specific site or pump question?
              </span>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection('#contact')
                }}
                className="inline-flex items-center gap-1 text-xs font-semibold text-sky-400 transition hover:text-sky-300"
              >
                Ask Our Team
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Mobile & Tablet Layout: Dark Expandable Accordion */}
        <div className="mx-auto mt-8 block max-w-2xl space-y-2 rounded-[22px] border border-zinc-800/90 bg-[#0b101a]/95 p-3 shadow-2xl shadow-black/75 sm:mt-10 sm:p-5 lg:hidden">
          {FAQS.map((faq, index) => {
            const isOpen = activeIndex === index
            return (
              <div
                key={faq.question}
                className={`rounded-xl border transition-colors ${
                  isOpen
                    ? 'border-sky-400/40 bg-sky-500/[0.08] p-3.5 sm:p-4'
                    : 'border-zinc-800/70 bg-[#070b13]/70'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className={`flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-3 rounded-xl text-left text-[14px] font-semibold text-white transition-colors sm:text-[15px] ${
                    isOpen ? 'py-1' : 'px-3.5 py-3 hover:bg-white/[0.04]'
                  }`}
                >
                  <span className="leading-snug">{faq.question}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-sky-400 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <p className="mt-2.5 border-t border-zinc-800/70 pt-2.5 text-[13.5px] leading-relaxed text-zinc-300 sm:text-sm">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
