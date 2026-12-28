import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { ArrowDownToLine, ArrowRight, Droplets, MapPin, Wrench } from 'lucide-react'
import { PROJECTS } from '../data/siteData'
import { ProjectVisual } from './RigArtwork'

const CATEGORIES = ['All', 'Agriculture', 'Industrial', 'Residential']

const COVERFLOW_PROJECTS = [
  ...PROJECTS,
  {
    id: 'solar-farm',
    visualType: 'agri-estate',
    title: 'Solar Drip Aquifer Array',
    category: 'Agriculture',
    location: 'Baramati, MH',
    depth: '760 ft',
    yield: '16,800 LPH',
    rig: 'Twin-Compressor DTH',
    summary:
      'Geophysical fracture mapping paired with a 7.5 HP solar-submersible pump setup feeding 55 acres of high-efficiency orchard drip lines.',
  },
  {
    id: 'pharma-hub',
    visualType: 'industrial-plant',
    title: 'Pharma Plant Twin-Bore',
    category: 'Industrial',
    location: 'Pithampur SEZ, MP',
    depth: '1,240 ft',
    yield: '31,000 LPH',
    rig: 'Heavy Rotary Rig',
    summary:
      'Deep 12-inch MS cased dual borewell manifold engineered for zero-downtime RO cooling towers with live SCADA flow monitoring.',
  },
  {
    id: 'villa-enclave',
    visualType: 'residential-towers',
    title: 'Emerald Enclave Villas',
    category: 'Residential',
    location: 'Baner Hills, Pune',
    depth: '790 ft',
    yield: '15,400 LPH',
    rig: 'Compact Urban DTH',
    summary:
      'Low-footprint granite borewell with sanitary bentonite grouting and silent VFD pressure-boosted stainless pumping station.',
  },
]

const PROJECT_PHOTO_MAP = {
  'agri-estate': '/images/projects/agri-estate.jpg',
  'industrial-plant': '/images/projects/industrial-plant.jpg',
  'residential-towers': '/images/projects/residential-towers.jpg',
  'solar-farm': '/images/projects/solar-farm.jpg',
  'pharma-hub': '/images/projects/pharma-hub.jpg',
  'villa-enclave': '/images/projects/villa-enclave.jpg',
}

function ProjectHeaderMedia({ project }) {
  const [imgFailed, setImgFailed] = useState(false)
  const photoSrc = PROJECT_PHOTO_MAP[project.id]

  if (photoSrc && !imgFailed) {
    return (
      <img
        src={photoSrc}
        alt={`${project.title} — ${project.location}`}
        onError={() => setImgFailed(true)}
        className="h-full w-full object-cover brightness-[0.9] contrast-[1.06]"
      />
    )
  }

  return <ProjectVisual type={project.visualType || project.id} />
}

