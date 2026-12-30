import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, MapPin, Mail, Clock, Send, CheckCircle2 } from 'lucide-react'
import { COMPANY_INFO } from '../data/siteData'

const INITIAL_FORM = {
  name: '',
  phone: '',
  location: '',
  service: 'New Borewell Drilling',
  message: '',
}

export default function ContactSection() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.phone.trim()) return
    setSubmitted(true)
  }

  return (
    <section id="contact" className="relative overflow-x-clip border-t border-zinc-900/80 bg-[#060a11]/40 py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Contact Info & Location */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <h2 className="font-display text-3xl leading-[1.1] font-bold tracking-[-0.02em] text-sky-400 sm:text-4xl lg:text-[44px]">
              Contact Us
            </h2>
            <p className="font-display mt-3 text-xl leading-snug font-semibold tracking-tight text-zinc-200 sm:text-2xl">
              24/7 Support in Vadodara &amp; Gujarat
            </p>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Ready to start your drilling project? Contact Amidhara Borewell in Tarsali, Vadodara
              for a free consultation, site inspection, water testing quote, or emergency pump repair.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                className="flex items-start gap-4 rounded-2xl border border-zinc-800 bg-[#0b1018] p-4 transition hover:border-white/40"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-mono text-xs text-zinc-400 uppercase">Direct Dispatch</div>
                  <div className="mt-0.5 text-base font-semibold text-white">
                    {COMPANY_INFO.phone}
                  </div>
                  <div className="text-xs text-zinc-500">{COMPANY_INFO.altPhone}</div>
                </div>
              </a>

              <div className="flex items-start gap-4 rounded-2xl border border-zinc-800 bg-[#0b1018] p-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-mono text-xs text-zinc-400 uppercase">Base Yard &amp; Office</div>
                  <div className="mt-0.5 text-sm leading-relaxed text-zinc-200">
                    {COMPANY_INFO.address}
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="min-w-0 rounded-2xl border border-zinc-800 bg-[#0b1018] p-4">
                  <Mail className="h-4 w-4 text-white" />
                  <div className="font-mono mt-2 text-[11px] text-zinc-500 uppercase">Email</div>
                  <div className="mt-0.5 truncate text-xs font-medium text-zinc-200">
                    {COMPANY_INFO.email}
                  </div>
                </div>
                <div className="min-w-0 rounded-2xl border border-zinc-800 bg-[#0b1018] p-4">
                  <Clock className="h-4 w-4 text-sky-400" />
                  <div className="font-mono mt-2 text-[11px] text-zinc-500 uppercase">Hours</div>
                  <div className="mt-0.5 text-xs font-medium text-zinc-200">
                    Mon – Sun · 24/7 Emergency Support
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="mt-4 lg:col-span-7 lg:mt-20"
          >
            <div className="rounded-3xl border border-zinc-800 bg-[#0c111a]/95 p-5 shadow-2xl sm:p-8 lg:p-9">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex min-h-[380px] flex-col items-center justify-center text-center"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="font-display mt-5 text-2xl font-bold text-white">
                    Quote Request Received
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-400">
                    Thank you, <span className="text-white font-medium">{form.name}</span>. Our
                    field coordinator will contact you on{' '}
                    <span className="font-mono text-white">{form.phone}</span> shortly to
                    schedule your {form.service.toLowerCase()} assessment.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setForm(INITIAL_FORM)
                      setSubmitted(false)
                    }}
                    className="mt-7 rounded-xl border border-zinc-700 bg-zinc-900 px-5 py-2.5 text-xs font-semibold text-zinc-200 transition hover:border-white/50 hover:text-white"
                  >
                    Submit Another Inquiry
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="block text-xs font-medium text-zinc-300">
                        Full Name *
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="e.g. Mayur Patel"
                        className="mt-2 w-full rounded-xl border border-zinc-800 bg-[#070a10] px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition focus:border-white"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-xs font-medium text-zinc-300">
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 91066 04895"
                        className="mt-2 w-full rounded-xl border border-zinc-800 bg-[#070a10] px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition focus:border-white"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="location" className="block text-xs font-medium text-zinc-300">
                        Site Location / City
                      </label>
                      <input
                        id="location"
                        name="location"
                        type="text"
                        value={form.location}
                        onChange={handleChange}
                        placeholder="e.g. Tarsali, Vadodara"
                        className="mt-2 w-full rounded-xl border border-zinc-800 bg-[#070a10] px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition focus:border-white"
                      />
                    </div>
                    <div>
                      <label htmlFor="service" className="block text-xs font-medium text-zinc-300">
                        Service Required
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                        className="mt-2 w-full rounded-xl border border-zinc-800 bg-[#070a10] px-4 py-3 text-sm text-white outline-none transition focus:border-white"
                      >
                        <option>New Borewell Drilling</option>
                        <option>Borewell Installation &amp; Water Testing</option>
                        <option>Submersible Pump Installation &amp; Repair</option>
                        <option>Maintenance, Flushing &amp; Emergency</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-medium text-zinc-300">
                      Project Details / Estimated Depth
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us your plot type (residential, farm, industrial), estimated depth, or access details..."
                      className="mt-2 w-full rounded-xl border border-zinc-800 bg-[#070a10] px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition focus:border-white"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-zinc-950 shadow-lg shadow-white/15 transition hover:bg-zinc-200"
                  >
                    Request Free Site Estimate
                    <Send className="h-4 w-4" />
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
