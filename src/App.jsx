import { MotionConfig } from 'framer-motion'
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

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#050810] text-zinc-100">
        <LiquidBackground />
        <div className="relative z-10">
          <Navbar />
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
      </div>
    </MotionConfig>
  )
}
