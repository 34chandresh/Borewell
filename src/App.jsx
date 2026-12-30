import { lazy, Suspense, startTransition, useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SplashIntro from './components/SplashIntro'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import { scrollToSection } from './utils/scrollToSection'

gsap.registerPlugin(ScrollTrigger)

const LiquidBackground = lazy(() => import('./components/LiquidBackground'))
const MotionWrapper = lazy(() => import('./components/MotionWrapper'))
const AboutSection = lazy(() => import('./components/AboutSection'))
const ServicesSection = lazy(() => import('./components/ServicesSection'))
const ProductsSection = lazy(() => import('./components/ProductsSection'))
const WhyChooseUsSection = lazy(() => import('./components/WhyChooseUsSection'))
const ProjectsSection = lazy(() => import('./components/ProjectsSection'))
const ProcessSection = lazy(() => import('./components/ProcessSection'))
const TestimonialsSection = lazy(() => import('./components/TestimonialsSection'))
const FaqSection = lazy(() => import('./components/FaqSection'))
const ContactSection = lazy(() => import('./components/ContactSection'))
const Footer = lazy(() => import('./components/Footer'))
const WhatsappButton = lazy(() => import('./components/WhatsappButton'))

function DeferredSection({ id, minHeightClass, forceAll, onMounted, children }) {
  const holderRef = useRef(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    if (forceAll) {
      startTransition(() => setMounted(true))
      return
    }
    const el = holderRef.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      startTransition(() => setMounted(true))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          observer.disconnect()
          startTransition(() => setMounted(true))
        }
      },
      { rootMargin: '1100px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [forceAll])

  useEffect(() => {
    if (mounted && onMounted) onMounted()
  }, [mounted, onMounted])

  if (mounted) {
    return (
      <Suspense
        fallback={
          <div
            id={id}
            aria-hidden="true"
            className={`${minHeightClass} border-t border-zinc-900/80 bg-[#060a11]/45`}
          />
        }
      >
        <MotionWrapper>{children}</MotionWrapper>
      </Suspense>
    )
  }

  return (
    <div
      id={id}
      ref={holderRef}
      aria-hidden="true"
      className={`${minHeightClass} border-t border-zinc-900/80 bg-[#060a11]/45`}
    />
  )
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true)
  const [forceMountAll, setForceMountAll] = useState(() => {
    if (typeof window === 'undefined') return false
    const hasSectionHash = Boolean(window.location.hash && window.location.hash !== '#home')
    const isSearchCrawler = /Googlebot|bingbot|OAI-SearchBot|GPTBot|PerplexityBot|Applebot/i.test(
      navigator.userAgent || ''
    )
    return hasSectionHash || isSearchCrawler
  })
  const [mountChromeWidgets, setMountChromeWidgets] = useState(false)
  const refreshTimerRef = useRef(0)

  const scheduleScrollRefresh = useCallback(() => {
    window.clearTimeout(refreshTimerRef.current)
    refreshTimerRef.current = window.setTimeout(() => ScrollTrigger.refresh(), 160)
  }, [])

  useEffect(() => {
    const onMountAll = () => {
      startTransition(() => setForceMountAll(true))
      scheduleScrollRefresh()
    }

    const onHash = () => {
      if (window.location.hash && window.location.hash !== '#home') {
        onMountAll()
      }
    }

    const onFirstScrollOrInput = () => {
      startTransition(() => setMountChromeWidgets(true))
    }

    const onAnchorClick = (e) => {
      if (e.defaultPrevented) return
      const link = e.target?.closest?.('a[href^="#"]')
      if (!link) return
      const href = link.getAttribute('href')
      if (!href || href.length < 2) return
      e.preventDefault()
      scrollToSection(href)
    }

    const idleTimer = window.setTimeout(onFirstScrollOrInput, 3600)

    window.addEventListener('amidhara:mount-all', onMountAll)
    window.addEventListener('hashchange', onHash)
    document.addEventListener('click', onAnchorClick)
    window.addEventListener('scroll', onFirstScrollOrInput, { passive: true, once: true })
    window.addEventListener('pointerdown', onFirstScrollOrInput, { passive: true, once: true })

    return () => {
      window.clearTimeout(idleTimer)
      window.clearTimeout(refreshTimerRef.current)
      window.removeEventListener('amidhara:mount-all', onMountAll)
      window.removeEventListener('hashchange', onHash)
      document.removeEventListener('click', onAnchorClick)
      window.removeEventListener('scroll', onFirstScrollOrInput)
      window.removeEventListener('pointerdown', onFirstScrollOrInput)
    }
  }, [])

  return (
    <>
      {showSplash && <SplashIntro onComplete={() => setShowSplash(false)} />}
      <div className="relative min-h-screen bg-[#050810] text-zinc-100">
        {mountChromeWidgets && (
          <Suspense fallback={null}>
            <LiquidBackground paused={showSplash} />
          </Suspense>
        )}
        <Navbar />
        <div className="relative z-10">
          <main>
            <HeroSection />
            <DeferredSection
              id="about"
              minHeightClass="min-h-[1150px] lg:min-h-[260vh]"
              forceAll={forceMountAll}
              onMounted={scheduleScrollRefresh}
            >
              <AboutSection />
            </DeferredSection>
            <DeferredSection
              id="services"
              minHeightClass="min-h-[1800px] sm:min-h-[1650px]"
              forceAll={forceMountAll}
              onMounted={scheduleScrollRefresh}
            >
              <ServicesSection />
            </DeferredSection>
            <DeferredSection
              id="products"
              minHeightClass="min-h-[920px]"
              forceAll={forceMountAll}
              onMounted={scheduleScrollRefresh}
            >
              <ProductsSection />
            </DeferredSection>
            <DeferredSection
              id="why-choose-us"
              minHeightClass="min-h-[260vh]"
              forceAll={forceMountAll}
              onMounted={scheduleScrollRefresh}
            >
              <WhyChooseUsSection />
            </DeferredSection>
            <DeferredSection
              id="projects"
              minHeightClass="min-h-[680px]"
              forceAll={forceMountAll}
              onMounted={scheduleScrollRefresh}
            >
              <ProjectsSection />
            </DeferredSection>
            <DeferredSection
              id="process"
              minHeightClass="min-h-[420vh]"
              forceAll={forceMountAll}
              onMounted={scheduleScrollRefresh}
            >
              <ProcessSection />
            </DeferredSection>
            <DeferredSection
              id="google-reviews"
              minHeightClass="min-h-[390vh]"
              forceAll={forceMountAll}
              onMounted={scheduleScrollRefresh}
            >
              <TestimonialsSection />
            </DeferredSection>
            <DeferredSection
              id="faq"
              minHeightClass="min-h-[760px]"
              forceAll={forceMountAll}
              onMounted={scheduleScrollRefresh}
            >
              <FaqSection />
            </DeferredSection>
            <DeferredSection
              id="contact"
              minHeightClass="min-h-[900px]"
              forceAll={forceMountAll}
              onMounted={scheduleScrollRefresh}
            >
              <ContactSection />
            </DeferredSection>
          </main>
          <DeferredSection
            id="footer-wrap"
            minHeightClass="min-h-[420px]"
            forceAll={forceMountAll}
          >
            <Footer />
          </DeferredSection>
        </div>
        {mountChromeWidgets && (
          <Suspense fallback={null}>
            <WhatsappButton />
          </Suspense>
        )}
      </div>
    </>
  )
}
