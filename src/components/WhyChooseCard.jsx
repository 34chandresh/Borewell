import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'

/**
 * WhyChooseCard
 * Dark-themed industrial card matching the site palette (#07090d / #0a0f18 + orange & sky accents),
 * with desktop-only 3D cursor tilt, glowing border highlight, and animated icon.
 */
export default function WhyChooseCard({ item, index, isActive = false }) {
  const cardRef = useRef(null)
  const [hovered, setHovered] = useState(false)
  const [tiltEnabled, setTiltEnabled] = useState(false)

  const Icon = item.icon

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const check = () => setTiltEnabled(mq.matches && window.innerWidth >= 768)
    check()

    mq.addEventListener('change', check)
    window.addEventListener('resize', check)
    return () => {
      mq.removeEventListener('change', check)
      window.removeEventListener('resize', check)
    }
  }, [])

  const normX = useMotionValue(0)
  const normY = useMotionValue(0)
  const cursorX = useMotionValue(170)
  const cursorY = useMotionValue(120)

  const springCfg = { stiffness: 220, damping: 22, mass: 0.55 }
  const smoothX = useSpring(normX, springCfg)
  const smoothY = useSpring(normY, springCfg)
  const smoothCursorX = useSpring(cursorX, { stiffness: 280, damping: 26 })
  const smoothCursorY = useSpring(cursorY, { stiffness: 280, damping: 26 })

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6])
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-6, 6])

  const borderGlow = useMotionTemplate`radial-gradient(240px circle at ${smoothCursorX}px ${smoothCursorY}px, rgba(255, 255, 255, 0.85), rgba(56, 189, 248, 0.5) 50%, transparent 78%)`
  const surfaceGlow = useMotionTemplate`radial-gradient(280px circle at ${smoothCursorX}px ${smoothCursorY}px, rgba(255, 255, 255, 0.12), rgba(56, 189, 248, 0.08) 50%, transparent 80%)`

  const handleMouseMove = (e) => {
    if (!tiltEnabled) return
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    const px = e.clientX - rect.left
    const py = e.clientY - rect.top
    cursorX.set(px)
    cursorY.set(py)
    normX.set(px / rect.width - 0.5)
    normY.set(py / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    setHovered(false)
    normX.set(0)
    normY.set(0)
  }

  return (
    <div style={{ perspective: 1100 }} className="w-full">
      <motion.div
        ref={cardRef}
        onMouseEnter={() => tiltEnabled && setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileHover={tiltEnabled ? { y: -6, scale: 1.02 } : undefined}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        style={
          tiltEnabled
            ? { rotateX, rotateY, transformStyle: 'preserve-3d' }
            : undefined
        }
        className={`group relative rounded-2xl p-[1.5px] transition-shadow duration-300 will-change-transform ${
          isActive
            ? 'shadow-[0_24px_60px_-14px_rgba(0,0,0,0.9)]'
            : 'shadow-[0_12px_32px_-16px_rgba(0,0,0,0.7)]'
        }`}
      >
        {/* Base border */}
        <div
          className={`pointer-events-none absolute inset-0 rounded-2xl transition-colors duration-300 ${
            isActive ? 'bg-white/50' : 'bg-zinc-800/90'
          }`}
        />

        {/* Cursor-tracking border glow on desktop */}
        <motion.div
          style={{ background: borderGlow }}
          className={`pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300 ${
            hovered ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Dark Card Surface */}
        <div
          style={tiltEnabled ? { transformStyle: 'preserve-3d' } : undefined}
          className="relative flex flex-col justify-between overflow-hidden rounded-[15px] bg-gradient-to-br from-[#0e1420] via-[#0a0f18] to-[#070a11] p-5 sm:p-7"
        >
          <motion.div
            style={{ background: surfaceGlow }}
            className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
              hovered ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {/* Faint borewell concentric circle watermark */}
          <svg
            viewBox="0 0 100 100"
            className={`pointer-events-none absolute -top-6 -right-6 h-28 w-28 transition-transform duration-500 ${
              isActive
                ? 'scale-105 text-white/[0.1]'
                : 'text-white/[0.04]'
            }`}
            fill="none"
          >
            <circle cx="50" cy="50" r="18" stroke="currentColor" strokeWidth="2" />
            <circle cx="50" cy="50" r="32" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 4" />
            <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="1" />
          </svg>

          <div
            style={tiltEnabled ? { transform: 'translateZ(18px)' } : undefined}
            className="relative z-10"
          >
            <div className="flex items-center justify-between">
              <motion.div
                animate={
                  hovered || isActive
                    ? { rotate: [0, -6, 6, 0], scale: 1.05 }
                    : { rotate: 0, scale: 1 }
                }
                transition={{ duration: 0.45, ease: 'easeInOut' }}
                className={`flex h-12 w-12 items-center justify-center rounded-xl border transition-colors duration-300 ${
                  isActive || hovered
                    ? 'border-white bg-white text-zinc-950 shadow-lg shadow-white/20'
                    : 'border-zinc-800 bg-zinc-900 text-white'
                }`}
              >
                <Icon className="h-6 w-6" />
              </motion.div>

              <span
                className={`rounded-full border px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                  isActive
                    ? 'border-white/35 bg-white/15 text-white'
                    : 'border-zinc-800 bg-zinc-900/80 text-zinc-400'
                }`}
              >
                0{index + 1} · {item.badge}
              </span>
            </div>

            <h3 className="font-display mt-5 text-xl font-bold text-white">
              {item.title}
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
              {item.description}
            </p>
          </div>

          <div
            style={tiltEnabled ? { transform: 'translateZ(12px)' } : undefined}
            className="relative z-10 mt-6 border-t border-zinc-800/80 pt-4"
          >
            <div className="flex items-center gap-2 text-xs font-medium text-zinc-200">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-400" />
              <span>{item.highlight}</span>
            </div>

            <div className="mt-4 h-[2.5px] w-full overflow-hidden rounded-full bg-zinc-800">
              <div
                className={`h-full rounded-full bg-gradient-to-r from-white via-zinc-200 to-sky-400 transition-all duration-500 ease-out ${
                  isActive || hovered ? 'w-full' : 'w-0'
                }`}
              />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
