import { useCallback, useEffect, useRef, useState } from 'react'

export default function SplashIntro({ onComplete }) {
  const videoRef = useRef(null)
  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete

  const [videoSrc] = useState(() =>
    typeof window !== 'undefined' && (window.innerWidth || 1280) < 768
      ? '/videos/splash-mobile.mp4'
      : '/videos/splash.mp4'
  )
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

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onCompleteRef.current?.()
      return
    }

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const video = videoRef.current
    let stallTimer = 0
    const maxTimer = window.setTimeout(triggerExit, 7000)

    if (video) {
      video.defaultMuted = true
      video.muted = true
      const playPromise = video.play()
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // If strict battery-saver/browser blocks autoplay, dismiss cleanly instead of freezing
          stallTimer = window.setTimeout(triggerExit, 900)
        })
      }
    }

    return () => {
      document.body.style.overflow = prevOverflow
      window.clearTimeout(maxTimer)
      if (stallTimer) window.clearTimeout(stallTimer)
      if (exitTimerRef.current) window.clearTimeout(exitTimerRef.current)
    }
  }, [triggerExit])

  return (
    <div
      aria-label="Amidhara Borewell intro"
      className={`fixed inset-0 z-[200] flex h-[100dvh] w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_center,#f5f5f3_0%,#e6e6e4_100%)] transition-opacity duration-500 ${
        exiting ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <video
        ref={videoRef}
        src={videoSrc}
        autoPlay
        muted
        playsInline
        preload="auto"
        onEnded={triggerExit}
        onError={triggerExit}
        className="h-full w-full object-contain md:object-cover"
      />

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
