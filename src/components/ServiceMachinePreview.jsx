const SERVICE_PHOTO_MAP = {
  drilling: {
    src: '/images/services/drilling.jpg',
    alt: 'Borewell drilling hydraulic rig hitting pressurized water in Vadodara',
  },
  surveys: {
    src: '/images/services/installation.webp',
    alt: 'Borewell casing pipe installation and groundwater testing crew',
  },
  pumps: {
    src: '/images/services/pumps.jpg',
    alt: 'Submersible and vertical water pump manifold installation',
  },
  maintenance: {
    src: '/images/services/maintenance.jpg',
    alt: 'High-pressure air compressor for borewell flushing and 24/7 repair',
  },
}

export default function ServiceMachinePreview({ serviceId }) {
  const media = SERVICE_PHOTO_MAP[serviceId] || SERVICE_PHOTO_MAP.drilling

  return (
    <div className="relative h-44 w-full overflow-hidden rounded-xl border border-zinc-800/90 bg-[#050811] sm:h-48">
      <img
        src={media.src}
        alt={media.alt}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover brightness-[0.94] contrast-[1.04] transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050811]/70 via-transparent to-[#050811]/15" />
    </div>
  )
}