function CoverflowCard({ project, index, total, scrollYProgress, activeIndex, isMobile }) {
  const stepDeg = isMobile ? 40 : 34

  const x = useTransform(scrollYProgress, (p) => {
    const activeFloat = p * Math.max(1, total - 1)
    const theta = (index - activeFloat) * stepDeg * (Math.PI / 180)
    const radiusX = isMobile ? 185 : 460
    return Math.sin(theta) * radiusX
  })

  const z = useTransform(scrollYProgress, (p) => {
    const activeFloat = p * Math.max(1, total - 1)
    const theta = (index - activeFloat) * stepDeg * (Math.PI / 180)
    const depth = isMobile ? 140 : 340
    return (Math.cos(theta) - 1) * depth
  })

  const rotateY = useTransform(scrollYProgress, (p) => {
    const activeFloat = p * Math.max(1, total - 1)
    return -(index - activeFloat) * (isMobile ? 32 : 30)
  })

  const scale = useTransform(scrollYProgress, (p) => {
    const activeFloat = p * Math.max(1, total - 1)
    const dist = Math.abs(index - activeFloat)
    return Math.max(0.66, 1 - dist * 0.13)
  })

  const opacity = useTransform(scrollYProgress, (p) => {
    const activeFloat = p * Math.max(1, total - 1)
    const dist = Math.abs(index - activeFloat)
    return Math.max(0, 1 - dist * 0.36)
  })

  const zIndex = useTransform(scrollYProgress, (p) => {
    const activeFloat = p * Math.max(1, total - 1)
    const dist = Math.abs(index - activeFloat)
    return Math.round(40 - dist * 8)
  })

  const isFront = activeIndex === index

  return (
    <motion.article
      style={{
        x,
        z,
        rotateY,
        scale,
        opacity,
        zIndex,
        transformStyle: 'preserve-3d',
      }}
      className={`group absolute top-1 left-1/2 flex w-[min(86vw,308px)] -translate-x-1/2 flex-col overflow-hidden rounded-2xl border bg-[#0c1018] transition-colors duration-300 sm:top-2 sm:w-[385px] lg:w-[420px] ${
        isFront
          ? 'border-white/55 shadow-[0_28px_70px_-14px_rgba(255,255,255,0.14)]'
          : 'border-zinc-800/90 shadow-2xl shadow-black/80'
      }`}
    >
      {/* Visual Header with Smooth Hover Zoom */}
      <div className="relative h-40 overflow-hidden border-b border-zinc-800/80 sm:h-48 lg:h-52">
        <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-110">
          <ProjectHeaderMedia project={project} />
        </div>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0c1018] via-transparent to-transparent opacity-80" />

        <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-md border border-zinc-700/80 bg-zinc-950/85 px-2.5 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-md">
          <span className="text-zinc-500">0{index + 1}</span>
          <span>·</span>
          <span>{project.category}</span>
        </div>

        <div className="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-md border border-sky-500/35 bg-sky-500/15 px-2.5 py-1 font-mono text-[11px] text-sky-300 backdrop-blur-md">
          <Droplets className="h-3.5 w-3.5" />
          {project.yield}
        </div>
      </div>

      {/* Project Body */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-6">
        <div>
          <div className="flex items-center gap-1.5 font-mono text-xs text-zinc-400">
            <MapPin className="h-3.5 w-3.5 text-white" />
            <span>{project.location}</span>
          </div>

          <h3 className="font-display mt-2 text-xl font-bold text-white transition-colors group-hover:text-zinc-200">
            {project.title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
            {project.summary}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-zinc-800/80 pt-3.5 font-mono text-xs">
          <span className="flex items-center gap-1.5 text-zinc-300">
            <ArrowDownToLine className="h-3.5 w-3.5 text-sky-400" />
            Depth: <strong className="text-white">{project.depth}</strong>
          </span>
          <span className="flex items-center gap-1.5 text-zinc-500">
            <Wrench className="h-3 w-3 text-white" />
            {project.rig}
          </span>
        </div>
      </div>
    </motion.article>
  )
}

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [activeIndex, setActiveIndex] = useState(0)
  const [isMobile, setIsMobile] = useState(false)

  const sectionRef = useRef(null)

  const filteredProjects =
    activeFilter === 'All'
      ? COVERFLOW_PROJECTS
      : COVERFLOW_PROJECTS.filter((project) => project.category === activeFilter)

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768)
    onResize()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    setActiveIndex(0)
  }, [activeFilter])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (filteredProjects.length <= 1) {
      setActiveIndex(0)
      return
    }
    const idx = Math.min(
      filteredProjects.length - 1,
      Math.max(0, Math.round(latest * (filteredProjects.length - 1)))
    )
    setActiveIndex(idx)
  })

  const isScrollable = filteredProjects.length > 1
  const cylinderSweep = useTransform(scrollYProgress, [0, 1], [0, -140])

  const scrollToProjectIndex = (idx) => {
    const el = sectionRef.current
    if (!el || !isScrollable) return
    const sectionTop = el.getBoundingClientRect().top + window.scrollY
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight)
    const targetTop = sectionTop + (idx / Math.max(1, filteredProjects.length - 1)) * scrollable
    window.scrollTo({ top: targetTop, behavior: 'smooth' })
  }

  return (
    <section
      id="projects"
      ref={sectionRef}
      style={{ height: isScrollable ? '260vh' : 'auto' }}
      className="relative border-t border-zinc-900/80 bg-[#060a11]/45"
    >
      <div
        className={
          isScrollable
            ? 'sticky top-0 flex min-h-screen flex-col justify-center overflow-hidden pt-16 pb-6 sm:pt-20 sm:pb-10'
            : 'overflow-hidden py-16 sm:py-24 lg:py-28'
        }
      >
        {/* Atmospheric Radial Lighting */}
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 h-[440px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ background: 'radial-gradient(closest-side, rgba(255,255,255,0.05), transparent)' }}
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section Header + Category Filters */}
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="font-display text-3xl leading-[1.1] font-bold tracking-[-0.02em] text-sky-400 sm:text-4xl lg:text-[44px]">
                Our Projects
              </h2>
              <p className="font-display mt-3 text-xl leading-snug font-semibold tracking-tight text-zinc-300 sm:text-2xl">
                Completed Borewell Installations
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveFilter(category)}
                  className={`rounded-lg px-3 py-1.5 font-mono text-xs transition sm:px-4 sm:py-2 ${
                    activeFilter === category
                      ? 'bg-white font-semibold text-zinc-950'
                      : 'border border-zinc-800 bg-zinc-900/70 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* 3D Cylinder / Curved Coverflow Scroll Stage */}
          <div
            style={{ perspective: 1400, transformStyle: 'preserve-3d' }}
            className="relative mx-auto mt-6 h-[430px] w-full sm:mt-10 sm:h-[450px] lg:mt-12 lg:h-[465px]"
          >
            {/* True 3D Turntable Ring Beneath the Cylinder */}
            <motion.div
              style={{ rotateX: 74, rotateZ: cylinderSweep }}
              className="pointer-events-none absolute -bottom-64 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full border border-dashed border-white/25 bg-radial from-white/[0.06] to-transparent"
            />

            {filteredProjects.map((project, index) => (
              <CoverflowCard
                key={project.id}
                project={project}
                index={index}
                total={filteredProjects.length}
                scrollYProgress={scrollYProgress}
                activeIndex={activeIndex}
                isMobile={isMobile}
              />
            ))}
          </div>

          {/* Bottom Coverflow Index Pills & Quote CTA */}
          <div className="relative z-20 mt-6 flex flex-col items-center justify-between gap-3 sm:mt-6 sm:flex-row sm:gap-4">
            <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
              {filteredProjects.map((proj, idx) => (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => scrollToProjectIndex(idx)}
                  className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] transition-all duration-300 sm:px-3 ${
                    activeIndex === idx
                      ? 'border-white bg-white font-semibold text-zinc-950 shadow-sm shadow-white/25'
                      : 'border-zinc-800 bg-zinc-900/80 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                  }`}
                >
                  <span>0{idx + 1}</span>
                  <span className="hidden md:inline">{proj.category}</span>
                </button>
              ))}
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-white transition hover:text-zinc-300"
            >
              Start a Borewell Project
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
