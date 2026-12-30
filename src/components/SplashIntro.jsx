import { useCallback, useEffect, useRef, useState } from 'react'

const TOTAL_SPLASH_FRAMES = 75
const SPLASH_DURATION_MS = 3000

function getSplashFrameUrl(idx) {
  const num = String(idx + 1).padStart(2, '0')
  return `/images/splash-frames/frame_${num}.webp`
}

function shouldUseCanvasSplash() {
  if (typeof window === 'undefined') return false
  const isNarrow = (window.innerWidth || 1280) < 768
  const isCoarsePointer = window.matchMedia?.('(pointer: coarse)').matches ?? false
  return isNarrow || isCoarsePointer
}

export default function SplashIntro({ onComplete }) {
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete

  const [useCanvasMode, setUseCanvasMode] = useState(() => shouldUseCanvasSplash())
  const exitingRef = useRef(false)
  const exitTimerRef = useRef(0)
  const [exiting, setExiting] = useState(false)

  const triggerExit = useCallback(() => {
    if (exitingRef.current) return
    exitingRef.current = true
    setExiting(true)
    exitTimerRef.current = window.setTimeout(() => {
      onCompleteRef.current?.()
    }, 480)
  }, [])

  // Desktop/laptop <video> path with instant canvas fallback if autoplay is blocked
  useEffect(() => {
    if (useCanvasMode) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onCompleteRef.current?.()
      return
    }

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const video = videoRef.current
    const maxTimer = window.setTimeout(triggerExit, 7000)

    if (video) {
      video.defaultMuted = true
      video.muted = true
      video.playsInline = true
      const playPromise = video.play()
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Never stall or show native play overlay — switch seamlessly to canvas sequence
          setUseCanvasMode(true)
        })
      }
    }

    return () => {
      document.body.style.overflow = prevOverflow
      window.clearTimeout(maxTimer)
      if (exitTimerRef.current) window.clearTimeout(exitTimerRef.current)
    }
  }, [useCanvasMode, triggerExit])

  // Mobile/touch <canvas> frame-sequence path (zero browser play button across iOS & Android)
  useEffect(() => {
    if (!useCanvasMode) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onCompleteRef.current?.()
      return
    }

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    let cancelled = false
    let rafId = 0
    let startMs = 0
    let activeIdx = 0
    let holdTimer = 0
    const maxTimer = window.setTimeout(triggerExit, 6500)

    const images = new Array(TOTAL_SPLASH_FRAMES)

    const drawFrame = (frameIdx) => {
      const canvas = canvasRef.current
      if (!canvas) return

      let img = images[frameIdx]
      if (!img || !img.complete || !img.naturalWidth) {
        img = null
        for (let d = 1; d < TOTAL_SPLASH_FRAMES; d++) {
          const prev = images[frameIdx - d]
          if (prev && prev.complete && prev.naturalWidth) {
            img = prev
            break
          }
          const next = images[frameIdx + d]
          if (next && next.complete && next.naturalWidth) {
            img = next
            break
          }
        }
      }
      if (!img) return

      const ctx = canvas.getContext('2d')
      if (!ctx) return

      const vw = canvas.clientWidth || window.innerWidth || 390
      const vh = canvas.clientHeight || window.innerHeight || 844
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const targetW = Math.round(vw * dpr)
      const targetH = Math.round(vh * dpr)

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW
        canvas.height = targetH
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const iw = img.naturalWidth
      const ih = img.naturalHeight
      const scale = Math.min(vw / iw, vh / ih)
      const dw = iw * scale
      const dh = ih * scale
      const dx = (vw - dw) * 0.5
      const dy = (vh - dh) * 0.5

      ctx.clearRect(0, 0, vw, vh)
      ctx.drawImage(img, dx, dy, dw, dh)
    }

    const startPlayback = () => {
      if (startMs || cancelled) return
      startMs = performance.now()

      const tick = (now) => {
        if (cancelled) return
        const t = Math.min(1, (now - startMs) / SPLASH_DURATION_MS)
        const nextIdx = Math.min(
          TOTAL_SPLASH_FRAMES - 1,
          Math.floor(t * (TOTAL_SPLASH_FRAMES - 1))
        )
        if (nextIdx !== activeIdx) {
          activeIdx = nextIdx
          drawFrame(nextIdx)
        }

        if (t < 1) {
          rafId = requestAnimationFrame(tick)
        } else {
          drawFrame(TOTAL_SPLASH_FRAMES - 1)
          holdTimer = window.setTimeout(triggerExit, 260)
        }
      }

      drawFrame(0)
      rafId = requestAnimationFrame(tick)
    }

    // Prioritize keyframes + initial sequence so playback begins right away cleanly
    const loadOrder = []
    for (let i = 0; i < Math.min(12, TOTAL_SPLASH_FRAMES); i++) loadOrder.push(i)
    for (let i = 12; i < TOTAL_SPLASH_FRAMES; i += 2) loadOrder.push(i)
    for (let i = 13; i < TOTAL_SPLASH_FRAMES; i += 2) loadOrder.push(i)

    let loadedEarly = 0
    const fallbackStart = window.setTimeout(startPlayback, 220)

    for (const idx of loadOrder) {
      const img = new Image()
      img.decoding = 'async'
      img.src = getSplashFrameUrl(idx)
      img.onload = () => {
        if (cancelled) return
        if (idx === 0) drawFrame(0)
        if (idx < 10) {
          loadedEarly += 1
          if (loadedEarly >= 4) startPlayback()
        }
      }
      images[idx] = img
    }

    const onResize = () => drawFrame(activeIdx)
    window.addEventListener('resize', onResize, { passive: true })

    return () => {
      cancelled = true
      cancelAnimationFrame(rafId)
      document.body.style.overflow = prevOverflow
      window.clearTimeout(fallbackStart)
      window.clearTimeout(holdTimer)
      window.clearTimeout(maxTimer)
      if (exitTimerRef.current) window.clearTimeout(exitTimerRef.current)
      window.removeEventListener('resize', onResize)
    }
  }, [useCanvasMode, triggerExit])

  return (
    <div
      aria-label="Amidhara Borewell intro"
      className={`fixed inset-0 z-[200] flex h-[100dvh] w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_center,#f5f5f3_0%,#e6e6e4_100%)] transition-opacity duration-500 ${
        exiting ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      {useCanvasMode ? (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="block h-full w-full pointer-events-none select-none"
        />
      ) : (
        <video
          ref={videoRef}
          src="/videos/splash.mp4"
          autoPlay
          muted
          playsInline
          controls={false}
          disablePictureInPicture
          disableRemotePlayback
          x-webkit-airplay="deny"
          preload="auto"
          onEnded={triggerExit}
          onError={() => setUseCanvasMode(true)}
          className="splash-video-no-controls pointer-events-none h-full w-full select-none object-contain md:object-cover"
        />
      )}

      <button
        type="button"
        onClick={triggerExit}
        className="fixed right-4 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-[201] cursor-pointer rounded-full border border-zinc-900/15 bg-zinc-900/75 px-4 py-2 font-mono text-[11px] font-medium tracking-wider text-white uppercase shadow-lg backdrop-blur-sm transition hover:bg-zinc-900 active:scale-95 sm:right-6 sm:bottom-6"
      >
        Skip
      </button>
    </div>
  )
}
