import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'
import { Play, X } from 'lucide-react'

const MEDIA_ITEMS = [
  {
    id: 1,
    type: 'photo',
    src: '/images/work/gallery1.jpg',
    alt: 'Amidhara Borewell tractor-mounted hydraulic drilling rig',
  },
  {
    id: 2,
    type: 'video',
    thumbnail: '/images/work/galleryvideoscreenshot1.webp',
    videoSrc: '/images/work/galleryvideo1.mp4',
    alt: 'Live borewell drilling operation in Vadodara',
  },
  {
    id: 3,
    type: 'photo',
    src: '/images/work/gallery2.jpg',
    alt: 'Submersible pump and column installation setup',
  },
  {
    id: 4,
    type: 'photo',
    src: '/images/work/gallery3.jpg',
    alt: 'Borewell casing and water recharge site work',
  },
  {
    id: 5,
    type: 'video',
    thumbnail: '/images/work/galleryvideoscreenshot2.webp',
    videoSrc: '/images/work/galleryvideo2.mp4',
    alt: 'Hydraulic rig and air compressor setup on site',
  },
  {
    id: 6,
    type: 'photo',
    src: '/images/work/gallery4.jpg',
    alt: 'Deep borewell drilling inspection across Vadodara',
  },
  {
    id: 7,
    type: 'video',
    thumbnail: '/images/work/galleryvideoscreenshot3.webp',
    videoSrc: '/images/work/galleryvideo3.mp4',
    alt: 'High-pressure air compressor flushing borewell',
  },
  {
    id: 8,
    type: 'photo',
    src: '/images/work/gallery5.jpg',
    alt: 'Residential and commercial borewell work in progress',
  },
  {
    id: 9,
    type: 'video',
    thumbnail: '/images/work/galleryvideoscreenshot4.webp',
    videoSrc: '/images/work/galleryvideo4.mp4',
    alt: 'Clean water flow output after borewell commissioning',
  },
]

function MarqueeCard({ item, onOpen }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(item)}
      aria-label={item.type === 'video' ? `Play video: ${item.alt}` : `View photo: ${item.alt}`}
      className="group relative aspect-[16/10] w-[260px] shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-zinc-800/80 bg-[#0c1018] shadow-lg shadow-black/60 transition-colors hover:border-sky-400/45 sm:w-[300px] lg:w-[330px]"
    >
      <img
        src={item.type === 'video' ? item.thumbnail : item.src}
        alt={item.alt}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />

      {item.type === 'video' && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-950/20 transition-colors group-hover:bg-slate-950/10">
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-[#080d16]/85 text-sky-400 shadow-lg backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
            <Play className="ml-0.5 h-4 w-4 fill-current" />
          </div>
        </div>
      )}
    </button>
  )
}

export default function ProjectsSection() {
  const [activeLightbox, setActiveLightbox] = useState(null)

  useEffect(() => {
    if (!activeLightbox) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveLightbox(null)
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [activeLightbox])

  const rowOneHalf = [...MEDIA_ITEMS.slice(0, 5), ...MEDIA_ITEMS.slice(0, 5)]
  const rowTwoHalf = [...MEDIA_ITEMS.slice(5), ...MEDIA_ITEMS.slice(5)]

  return (
    <section
      id="projects"
      className="relative overflow-hidden border-t border-zinc-900/80 bg-[#060a11]/45 py-16 sm:py-24 lg:py-28"
    >
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: 'radial-gradient(closest-side, rgba(14,165,233,0.08), transparent)' }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="font-mono text-xs font-semibold tracking-[0.2em] text-zinc-400 uppercase">
            Our Portfolio
          </p>
          <h2 className="font-display mt-2.5 text-3xl leading-[1.1] font-bold tracking-[-0.02em] text-sky-400 sm:text-4xl lg:text-[44px]">
            Work In Action
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
            Explore our latest drilling projects, machinery, and successful water solutions across
            Vadodara.
          </p>
        </motion.div>
      </div>

      {/* Dual-Row Infinite Marquee Showcase */}
      <div className="relative z-10 mt-10 w-full space-y-5 overflow-hidden py-4 sm:mt-12">
        {/* Soft Left & Right Edge Fade Masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-10 bg-gradient-to-r from-[#060a11] to-transparent sm:w-24"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-10 bg-gradient-to-l from-[#060a11] to-transparent sm:w-24"
        />

        {/* Row 1: Right to Left */}
        <div className="work-marquee-track flex w-max flex-nowrap gap-5 animate-[marquee-left_56s_linear_infinite] hover:[animation-play-state:paused]">
          {[...rowOneHalf, ...rowOneHalf].map((item, idx) => (
            <MarqueeCard key={`row1-${item.id}-${idx}`} item={item} onOpen={setActiveLightbox} />
          ))}
        </div>

        {/* Row 2: Left to Right */}
        <div className="work-marquee-track flex w-max flex-nowrap gap-5 animate-[marquee-right_50s_linear_infinite] hover:[animation-play-state:paused]">
          {[...rowTwoHalf, ...rowTwoHalf].map((item, idx) => (
            <MarqueeCard key={`row2-${item.id}-${idx}`} item={item} onOpen={setActiveLightbox} />
          ))}
        </div>
      </div>

      {/* Fullscreen Photo / Video Lightbox */}
      {activeLightbox &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950/95 p-3 backdrop-blur-sm sm:p-6"
            onClick={() => setActiveLightbox(null)}
          >
            <div
              className="relative flex max-h-[94vh] max-w-[94vw] flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActiveLightbox(null)}
                aria-label="Close gallery preview"
                className="absolute -top-3 -right-3 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-zinc-700 bg-zinc-900/95 text-white shadow-lg transition hover:bg-zinc-800"
              >
                <X className="h-5 w-5" />
              </button>

              {activeLightbox.type === 'video' ? (
                <video
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[84vh] max-w-[92vw] rounded-2xl bg-black object-contain shadow-2xl"
                >
                  <source src={activeLightbox.videoSrc} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              ) : (
                <img
                  src={activeLightbox.src}
                  alt={activeLightbox.alt}
                  className="max-h-[84vh] max-w-[92vw] rounded-2xl object-contain shadow-2xl"
                />
              )}
            </div>
          </div>,
          document.body
        )}
    </section>
  )
}
