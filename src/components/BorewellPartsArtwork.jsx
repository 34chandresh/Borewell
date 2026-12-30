import { useState } from 'react'

const PART_IMAGES = {
  'dth-bit': {
    src: '/images/parts/dth-bit.jpg',
    alt: 'Tungsten-carbide button rotary rock drill bit',
  },
  'drill-rod': {
    src: '/images/parts/drill-rod.jpg',
    alt: 'Stacked heavy-wall steel API drill rod pipes',
  },
  'casing-pipe': {
    src: '/images/parts/casing-pipe.jpg',
    alt: 'Heavy-duty blue PVC borewell water casing pipes',
  },
  'screen-filter': {
    src: '/images/parts/screen-filter.jpg',
    alt: 'Perforated aquifer intake filter pipes surrounded by gravel pack',
  },
  'submersible-pump': {
    src: '/images/parts/submersible-pump.jpg',
    alt: 'Borewell submersible pump riser pipe and armored power cable setup',
  },
  'wellhead-assembly': {
    src: '/images/parts/wellhead-assembly.jpg',
    alt: 'Industrial borewell wellhead flange, valves, and pressure gauge assembly',
  },
}

export function BorewellPartDiagram({ partId }) {
  const [imgFailed, setImgFailed] = useState(false)
  const photo = PART_IMAGES[partId]

  if (photo && !imgFailed) {
    return (
      <div className="group relative h-44 w-full overflow-hidden rounded-2xl border border-white/10 bg-[#070B11] sm:h-52 md:h-56 lg:h-64">
        <img
          src={photo.src}
          alt={photo.alt}
          loading="lazy"
          decoding="async"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover brightness-[0.9] contrast-[1.06] transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0F14]/80 via-[#0B0F14]/10 to-transparent" />
        <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />
      </div>
    )
  }

  return (
    <div className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#070B11] p-3 sm:h-52 sm:p-4 md:h-56 lg:h-64">
      {/* Subtle blueprint grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundSize: '20px 20px',
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
        }}
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#F59E0B]/[0.08] to-transparent" />

      {partId === 'dth-bit' && (
        <svg viewBox="0 0 260 150" className="relative z-10 h-full w-full max-w-[240px]">
          <defs>
            <linearGradient id="steelBody" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="45%" stopColor="#94a3b8" />
              <stop offset="75%" stopColor="#475569" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
            <linearGradient id="amberAccent" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#d97706" />
            </linearGradient>
          </defs>
          {/* Hammer Cylinder */}
          <rect x="96" y="10" width="68" height="46" rx="4" fill="url(#steelBody)" stroke="#334155" />
          <rect x="92" y="56" width="76" height="16" rx="3" fill="#334155" />
          {/* Bit Flutes */}
          <path d="M98 72 L162 72 L156 112 L104 112 Z" fill="url(#steelBody)" />
          <rect x="112" y="74" width="8" height="36" rx="2" fill="#0f172a" opacity="0.7" />
          <rect x="140" y="74" width="8" height="36" rx="2" fill="#0f172a" opacity="0.7" />
          {/* Tungsten Carbide Cutting Crown */}
          <path d="M100 112 L160 112 L148 130 L112 130 Z" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.2" />
          {[108, 120, 130, 140, 152].map((cx, i) => (
            <circle
              key={cx}
              cx={cx}
              cy={i % 2 === 0 ? 124 : 129}
              r="4.5"
              fill="url(#amberAccent)"
              stroke="#fef3c7"
              strokeWidth="0.7"
            />
          ))}
          {/* Impact motion ticks */}
          <path d="M74 92 L74 124 M68 118 L74 126 L80 118" stroke="#f59e0b" strokeWidth="1.6" fill="none" strokeLinecap="round" />
          <path d="M186 92 L186 124 M180 118 L186 126 L192 118" stroke="#f59e0b" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        </svg>
      )}

      {partId === 'drill-rod' && (
        <svg viewBox="0 0 260 150" className="relative z-10 h-full w-full max-w-[240px]">
          <defs>
            <linearGradient id="rodGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="40%" stopColor="#cbd5e1" />
              <stop offset="70%" stopColor="#64748b" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
          </defs>
          {/* Upper Box Coupling */}
          <rect x="96" y="14" width="68" height="26" rx="4" fill="#334155" stroke="#64748b" />
          {/* Main Heavy-Wall Steel Tube */}
          <rect x="104" y="40" width="52" height="70" fill="url(#rodGrad)" />
          {/* Internal Compressed Air Channel */}
          <rect x="124" y="20" width="12" height="110" fill="#38bdf8" opacity="0.22" />
          <path d="M130 24 L130 124" stroke="#38bdf8" strokeWidth="1.8" strokeDasharray="5 5" />
          {/* API Tapered Pin Threads */}
          <path d="M106 110 L154 110 L146 134 L114 134 Z" fill="url(#rodGrad)" stroke="#f59e0b" strokeWidth="1.1" />
          {[115, 120, 125, 130].map((y) => (
            <line key={y} x1="110" y1={y} x2="150" y2={y + 2} stroke="#0f172a" strokeWidth="1.6" />
          ))}
          {/* Torque Rotation Arc */}
          <path d="M72 68 C72 52, 92 48, 96 54" stroke="#f59e0b" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <path d="M188 82 C188 98, 168 102, 164 96" stroke="#f59e0b" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        </svg>
      )}

      {partId === 'casing-pipe' && (
        <svg viewBox="0 0 260 150" className="relative z-10 h-full w-full max-w-[240px]">
          <defs>
            <linearGradient id="pvcWall" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#0c4a6e" />
              <stop offset="38%" stopColor="#38bdf8" />
              <stop offset="72%" stopColor="#0284c7" />
              <stop offset="100%" stopColor="#082f49" />
            </linearGradient>
          </defs>
          {/* Surrounding Earth / Overburden Cutaway */}
          <rect x="44" y="18" width="42" height="114" rx="4" fill="#422918" opacity="0.55" />
          <rect x="174" y="18" width="42" height="114" rx="4" fill="#422918" opacity="0.55" />
          {/* Casing Pipe Body */}
          <rect x="92" y="14" width="76" height="122" rx="4" fill="url(#pvcWall)" stroke="#7dd3fc" strokeWidth="1" />
          {/* Bell Socket Collar */}
          <rect x="86" y="34" width="88" height="18" rx="4" fill="#0369a1" stroke="#bae6fd" strokeWidth="1" />
          {/* Protective Rib Rings */}
          {[68, 84, 100, 116].map((y) => (
            <rect key={y} x="89" y={y} width="82" height="5" rx="2" fill="#e0f2fe" opacity="0.32" />
          ))}
          {/* Sanitary Grout Shield Callout */}
          <rect x="82" y="18" width="8" height="114" rx="2" fill="#f59e0b" opacity="0.6" />
          <rect x="170" y="18" width="8" height="114" rx="2" fill="#f59e0b" opacity="0.6" />
        </svg>
      )}

      {partId === 'screen-filter' && (
        <svg viewBox="0 0 260 150" className="relative z-10 h-full w-full max-w-[240px]">
          <defs>
            <linearGradient id="filterPipe" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="45%" stopColor="#475569" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
          </defs>
          {/* Gravel Pack Pebbles */}
          {[
            [62, 34], [72, 56], [58, 82], [70, 108], [60, 126],
            [196, 36], [186, 62], [200, 86], [188, 112], [198, 128],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="6.5" fill="#78716c" opacity="0.65" />
          ))}
          {/* Slotted Screen Cylinder */}
          <rect x="92" y="14" width="76" height="122" rx="4" fill="url(#filterPipe)" stroke="#38bdf8" strokeWidth="1.2" />
          {/* Precision Vertical Laser Slots */}
          {[102, 114, 126, 138, 150].map((x) => (
            <g key={x}>
              <rect x={x} y="28" width="4" height="36" rx="2" fill="#38bdf8" />
              <rect x={x} y="78" width="4" height="42" rx="2" fill="#38bdf8" />
            </g>
          ))}
          {/* Clean Water Inflow Arrows */}
          <path d="M52 54 L88 54 M82 49 L89 54 L82 59" stroke="#38bdf8" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M208 94 L172 94 M178 89 L171 94 L178 99" stroke="#38bdf8" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      )}

      {partId === 'submersible-pump' && (
        <svg viewBox="0 0 260 150" className="relative z-10 h-full w-full max-w-[240px]">
          <defs>
            <linearGradient id="ssPump" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="42%" stopColor="#f1f5f9" />
              <stop offset="78%" stopColor="#94a3b8" />
              <stop offset="100%" stopColor="#1e293b" />
            </linearGradient>
          </defs>
          {/* Brass Discharge Head */}
          <path d="M112 10 L148 10 L154 24 L106 24 Z" fill="#f59e0b" />
          {/* Multi-Stage Impeller Housing */}
          <rect x="104" y="24" width="52" height="48" rx="3" fill="url(#ssPump)" stroke="#64748b" />
          {[32, 41, 50, 59].map((y) => (
            <line key={y} x1="104" y1={y} x2="156" y2={y} stroke="#334155" strokeWidth="1.4" />
          ))}
          {/* Suction Mesh Screen */}
          <rect x="106" y="72" width="48" height="14" fill="#0284c7" stroke="#38bdf8" strokeWidth="1" />
          {/* Lower Submersible Motor */}
          <rect x="106" y="86" width="48" height="50" rx="5" fill="url(#ssPump)" stroke="#475569" />
          {/* Waterproof Power Cable Guard */}
          <rect x="156" y="24" width="6" height="104" rx="2" fill="#f59e0b" />
          {/* Upward Pressurized Water Stream */}
          <path d="M130 6 L130 0 M122 8 L130 1 L138 8" stroke="#38bdf8" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        </svg>
      )}

      {partId === 'wellhead-assembly' && (
        <svg viewBox="0 0 260 150" className="relative z-10 h-full w-full max-w-[240px]">
          <defs>
            <linearGradient id="flangeSteel" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="50%" stopColor="#94a3b8" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
          </defs>
          {/* Concrete Sanitary Pad */}
          <rect x="52" y="114" width="156" height="18" rx="4" fill="#334155" stroke="#475569" />
          {/* Surface Casing Neck & Bolted Flange */}
          <rect x="102" y="88" width="56" height="26" fill="url(#flangeSteel)" />
          <rect x="90" y="78" width="80" height="12" rx="3" fill="#f59e0b" />
          {/* GI Delivery Pipe & 90deg Elbow */}
          <rect x="116" y="40" width="28" height="38" fill="url(#flangeSteel)" />
          <path d="M116 42 Q116 26 134 26 L186 26 L186 50 L144 50" fill="url(#flangeSteel)" stroke="#64748b" />
          {/* Flow Control Valve Wheel */}
          <rect x="158" y="16" width="20" height="5" rx="2" fill="#f59e0b" />
          <line x1="168" y1="21" x2="168" y2="28" stroke="#cbd5e1" strokeWidth="3" />
          {/* Pressure Gauge */}
          <line x1="128" y1="26" x2="128" y2="18" stroke="#94a3b8" strokeWidth="2.5" />
          <circle cx="128" cy="12" r="9" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.8" />
          <line x1="128" y1="12" x2="133" y2="8" stroke="#f59e0b" strokeWidth="1.6" strokeLinecap="round" />
          {/* Outflow Water Stream */}
          <path d="M192 38 L222 38 M216 33 L223 38 L216 43" stroke="#38bdf8" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        </svg>
      )}
    </div>
  )
}
