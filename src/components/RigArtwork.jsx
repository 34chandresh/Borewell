import { motion, useTransform } from 'framer-motion'

/**
 * HeroDrillingRigBackdrop
 * Scroll-driven DTH borewell rig sequence:
 * 1) As user scrolls (0% -> 42%): Rig truck drives in from right with spinning wheels
 * 2) (38% -> 72%): Hydraulic stabilizer jacks extend & drilling mast pivots upright
 * 3) (68% -> 100%): Floodlights power on, drill string plunges into rock & DTH bit drills continuously
 */
export function HeroDrillingRigBackdrop({ scrollYProgress }) {
  const truckX = useTransform(scrollYProgress, [0, 0.42], [480, 0])
  const wheelRotate = useTransform(scrollYProgress, [0, 0.42], [0, -720])
  const headlightOpacity = useTransform(scrollYProgress, [0, 0.35, 0.5], [0.95, 0.85, 0.2])
  const jacksScaleY = useTransform(scrollYProgress, [0.38, 0.55], [0.15, 1])
  const mastRotate = useTransform(scrollYProgress, [0.42, 0.72], [-82, 0])
  const floodOpacity = useTransform(scrollYProgress, [0.68, 0.82], [0, 1])
  const drillPlungeY = useTransform(scrollYProgress, [0.7, 0.94], [-170, 0])
  const drillOpacity = useTransform(scrollYProgress, [0.66, 0.76], [0, 1])
  const shaftScaleY = useTransform(scrollYProgress, [0.74, 0.96], [0, 1])
  const activeDrillingOpacity = useTransform(scrollYProgress, [0.8, 0.94], [0, 1])

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden select-none">
      {/* Deep atmospheric radial glows */}
      <div className="absolute -top-24 right-[-10%] h-[640px] w-[640px] rounded-full bg-amber-500/12 blur-[140px]" />
      <div className="absolute bottom-[-12%] left-[15%] h-[520px] w-[520px] rounded-full bg-sky-500/12 blur-[140px]" />

      {/* Engineering grid & horizon scan */}
      <div className="bg-engineering-grid absolute inset-0 opacity-70" />

      {/* Large Drilling Machine SVG anchored on the right/center-right */}
      <svg
        viewBox="0 0 1440 860"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 h-full w-full object-cover opacity-95"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="skyFade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#07090d" stopOpacity="0.18" />
            <stop offset="78%" stopColor="#07090d" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#07090d" stopOpacity="0.98" />
          </linearGradient>
          <linearGradient id="mastSteel" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#27272a" />
            <stop offset="50%" stopColor="#71717a" />
            <stop offset="100%" stopColor="#18181b" />
          </linearGradient>
          <linearGradient id="floodBeam" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.34" />
            <stop offset="60%" stopColor="#f59e0b" stopOpacity="0.07" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="headlightCone" x1="1" y1="0.5" x2="0" y2="0.5">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="waterSpray" x1="0.5" y1="1" x2="0.5" y2="0">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.55" />
            <stop offset="65%" stopColor="#0ea5e9" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="strataLine" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Distant dark mountain & industrial terrain silhouettes */}
        <path
          d="M0 640 L180 610 L360 632 L590 595 L820 625 L1080 585 L1290 615 L1440 590 L1440 860 L0 860 Z"
          fill="#0c1018"
        />
        <path
          d="M0 690 Q360 660 720 688 T1440 676 L1440 860 L0 860 Z"
          fill="#090c12"
        />

        {/* Subsurface aquifer / geological strata cutaway hints */}
        <path d="M0 735 Q420 715 920 742 T1440 730" stroke="url(#strataLine)" strokeWidth="1.5" strokeDasharray="8 6" />
        <path d="M0 785 Q520 765 1040 792 T1440 778" stroke="url(#strataLine)" strokeWidth="1" opacity="0.55" />

        {/* Target Borehole Survey Marker on Ground */}
        <motion.circle
          cx="1044"
          cy="694"
          r="18"
          stroke="#38bdf8"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          animate={{ opacity: [0.25, 0.75, 0.25] }}
          transition={{ duration: 2.2, repeat: Infinity }}
        />

        {/* Subsurface Borehole Shaft (opens as drill penetrates) */}
        <g transform="translate(1044, 694)">
          <motion.rect
            x="-12"
            y="0"
            width="24"
            height="145"
            rx="4"
            fill="#05080f"
            stroke="#0ea5e9"
            strokeOpacity="0.35"
            strokeWidth="1.5"
            style={{ scaleY: shaftScaleY, opacity: drillOpacity, transformOrigin: '0px 0px' }}
          />
        </g>

        {/* STAGE 1: Entire Borewell Rig Truck enters from the right on scroll */}
        <motion.g style={{ x: truckX }}>
          {/* Floodlight cones from the erected mast (turn on as mast locks) */}
          <motion.g style={{ opacity: floodOpacity }}>
            <polygon points="1030,130 850,695 1210,695" fill="url(#floodBeam)" />
            <polygon points="1055,210 920,695 1190,695" fill="url(#floodBeam)" opacity="0.7" />
          </motion.g>

          {/* STAGE 2: Towering Hydraulic Drilling Mast pivoting upright around hinge (1044, 618) */}
          <g transform="translate(1044, 618)">
            <motion.g style={{ rotate: mastRotate, transformOrigin: '0px 0px' }}>
              <g transform="translate(-1044, -618)">
                {/* Left & Right Steel Mast Columns */}
                <rect x="1014" y="96" width="12" height="530" fill="url(#mastSteel)" />
                <rect x="1062" y="96" width="12" height="530" fill="url(#mastSteel)" />

                {/* Cross-bracing lattice */}
                {Array.from({ length: 14 }).map((_, idx) => {
                  const y = 115 + idx * 36
                  return (
                    <g key={idx} stroke="#3f3f46" strokeWidth="2">
                      <line x1="1026" y1={y} x2="1062" y2={y + 28} />
                      <line x1="1062" y1={y} x2="1026" y2={y + 28} />
                    </g>
                  )
                })}

                {/* Mast Crown Block & Floodlights */}
                <rect x="1004" y="82" width="80" height="18" rx="3" fill="#27272a" stroke="#f59e0b" strokeWidth="1.5" />
                <circle cx="1016" cy="91" r="4.5" fill="#fbbf24" />
                <circle cx="1072" cy="91" r="4.5" fill="#fbbf24" />

                {/* STAGE 3: Rotary Top-Drive Head moving down mast as drilling begins */}
                <motion.g style={{ opacity: drillOpacity }}>
                  <motion.g
                    animate={{ y: [0, 120, 30, 145, 0] }}
                    transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <rect x="1008" y="190" width="72" height="46" rx="4" fill="#f59e0b" stroke="#fde68a" strokeWidth="1" />
                    <rect x="1018" y="200" width="52" height="26" rx="2" fill="#18181b" />
                    <motion.circle
                      cx="1044"
                      cy="213"
                      r="6"
                      fill="#38bdf8"
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 0.8, repeat: Infinity }}
                    />
                  </motion.g>
                </motion.g>

                {/* Plunging & Vibrating Drill String + DTH Bit */}
                <motion.g style={{ y: drillPlungeY, opacity: drillOpacity }}>
                  <motion.g
                    animate={{ x: [0, -0.9, 0.9, -0.6, 0.6, 0] }}
                    transition={{ duration: 0.16, repeat: Infinity }}
                  >
                    <rect x="1039" y="236" width="10" height="572" fill="#cbd5e1" />

                    {/* Spinning helical fluting illusion descending along the pipe */}
                    <motion.g
                      animate={{ y: [0, 28] }}
                      transition={{ duration: 0.38, repeat: Infinity, ease: 'linear' }}
                    >
                      {Array.from({ length: 19 }).map((_, idx) => (
                        <line
                          key={idx}
                          x1="1039"
                          y1={248 + idx * 28}
                          x2="1049"
                          y2={258 + idx * 28}
                          stroke="#09090b"
                          strokeWidth="2.5"
                        />
                      ))}
                    </motion.g>

                    {/* Heavy Carbide DTH Hammer Drill Bit at bottom tip */}
                    <polygon points="1034,806 1054,806 1049,828 1044,836 1039,828" fill="#f59e0b" stroke="#fde68a" strokeWidth="1" />
                  </motion.g>
                </motion.g>
              </g>
            </motion.g>
          </g>

          {/* Heavy Truck Chassis, Cab (facing left as it enters), & Hydraulic Stabilizer Jacks */}
          <g transform="translate(760, 565)">
            {/* Headlight Beam illuminating entry path */}
            <motion.polygon
              points="4,66 -150,24 -150,115 4,76"
              fill="url(#headlightCone)"
              style={{ opacity: headlightOpacity }}
            />

            {/* Rear & Front Hydraulic Stabilizer Jacks extending to ground */}
            <g transform="translate(49, 92)">
              <motion.g style={{ scaleY: jacksScaleY, transformOrigin: '0px 0px' }}>
                <rect x="-7" y="0" width="14" height="44" rx="2" fill="#f59e0b" opacity="0.9" />
                <rect x="-15" y="40" width="30" height="8" rx="2" fill="#52525b" />
              </motion.g>
            </g>
            <g transform="translate(367, 92)">
              <motion.g style={{ scaleY: jacksScaleY, transformOrigin: '0px 0px' }}>
                <rect x="-7" y="0" width="14" height="44" rx="2" fill="#f59e0b" opacity="0.9" />
                <rect x="-15" y="40" width="30" height="8" rx="2" fill="#52525b" />
              </motion.g>
            </g>

            {/* Truck Cab (front-left for natural right-to-left entry) */}
            <path d="M90 20 L30 20 L8 50 L8 86 L90 86 Z" fill="#18181b" stroke="#52525b" strokeWidth="1.5" />
            <path d="M78 28 L36 28 L20 48 L78 48 Z" fill="#0c1524" stroke="#38bdf8" strokeOpacity="0.45" strokeWidth="1" />
            <circle cx="11" cy="70" r="4.5" fill="#fef08a" />

            {/* Truck Deck & High-CFM Compressor Housing */}
            <rect x="90" y="54" width="305" height="38" rx="4" fill="#18181b" stroke="#3f3f46" strokeWidth="1.5" />
            <rect x="108" y="12" width="150" height="44" rx="4" fill="#1f2430" stroke="#52525b" strokeWidth="1.5" />
            {/* Compressor Louvers */}
            <line x1="124" y1="24" x2="184" y2="24" stroke="#3f3f46" strokeWidth="2.5" />
            <line x1="124" y1="33" x2="184" y2="33" stroke="#3f3f46" strokeWidth="2.5" />
            <line x1="124" y1="42" x2="184" y2="42" stroke="#3f3f46" strokeWidth="2.5" />
            {/* Amber Strobe Beacon */}
            <rect x="198" y="20" width="46" height="10" rx="2" fill="#0ea5e9" opacity="0.28" />
            <motion.circle
              cx="116"
              cy="7"
              r="5"
              fill="#f59e0b"
              animate={{ opacity: [0.35, 1, 0.35] }}
              transition={{ duration: 0.7, repeat: Infinity }}
            />

            {/* Mast Hinge Base Pedestal */}
            <rect x="266" y="34" width="38" height="22" rx="3" fill="#27272a" stroke="#f59e0b" strokeOpacity="0.6" />
            <circle cx="284" cy="53" r="6" fill="#f59e0b" />

            {/* Heavy Wheels with Scroll-Driven Rotating Spokes */}
            {[56, 152, 232, 336].map((cx) => (
              <g key={cx} transform={`translate(${cx}, 108)`}>
                <motion.g style={{ rotate: wheelRotate, transformOrigin: '0px 0px' }}>
                  <circle cx="0" cy="0" r="24" fill="#09090b" stroke="#3f3f46" strokeWidth="3" />
                  <circle cx="0" cy="0" r="11" fill="#27272a" stroke="#71717a" strokeWidth="1.5" />
                  <line x1="-10" y1="0" x2="10" y2="0" stroke="#71717a" strokeWidth="2" />
                  <line x1="0" y1="-10" x2="0" y2="10" stroke="#71717a" strokeWidth="2" />
                  <circle cx="0" cy="0" r="4" fill="#f59e0b" />
                </motion.g>
              </g>
            ))}
          </g>
        </motion.g>

        {/* Borehole Casing Collar, Rock Sparks & Aquifer Water Plume (visible once drilling starts) */}
        <motion.g style={{ opacity: activeDrillingOpacity }}>
          {/* Pressurized Water Mist / Aquifer Plume */}
          <motion.path
            d="M1035 688 Q1000 585 955 520 Q1035 545 1105 505 Q1068 595 1055 688 Z"
            fill="url(#waterSpray)"
            animate={{ opacity: [0.3, 0.85, 0.35], scaleY: [0.88, 1.08, 0.92] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '1044px 688px' }}
          />

          {/* Casing Collar */}
          <rect x="1028" y="684" width="32" height="16" rx="2" fill="#38bdf8" opacity="0.9" />

          {/* Drilling Rock-Dust & Sparks at Borehole Collar */}
          {[
            { dx: -26, dy: -22, delay: 0 },
            { dx: 24, dy: -28, delay: 0.25 },
            { dx: -16, dy: -36, delay: 0.5 },
            { dx: 18, dy: -18, delay: 0.75 },
          ].map((spark, idx) => (
            <motion.circle
              key={idx}
              cx="1044"
              cy="686"
              r="2.6"
              fill={idx % 2 === 0 ? '#fbbf24' : '#38bdf8'}
              animate={{
                cx: [1044, 1044 + spark.dx],
                cy: [686, 686 + spark.dy, 695],
                opacity: [0, 1, 0],
              }}
              transition={{
                delay: spark.delay,
                duration: 0.9,
                repeat: Infinity,
                ease: 'easeOut',
              }}
            />
          ))}

          {/* Subsurface DTH Impact Shockwave Rings */}
          <motion.circle
            cx="1044"
            cy="822"
            r="16"
            stroke="#38bdf8"
            strokeWidth="2"
            fill="none"
            animate={{ r: [10, 48], opacity: [0.85, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeOut' }}
          />
          <motion.circle
            cx="1044"
            cy="822"
            r="16"
            stroke="#f59e0b"
            strokeWidth="1.5"
            fill="none"
            animate={{ r: [6, 36], opacity: [0.8, 0] }}
            transition={{ delay: 0.5, duration: 1.5, repeat: Infinity, ease: 'easeOut' }}
          />
        </motion.g>

        {/* Bottom vignette */}
        <rect width="1440" height="860" fill="url(#skyFade)" />
      </svg>
    </div>
  )
}

/**
 * AboutGeologicalVisual
 * Subsurface strata & borewell telemetry cutaway for the About Us image reveal card.
 */
export function AboutGeologicalVisual() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl bg-[#0a0f18]">
      <div className="bg-engineering-grid absolute inset-0 opacity-60" />
      <svg viewBox="0 0 640 520" className="relative h-full w-full" fill="none">
        <defs>
          <linearGradient id="casingMetal" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="50%" stopColor="#94a3b8" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
          <linearGradient id="aquiferGlow" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0284c7" stopOpacity="0.15" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#0284c7" stopOpacity="0.15" />
          </linearGradient>
        </defs>

        {/* Surface Sky & Rig Silhouette */}
        <rect x="0" y="0" width="640" height="130" fill="#070a10" />
        <rect x="0" y="130" width="640" height="75" fill="#171412" />
        <path d="M0 130 Q180 122 320 130 T640 128" stroke="#f59e0b" strokeOpacity="0.45" strokeWidth="2" />

        {/* Subsurface Strata Layers */}
        <path d="M0 205 Q160 192 320 208 T640 200 L640 295 L0 295 Z" fill="#141821" />
        <path d="M0 295 Q210 310 420 290 T640 302 L640 390 L0 390 Z" fill="#0f1520" />
        {/* Deep Fractured Aquifer Zone */}
        <path d="M0 390 Q240 375 450 396 T640 385 L640 460 Q400 472 220 455 T0 462 Z" fill="url(#aquiferGlow)" />
        <path d="M0 460 L640 460 L640 520 L0 520 Z" fill="#090d14" />

        {/* Compact Surface Drilling Rig */}
        <rect x="275" y="18" width="12" height="112" fill="#52525b" />
        <rect x="315" y="18" width="12" height="112" fill="#52525b" />
        <rect x="268" y="12" width="66" height="10" rx="2" fill="#f59e0b" />
        <rect x="242" y="102" width="118" height="28" rx="4" fill="#1f2937" stroke="#475569" strokeWidth="1.5" />

        {/* Vertical Borewell Casing & Screen */}
        <rect x="288" y="130" width="26" height="255" fill="url(#casingMetal)" />
        <rect x="291" y="385" width="20" height="82" fill="#0ea5e9" fillOpacity="0.35" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="4 4" />

        {/* Animated Water Flow Rising inside Borepipe */}
        <motion.line
          x1="301"
          y1="455"
          x2="301"
          y2="140"
          stroke="#38bdf8"
          strokeWidth="4"
          strokeDasharray="10 10"
          animate={{ strokeDashoffset: [0, 40] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
        />

        {/* Submersible Pump Unit at 430 ft */}
        <rect x="294" y="405" width="14" height="36" rx="3" fill="#f59e0b" />

        {/* Depth Markers */}
        {[
          { y: 165, label: '0–150 ft · Alluvial Soil' },
          { y: 248, label: '150–420 ft · Deccan Basalt' },
          { y: 342, label: '420–650 ft · Hard Granite' },
          { y: 428, label: '650–850 ft · High-Yield Aquifer' },
        ].map((item) => (
          <g key={item.label}>
            <line x1="330" y1={item.y} x2="408" y2={item.y} stroke="#475569" strokeDasharray="3 3" />
            <circle cx="330" cy={item.y} r="3" fill="#f59e0b" />
            <text x="416" y={item.y + 4} fill="#cbd5e1" fontSize="11" fontFamily="JetBrains Mono, monospace">
              {item.label}
            </text>
          </g>
        ))}

        {/* Surface Survey Radar Pulse */}
        <motion.circle
          cx="301"
          cy="425"
          r="24"
          stroke="#38bdf8"
          strokeWidth="1.5"
          animate={{ r: [16, 68, 16], opacity: [0.8, 0, 0.8] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeOut' }}
        />
      </svg>
    </div>
  )
}

/**
 * ProjectVisual
 * Custom themed visual artwork for each completed project card (no broken URLs).
 */
export function ProjectVisual({ type }) {
  if (type === 'agri-estate') {
    return (
      <svg viewBox="0 0 600 380" className="h-full w-full object-cover" fill="none">
        <rect width="600" height="380" fill="#080d14" />
        <circle cx="470" cy="95" r="140" fill="#0ea5e9" fillOpacity="0.12" />
        <circle cx="150" cy="270" r="140" fill="#f59e0b" fillOpacity="0.08" />
        <path d="M0 285 Q180 260 360 282 T600 268 L600 380 L0 380 Z" fill="#0f172a" />
        {/* Steel discharge elbow pipe */}
        <path d="M210 310 L210 215 Q210 185 240 185 L315 185" stroke="#94a3b8" strokeWidth="26" strokeLinecap="round" />
        <path d="M210 310 L210 215 Q210 185 240 185 L315 185" stroke="#334155" strokeWidth="14" strokeLinecap="round" />
        {/* High-pressure water jet */}
        <path d="M318 185 Q420 185 495 288" stroke="#38bdf8" strokeWidth="18" strokeLinecap="round" opacity="0.8" />
        <path d="M322 185 Q435 190 520 315" stroke="#bae6fd" strokeWidth="7" strokeLinecap="round" opacity="0.9" />
        <ellipse cx="498" cy="315" rx="70" ry="14" fill="#38bdf8" fillOpacity="0.28" />
        {/* Rig silhouette in background */}
        <rect x="92" y="88" width="10" height="190" fill="#27272a" />
        <rect x="116" y="88" width="10" height="190" fill="#27272a" />
        <rect x="86" y="82" width="46" height="8" fill="#f59e0b" opacity="0.7" />
      </svg>
    )
  }

  if (type === 'industrial-plant') {
    return (
      <svg viewBox="0 0 600 380" className="h-full w-full object-cover" fill="none">
        <rect width="600" height="380" fill="#090c12" />
        <circle cx="300" cy="180" r="170" fill="#f59e0b" fillOpacity="0.09" />
        {/* Pump Manifold Header */}
        <rect x="80" y="160" width="440" height="24" rx="4" fill="#334155" stroke="#64748b" />
        {/* Vertical riser pipes & valves */}
        {[160, 300, 440].map((x) => (
          <g key={x}>
            <rect x={x - 10} y="184" width="20" height="130" fill="#475569" />
            <rect x={x - 20} y="220" width="40" height="14" rx="2" fill="#f59e0b" />
            <circle cx={x} cy="122" r="20" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
            <line x1={x} y1="122" x2={x + 9} y2="112" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
            <line x1={x} y1="142" x2={x} y2="160" stroke="#94a3b8" strokeWidth="4" />
          </g>
        ))}
        {/* Control Telemetry Panel */}
        <rect x="44" y="54" width="90" height="68" rx="4" fill="#111827" stroke="#334155" />
        <rect x="54" y="66" width="70" height="22" rx="2" fill="#0284c7" fillOpacity="0.25" />
        <circle cx="62" cy="104" r="4" fill="#10b981" />
        <circle cx="78" cy="104" r="4" fill="#f59e0b" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 600 380" className="h-full w-full object-cover" fill="none">
      <rect width="600" height="380" fill="#080b11" />
      <circle cx="320" cy="120" r="150" fill="#38bdf8" fillOpacity="0.1" />
      {/* Urban Tower Silhouettes */}
      <rect x="55" y="105" width="75" height="210" fill="#111827" stroke="#1e293b" />
      <rect x="460" y="85" width="85" height="230" fill="#111827" stroke="#1e293b" />
      {/* Compact Urban DTH Rig */}
      <rect x="275" y="55" width="12" height="225" fill="#475569" />
      <rect x="310" y="55" width="12" height="225" fill="#475569" />
      <rect x="265" y="45" width="66" height="12" rx="2" fill="#f59e0b" />
      <rect x="235" y="248" width="130" height="36" rx="4" fill="#1f2937" stroke="#64748b" />
      <rect x="294" y="120" width="8" height="205" fill="#38bdf8" opacity="0.7" />
      <rect x="0" y="310" width="600" height="70" fill="#05070a" />
    </svg>
  )
}
