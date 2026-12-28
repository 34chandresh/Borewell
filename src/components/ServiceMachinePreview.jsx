import { useState } from 'react'
import { motion } from 'framer-motion'

/**
 * ServiceMachinePreview
 * Renders a live animated borewell machine / engineering viewport for each service card,
 * and seamlessly upgrades to an actual <video> loop if `/videos/service-<id>.mp4` is provided.
 */
export default function ServiceMachinePreview({ serviceId }) {
  const [hasVideo, setHasVideo] = useState(false)

  return (
    <div className="relative h-44 w-full overflow-hidden rounded-xl border border-zinc-800/90 bg-[#050811] sm:h-48">
      {/* Optional real MP4 video auto-detected from public/videos/service-<id>.mp4 */}
      <video
        src={`/videos/service-${serviceId}.mp4`}
        autoPlay
        loop
        muted
        playsInline
        onLoadedData={() => setHasVideo(true)}
        onError={() => setHasVideo(false)}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
          hasVideo ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      {/* Custom high-craft dark animated engineering visualization fallback */}
      {!hasVideo && (
        <div className="relative h-full w-full">
          <div className="bg-engineering-grid absolute inset-0 opacity-60" />

          {serviceId === 'drilling' && <DrillingRigLoop />}
          {serviceId === 'surveys' && <WaterSurveyLoop />}
          {serviceId === 'pumps' && <PumpInstallLoop />}
          {serviceId === 'maintenance' && <MaintenanceLoop />}

          {/* Subtle scanline & vignette */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050811]/85 via-transparent to-[#050811]/30" />
        </div>
      )}
    </div>
  )
}

function DrillingRigLoop() {
  return (
    <svg viewBox="0 0 420 200" className="h-full w-full" fill="none">
      {/* Sky glow */}
      <circle cx="240" cy="85" r="90" fill="#ffffff" fillOpacity="0.06" />
      {/* Ground & subsurface strata */}
      <rect x="0" y="138" width="420" height="62" fill="#17110d" />
      <rect x="0" y="165" width="420" height="35" fill="#111622" />
      <line x1="0" y1="138" x2="420" y2="138" stroke="#e2e8f0" strokeOpacity="0.45" strokeWidth="1.5" />

      {/* Borehole shaft */}
      <rect x="234" y="138" width="12" height="62" fill="#04070d" />

      {/* Truck rig silhouette */}
      <rect x="115" y="112" width="115" height="16" rx="2" fill="#e2e8f0" />
      <path d="M115 96 L142 96 L148 112 L115 112 Z" fill="#cbd5e1" />
      <rect x="154" y="96" width="60" height="16" rx="2" fill="#f8fafc" />
      {[128, 174, 212].map((cx) => (
        <circle key={cx} cx={cx} cy="132" r="7.5" fill="#090d14" stroke="#64748b" strokeWidth="2" />
      ))}

      {/* Hydraulic Mast */}
      <rect x="231" y="18" width="4" height="120" fill="#e2e8f0" />
      <rect x="245" y="18" width="4" height="120" fill="#e2e8f0" />
      <rect x="228" y="14" width="24" height="6" rx="1.5" fill="#ffffff" />

      {/* Animated Rotary Head */}
      <motion.rect
        x="228"
        y="34"
        width="24"
        height="14"
        rx="2"
        fill="#ffffff"
        animate={{ y: [0, 48, 0] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Spinning Drill Pipe */}
      <rect x="238" y="34" width="4" height="162" fill="#cbd5e1" />
      <motion.g
        animate={{ y: [0, 12] }}
        transition={{ duration: 0.35, repeat: Infinity, ease: 'linear' }}
      >
        {Array.from({ length: 12 }).map((_, i) => (
          <line
            key={i}
            x1="238"
            y1={42 + i * 12}
            x2="242"
            y2={46 + i * 12}
            stroke="#0f172a"
            strokeWidth="1.8"
          />
        ))}
      </motion.g>

      {/* Dust sparks at collar */}
      {[-12, 12, -7, 8].map((dx, i) => (
        <motion.circle
          key={i}
          cx="240"
          cy="137"
          r="2"
          fill={i % 2 === 0 ? '#ffffff' : '#94a3b8'}
          animate={{ cx: [240, 240 + dx], cy: [137, 122, 138], opacity: [0, 1, 0] }}
          transition={{ duration: 0.75, delay: i * 0.18, repeat: Infinity }}
        />
      ))}
    </svg>
  )
}

function WaterSurveyLoop() {
  return (
    <svg viewBox="0 0 420 200" className="h-full w-full" fill="none">
      {/* Subsurface strata waves */}
      <rect x="0" y="72" width="420" height="128" fill="#0b1220" />
      <path d="M0 112 Q120 98 240 114 T420 106 L420 200 L0 200 Z" fill="#0f172a" />
      <path d="M0 152 Q140 142 260 158 T420 148 L420 200 L0 200 Z" fill="#082f49" fillOpacity="0.55" />

      {/* Ground surface */}
      <line x1="0" y1="72" x2="420" y2="72" stroke="#38bdf8" strokeOpacity="0.5" strokeWidth="1.5" />

      {/* Survey Probes & Connecting Cable */}
      <line x1="70" y1="68" x2="350" y2="68" stroke="#e2e8f0" strokeWidth="1.5" />
      {[70, 140, 210, 280, 350].map((px) => (
        <rect key={px} x={px - 2} y="60" width="4" height="16" fill="#ffffff" />
      ))}

      {/* Animated Resistivity Pulse Waves */}
      {[1, 2, 3].map((ring) => (
        <motion.ellipse
          key={ring}
          cx="210"
          cy="72"
          rx="40"
          ry="20"
          stroke="#38bdf8"
          strokeWidth="1.5"
          animate={{ rx: [25, 165], ry: [12, 95], opacity: [0.85, 0] }}
          transition={{ duration: 2.6, delay: ring * 0.85, repeat: Infinity, ease: 'easeOut' }}
        />
      ))}

      {/* Target Aquifer Pocket Lock */}
      <motion.ellipse
        cx="210"
        cy="168"
        rx="56"
        ry="14"
        fill="#0ea5e9"
        fillOpacity="0.35"
        stroke="#38bdf8"
        strokeWidth="1.5"
        animate={{ opacity: [0.45, 1, 0.45] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      />
      <text x="166" y="172" fill="#e0f2fe" fontSize="9" fontFamily="JetBrains Mono, monospace">
        AQUIFER LOCK
      </text>
    </svg>
  )
}

function PumpInstallLoop() {
  return (
    <svg viewBox="0 0 420 200" className="h-full w-full" fill="none">
      {/* Borehole Casing Wall */}
      <rect x="184" y="0" width="52" height="200" fill="#061224" />
      <rect x="180" y="0" width="6" height="200" fill="#475569" />
      <rect x="234" y="0" width="6" height="200" fill="#475569" />

      {/* Column Pipe & Rising Water Flow */}
      <rect x="204" y="0" width="12" height="128" fill="#64748b" />
      <motion.line
        x1="210"
        y1="128"
        x2="210"
        y2="0"
        stroke="#38bdf8"
        strokeWidth="4"
        strokeDasharray="8 8"
        animate={{ strokeDashoffset: [0, 32] }}
        transition={{ duration: 0.7, repeat: Infinity, ease: 'linear' }}
      />

      {/* Multi-Stage Stainless Submersible Pump lowering */}
      <motion.g
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect x="196" y="114" width="28" height="64" rx="4" fill="#cbd5e1" stroke="#38bdf8" strokeWidth="1.5" />
        <rect x="198" y="128" width="24" height="10" fill="#ffffff" />
        <rect x="198" y="146" width="24" height="10" fill="#ffffff" />
      </motion.g>

      {/* Surface Pressure Manifold & Flow Output */}
      <path d="M210 22 L295 22" stroke="#94a3b8" strokeWidth="10" strokeLinecap="round" />
      <motion.path
        d="M296 22 Q335 22 360 72"
        stroke="#38bdf8"
        strokeWidth="7"
        strokeLinecap="round"
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 1.1, repeat: Infinity }}
      />
    </svg>
  )
}

function MaintenanceLoop() {
  return (
    <svg viewBox="0 0 420 200" className="h-full w-full" fill="none">
      {/* Borehole Wall */}
      <rect x="180" y="0" width="60" height="200" fill="#070d18" />
      <rect x="174" y="0" width="6" height="200" fill="#334155" />
      <rect x="240" y="0" width="6" height="200" fill="#334155" />

      {/* Camera Cable */}
      <line x1="210" y1="0" x2="210" y2="105" stroke="#e2e8f0" strokeWidth="2" />

      {/* HD Inspection Camera Probe & Air-Jet Surge */}
      <motion.g
        animate={{ y: [-12, 22, -12] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect x="200" y="88" width="20" height="28" rx="4" fill="#1e293b" stroke="#ffffff" strokeWidth="1.5" />
        <circle cx="210" cy="108" r="4" fill="#38bdf8" />
        {/* Light beam cone */}
        <polygon points="204,116 184,168 236,168 216,116" fill="#38bdf8" fillOpacity="0.2" />
      </motion.g>

      {/* Air-surge cleaning bubbles */}
      {[194, 210, 226].map((bx, i) => (
        <motion.circle
          key={bx}
          cx={bx}
          cy="170"
          r="3"
          fill="#bae6fd"
          animate={{ cy: [185, 25], opacity: [0.9, 0] }}
          transition={{ duration: 1.4, delay: i * 0.4, repeat: Infinity }}
        />
      ))}
    </svg>
  )
}
