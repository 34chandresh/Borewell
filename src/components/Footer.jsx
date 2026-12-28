import { COMPANY_INFO, NAV_LINKS, SERVICES } from '../data/siteData'
import { Phone, Mail, MapPin, ShieldCheck } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-zinc-900/80 bg-[#05070a]/72 backdrop-blur-md pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Complete Company Details */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/30 bg-zinc-900">
                <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none">
                  <path d="M14 3L19 10H9L14 3Z" fill="#ffffff" />
                  <rect x="12" y="10" width="4" height="12" rx="1" fill="#e4e4e7" />
                  <path d="M7 23C9.5 21 18.5 21 21 23" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <div>
                <span className="font-display text-lg font-bold text-white">
                  {COMPANY_INFO.name} Borewells
                </span>
                <span className="font-mono block text-[10px] tracking-widest text-zinc-400 uppercase">
                  {COMPANY_INFO.tagline}
                </span>
              </div>
            </div>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-400">
              Precision DTH &amp; rotary borewell drilling, 3D groundwater resistivity surveys,
              high-head submersible pump installations, and 24/7 borehole rehabilitation.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/70 px-3 py-1.5 font-mono text-[11px] text-zinc-300">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              {COMPANY_INFO.iso} · GST: {COMPANY_INFO.gst}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="font-mono text-xs font-semibold tracking-wider text-zinc-200 uppercase">
              Navigation
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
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
            <h4 className="font-mono text-xs font-semibold tracking-wider text-zinc-200 uppercase">
              Services
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a href="#services" className="transition hover:text-sky-400">
                    {service.title} — <span className="text-zinc-500">{service.depth}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Registered Office Details */}
          <div className="lg:col-span-3">
            <h4 className="font-mono text-xs font-semibold tracking-wider text-zinc-200 uppercase">
              Headquarters
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-zinc-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                <span>{COMPANY_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-sky-400" />
                <span>{COMPANY_INFO.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-white" />
                <span>{COMPANY_INFO.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-zinc-900 pt-8 text-xs text-zinc-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.name} Borewells Pvt. Ltd. All rights
            reserved.
          </p>
          <p className="font-mono text-[11px] text-zinc-600">
            {COMPANY_INFO.hours}
          </p>
        </div>
      </div>
    </footer>
  )
}
