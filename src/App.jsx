import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import SplashIntro from './components/SplashIntro'
import Navbar from './components/Navbar'
import LiquidBackground from './components/LiquidBackground'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import ServicesSection from './components/ServicesSection'
import WhyChooseUsSection from './components/WhyChooseUsSection'
import ProjectsSection from './components/ProjectsSection'
import ProcessSection from './components/ProcessSection'
import TestimonialsSection from './components/TestimonialsSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import WhatsappButton from './components/WhatsappButton'

export default function App() {
  const [showSplash, setShowSplash] = useState(true)

  return (
    <MotionConfig reducedMotion="user">
      {showSplash && <SplashIntro onComplete={() => setShowSplash(false)} />}
      <div className="relative min-h-screen bg-[#050810] text-zinc-100">
        <LiquidBackground />
        <Navbar />
        <div className="relative z-10">
          <main>
            <HeroSection />
            <AboutSection />
            <ServicesSection />
            <WhyChooseUsSection />
            <ProjectsSection />
            <ProcessSection />
            <TestimonialsSection />
            <ContactSection />
          </main>
          <Footer />
        </div>
        <WhatsappButton />
      </div>
    </MotionConfig>
  )
}
