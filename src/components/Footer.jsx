import { COMPANY_INFO, NAV_LINKS, SERVICES } from '../data/siteData'
import { Phone, Mail, MapPin, ShieldCheck } from 'lucide-react'

function WhatsAppIcon({ className = 'h-[18px] w-[18px]' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.88 11.88 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42ZM12.07 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.86 9.86 0 0 1-1.52-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 7c0 5.45-4.44 9.87-9.89 9.87Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.08 4.5.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  )
}

function FacebookIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.87.24-1.46 1.5-1.46H16.7V5c-.3-.04-1.32-.13-2.5-.13-2.48 0-4.18 1.51-4.18 4.29V11H7.3v3h2.72v8h3.48Z" />
    </svg>
  )
}

function InstagramIcon({ className = 'h-[18px] w-[18px]' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className="border-t border-zinc-900/80 bg-[#05070a]/72 backdrop-blur-md pt-16 pb-24 sm:pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Complete Company Details */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/25 bg-[#0c111a]/95 p-1">
                <img
                  src="/images/amidhara-logo-nav.webp"
                  alt="Amidhara Borewell logo"
                  width="36"
                  height="36"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <span className="font-display text-lg font-bold tracking-tight text-white">
                  {COMPANY_INFO.name}
                </span>
                <span className="block text-[10px] font-medium tracking-[0.16em] text-zinc-400 uppercase">
                  {COMPANY_INFO.tagline}
                </span>
              </div>
            </div>

            <p className="type-body-sm mt-4 max-w-sm text-zinc-300">
              Your trusted partner for reliable borewell drilling, submersible pump installation,
              water quality testing, and 24/7 emergency repair services across Vadodara and
              Gujarat.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/70 px-3 py-1.5 text-xs font-medium text-zinc-200">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              4.9★ Google Verified · 1,500+ Customers in Vadodara
            </div>

            <div className="mt-5 flex items-center gap-3">
              <a
                href="https://wa.me/919106604895"
                target="_blank"
                rel="noopener noreferrer"
                title="WhatsApp"
                aria-label="Amidhara Borewell WhatsApp"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-md shadow-emerald-950/50 transition-all duration-300 hover:scale-110 hover:bg-[#20bd5a]"
              >
                <WhatsAppIcon />
              </a>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                title="Facebook"
                aria-label="Amidhara Borewell Facebook Page"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1877F2] text-white shadow-md shadow-blue-950/50 transition-all duration-300 hover:scale-110 hover:bg-[#166fe5]"
              >
                <FacebookIcon />
              </a>
              <a
                href="https://www.instagram.com/amidhara_borewell?igsh=MWlzeGR2eWU1c3Juag=="
                target="_blank"
                rel="noopener noreferrer"
                title="Instagram"
                aria-label="Amidhara Borewell Instagram Page"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white shadow-md shadow-pink-950/50 transition-all duration-300 hover:scale-110 hover:opacity-90"
              >
                <InstagramIcon />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="type-eyebrow text-zinc-200">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-[15px] text-zinc-300">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="type-eyebrow text-zinc-200">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-[15px] text-zinc-300">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a href="#services" className="transition hover:text-sky-400">
                    {service.title} — <span className="text-zinc-400">{service.depth}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Registered Office Details */}
          <div className="lg:col-span-3">
            <h3 className="type-eyebrow text-zinc-200">
              Headquarters
            </h3>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-white" />
                <span>{COMPANY_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5 tabular-nums">
                <Phone className="h-4 w-4 shrink-0 text-sky-400" />
                <span>{COMPANY_INFO.phone}</span>
              </li>
              <li className="flex items-center gap-2.5 break-all">
                <Mail className="h-4 w-4 shrink-0 text-white" />
                <span>{COMPANY_INFO.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-zinc-900 pt-8 text-xs text-zinc-400 sm:flex-row">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <p className="text-center text-xs font-medium text-zinc-400 sm:text-right">
            {COMPANY_INFO.hours}
          </p>
        </div>

        {/* Powered By Link */}
        <div className="mt-6 flex justify-center border-t border-zinc-900/60 pt-6">
          <a
            href="https://tejaskpaisoftware.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Powered by TEJASKP AI SOFTWARE"
            className="group inline-flex min-h-[44px] max-w-full flex-wrap items-center justify-center gap-2.5 rounded-full border border-zinc-800/80 bg-[#0b101a]/80 px-4 py-2 text-center text-xs font-medium tracking-widest text-zinc-300 transition-all hover:border-sky-400/50 hover:text-white active:scale-[0.99] sm:text-sm"
          >
            <span className="text-zinc-400 transition-colors group-hover:text-zinc-200">
              POWERED BY
            </span>
            <img
              src="/images/tejaskp_logo.webp"
              alt="TEJASKP AI SOFTWARE Logo"
              width="28"
              height="28"
              loading="lazy"
              decoding="async"
              className="h-7 w-7 shrink-0 rounded-full border border-amber-500/60 object-cover shadow-md shadow-amber-950/40"
            />
            <span className="font-semibold tracking-wider text-sky-400 transition-colors group-hover:text-sky-300 group-hover:underline">
              TEJASKP AI SOFTWARE
            </span>
          </a>
        </div>
      </div>
    </footer>
  )
}
