import { useState, useEffect } from 'react'
import { Menu, X, PhoneCall, ArrowUpRight } from 'lucide-react'
import { NAV_LINKS, COMPANY_INFO } from '../data/siteData'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false)
    }
    window.addEventListener('resize', onResize, { passive: true })
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const handleLinkClick = (e, href) => {
    setMobileOpen(false)
    if (!href?.startsWith('#')) return
    const target = document.querySelector(href)
    if (!target) return
    e.preventDefault()
    requestAnimationFrame(() => {
      const top =
        href === '#home'
          ? 0
          : Math.max(0, target.getBoundingClientRect().top + window.scrollY - 72)
      window.scrollTo({ top, behavior: 'smooth' })
    })
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[100] transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-zinc-800/80 bg-[#07090d]/92 shadow-2xl shadow-black/50 backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 sm:py-4 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          className="group flex items-center gap-3 touch-manipulation"
        >
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/30 bg-zinc-900/90 shadow-inner">
            <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none">
              <path d="M14 3L19 10H9L14 3Z" fill="#ffffff" />
              <rect x="12" y="10" width="4" height="12" rx="1" fill="#e4e4e7" />
              <path
                d="M7 23C9.5 21 18.5 21 21 23"
                stroke="#38bdf8"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div className="leading-tight">
            <span className="font-display block text-lg font-bold tracking-tight text-white">
              {COMPANY_INFO.name}
              <span className="text-zinc-300">.</span>
            </span>
            <span className="font-mono block text-[10px] tracking-widest text-zinc-400 uppercase">
              Borewell Engineering
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-5 md:flex lg:gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="group relative text-sm font-medium text-zinc-300 transition-colors hover:text-white"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-white transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
            className="hidden items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/70 px-3 py-2 font-mono text-xs text-zinc-300 transition hover:border-zinc-700 hover:text-white lg:flex"
          >
            <PhoneCall className="h-3.5 w-3.5 text-sky-400" />
            {COMPANY_INFO.phone}
          </a>
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, '#contact')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200"
          >
            Get a Quote
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label="Toggle navigation menu"
          className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-xl border border-zinc-700/90 bg-zinc-900/90 p-2.5 text-zinc-100 touch-manipulation select-none active:scale-95 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-zinc-800/80 bg-[#0a0d13]/98 shadow-2xl backdrop-blur-md md:hidden"
        >
          <div className="space-y-1.5 px-4 pt-3 pb-5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="flex min-h-[44px] items-center rounded-xl px-3.5 py-2.5 text-base font-medium text-zinc-200 touch-manipulation active:bg-zinc-800/80 hover:bg-zinc-800/70 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
              className="flex min-h-[44px] items-center gap-2.5 rounded-xl border border-zinc-800 bg-zinc-900/70 px-3.5 py-2.5 font-mono text-xs text-sky-300 touch-manipulation"
            >
              <PhoneCall className="h-4 w-4 text-sky-400" />
              {COMPANY_INFO.phone}
            </a>
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="mt-2 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-zinc-950 touch-manipulation active:bg-zinc-200 hover:bg-zinc-200"
            >
              Get a Quote
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
