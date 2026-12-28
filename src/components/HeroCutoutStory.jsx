import { useEffect, useRef, useState } from 'react'

// 472-frame (1920x1080) WebP sequence stored in /public/images/frames2/
const TOTAL_FRAMES = 472
const SKELETON_STRIDE = 16
const MAX_CONCURRENT_FETCHES = 8
const MAX_CONCURRENT_DECODES = 20

function getFrameUrl(slotIdx) {
  return `/images/frames2/frame${slotIdx + 1}.webp`
}

function getBitmapCacheLimit() {
  const width = window.innerWidth || 1280
  return width < 768 ? 40 : 72
}

function drawCoverSource(ctx, source, sw, sh, dw, dh) {
  if (!sw || !sh || !dw || !dh) return
  const scale = Math.max(dw / sw, dh / sh)
  const drawW = sw * scale
  const drawH = sh * scale
  const focalX = dw < 768 ? 0.62 : 0.5
  const focalY = 0.5
  const dx = (dw - drawW) * focalX
  const dy = (dh - drawH) * focalY
  ctx.drawImage(source, dx, dy, drawW, drawH)
}

export default function HeroCutoutStory({ progressRef, reducedMotion }) {
  const containerRef = useRef(null)
  const renderCanvasRef = useRef(null)
  const overlayCanvasRef = useRef(null)
  const [posterReady, setPosterReady] = useState(true)

  useEffect(() => {
    const container = containerRef.current
    const renderCanvas = renderCanvasRef.current
    if (!container || !renderCanvas) return

    const rCtx = renderCanvas.getContext('2d', { alpha: false })
    if (!rCtx) return

    const frameBlobs = new Array(TOTAL_FRAMES).fill(null)
    const fetchingSlots = new Set()
    const failedSlots = new Set()
    const decodedBitmaps = new Map()
    const decodingSlots = new Set()

    const initialSlot = Math.min(
      TOTAL_FRAMES - 1,
      Math.max(0, Math.round((progressRef?.current ?? 0) * (TOTAL_FRAMES - 1)))
    )

    let disposed = false
    let currentFocusSlot = initialSlot
    let prevFocusSlot = initialSlot
    let maxBitmapLimit = getBitmapCacheLimit()
    let smoothedProgress = Math.max(0, Math.min(1, progressRef?.current ?? 0))
    let lastNow = performance.now()
    let lastDrawnSlot = -1
    let canvasActivated = false
    let resizeDirty = true
    let rafId = 0

    const activateCanvasSurface = () => {
      if (!canvasActivated) {
        canvasActivated = true
        renderCanvas.style.opacity = '1'
        setPosterReady(false)
      }
    }

    const evictFarthestBitmaps = () => {
      while (decodedBitmaps.size > maxBitmapLimit) {
        let candidate = -1
        let maxDist = -1
        for (const slotKey of decodedBitmaps.keys()) {
          if (!frameBlobs[slotKey]) continue
          const dist = Math.abs(slotKey - currentFocusSlot)
          if (dist > maxDist) {
            maxDist = dist
            candidate = slotKey
          }
        }
        if (candidate === -1) break
        const oldBmp = decodedBitmaps.get(candidate)
        decodedBitmaps.delete(candidate)
        if (oldBmp && typeof oldBmp.close === 'function') oldBmp.close()
      }
    }

    const decodeSlotBlob = (slotIdx) => {
      if (disposed || slotIdx < 0 || slotIdx >= TOTAL_FRAMES) return null
      const cached = decodedBitmaps.get(slotIdx)
      if (cached) return cached

      const blob = frameBlobs[slotIdx]
      if (!blob || decodingSlots.has(slotIdx) || decodingSlots.size >= MAX_CONCURRENT_DECODES) {
        return null
      }

      decodingSlots.add(slotIdx)
      createImageBitmap(blob)
        .then((bmp) => {
          decodingSlots.delete(slotIdx)
          if (disposed) {
            bmp.close()
            return
          }
          decodedBitmaps.set(slotIdx, bmp)
          evictFarthestBitmaps()
        })
        .catch(() => {
          decodingSlots.delete(slotIdx)
        })
      return null
    }

    const findNearestBitmap = (targetIdx) => {
      const exact = decodedBitmaps.get(targetIdx)
      if (exact) return { bmp: exact, slot: targetIdx }

      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const nextIdx = targetIdx + offset
        if (nextIdx < TOTAL_FRAMES) {
          const nextBmp = decodedBitmaps.get(nextIdx)
          if (nextBmp) return { bmp: nextBmp, slot: nextIdx }
        }
        const prevIdx = targetIdx - offset
        if (prevIdx >= 0) {
          const prevBmp = decodedBitmaps.get(prevIdx)
          if (prevBmp) return { bmp: prevBmp, slot: prevIdx }
        }
      }
      return null
    }

    const pickNextFetchSlot = () => {
      // 1) Always guarantee current focus slot & immediate neighbors first
      for (let offset = 0; offset <= 6; offset++) {
        for (const candidate of [currentFocusSlot + offset, currentFocusSlot - offset]) {
          if (
            candidate >= 0 &&
            candidate < TOTAL_FRAMES &&
            !frameBlobs[candidate] &&
            !fetchingSlots.has(candidate) &&
            !failedSlots.has(candidate)
          ) {
            return candidate
          }
        }
      }

      // 2) Sparse keyframes across the whole timeline so fast jumps never miss
      for (let i = 0; i < TOTAL_FRAMES; i += SKELETON_STRIDE) {
        if (!frameBlobs[i] && !fetchingSlots.has(i) && !failedSlots.has(i)) return i
      }
      if (
        !frameBlobs[TOTAL_FRAMES - 1] &&
        !fetchingSlots.has(TOTAL_FRAMES - 1) &&
        !failedSlots.has(TOTAL_FRAMES - 1)
      ) {
        return TOTAL_FRAMES - 1
      }

      // 3) Fill remaining frames outward from current scroll focus
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        for (const candidate of [currentFocusSlot + offset, currentFocusSlot - offset]) {
          if (
            candidate >= 0 &&
            candidate < TOTAL_FRAMES &&
            !frameBlobs[candidate] &&
            !fetchingSlots.has(candidate) &&
            !failedSlots.has(candidate)
          ) {
            return candidate
          }
        }
      }

      return -1
    }

    const fetchFrame = async (slotIdx) => {
      if (disposed || slotIdx < 0 || slotIdx >= TOTAL_FRAMES) return
      if (frameBlobs[slotIdx] || fetchingSlots.has(slotIdx)) return

      fetchingSlots.add(slotIdx)
      try {
        const res = await fetch(getFrameUrl(slotIdx), {
          priority: Math.abs(slotIdx - currentFocusSlot) <= 8 ? 'high' : 'auto',
        })
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const blob = await res.blob()
        if (disposed) return
        frameBlobs[slotIdx] = blob

        // Pre-decode frames close to current scroll focus or coarse keyframes
        if (
          Math.abs(slotIdx - currentFocusSlot) <= 32 ||
          slotIdx % SKELETON_STRIDE === 0 ||
          slotIdx === TOTAL_FRAMES - 1
        ) {
          decodeSlotBlob(slotIdx)
        }
      } catch {
        failedSlots.add(slotIdx)
      } finally {
        fetchingSlots.delete(slotIdx)
      }
    }

    const runFetchWorker = async () => {
      while (!disposed) {
        const nextSlot = pickNextFetchSlot()
        if (nextSlot === -1) return
        await fetchFrame(nextSlot)
      }
    }

    // Launch anchor frame immediately, then parallel preload workers for all 472 WebP frames
    fetchFrame(initialSlot).then(() => {
      if (disposed) return
      for (let w = 0; w < MAX_CONCURRENT_FETCHES; w++) {
        runFetchWorker()
      }
    })

    const onResize = () => {
      maxBitmapLimit = getBitmapCacheLimit()
      resizeDirty = true
    }

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(onResize) : null
    if (resizeObserver) resizeObserver.observe(container)
    window.addEventListener('resize', onResize, { passive: true })

    const paintBitmap = (bmp, slotTag, dpr, dw, dh) => {
      rCtx.setTransform(dpr, 0, 0, dpr, 0, 0)
      rCtx.imageSmoothingEnabled = true
      rCtx.imageSmoothingQuality = 'high'
      rCtx.fillStyle = '#080d16'
      rCtx.fillRect(0, 0, dw, dh)
      drawCoverSource(rCtx, bmp, bmp.width, bmp.height, dw, dh)
      lastDrawnSlot = slotTag
      resizeDirty = false
      activateCanvasSurface()
    }

    const renderLoop = (now) => {
      rafId = requestAnimationFrame(renderLoop)
      const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) * 0.001))
      lastNow = now

      const rawProgress = Math.max(0, Math.min(1, progressRef?.current ?? 0))
      if (reducedMotion || Math.abs(rawProgress - smoothedProgress) < 0.00015) {
        smoothedProgress = rawProgress
      } else {
        const lerpFactor = 1 - Math.exp(-dt * 24)
        smoothedProgress += (rawProgress - smoothedProgress) * lerpFactor
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const dw = container.clientWidth || window.innerWidth
      const dh = container.clientHeight || window.innerHeight
      const targetW = Math.round(dw * dpr)
      const targetH = Math.round(dh * dpr)

      if (renderCanvas.width !== targetW || renderCanvas.height !== targetH) {
        renderCanvas.width = targetW
        renderCanvas.height = targetH
        resizeDirty = true
      }

      const targetIdx = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(0, Math.round(smoothedProgress * (TOTAL_FRAMES - 1)))
      )
      const scrollDir = targetIdx - prevFocusSlot
      prevFocusSlot = currentFocusSlot
      currentFocusSlot = targetIdx

      const aheadCount = scrollDir >= 0 ? 34 : 16
      const behindCount = scrollDir >= 0 ? 16 : 34
      const exactBmp = decodeSlotBlob(targetIdx)
      for (let d = 1; d <= aheadCount; d++) decodeSlotBlob(targetIdx + d)
      for (let d = 1; d <= behindCount; d++) decodeSlotBlob(targetIdx - d)

      if (exactBmp) {
        if (lastDrawnSlot !== targetIdx || resizeDirty || !canvasActivated) {
          paintBitmap(exactBmp, targetIdx, dpr, dw, dh)
        }
        return
      }

      const nearest = findNearestBitmap(targetIdx)
      if (nearest && (lastDrawnSlot !== nearest.slot || resizeDirty || !canvasActivated)) {
        paintBitmap(nearest.bmp, nearest.slot, dpr, dw, dh)
      }
    }

    rafId = requestAnimationFrame(renderLoop)

    return () => {
      disposed = true
      cancelAnimationFrame(rafId)
      if (resizeObserver) resizeObserver.disconnect()
      window.removeEventListener('resize', onResize)
      for (const bmp of decodedBitmaps.values()) {
        if (bmp && typeof bmp.close === 'function') bmp.close()
      }
      decodedBitmaps.clear()
      frameBlobs.fill(null)
    }
  }, [progressRef, reducedMotion])

  useEffect(() => {
    const canvas = overlayCanvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let rafId = 0
    let wasGlowActive = false
    const start = performance.now()

    const drawOverlay = (now) => {
      rafId = requestAnimationFrame(drawOverlay)

      const t = (now - start) * 0.001
      const p = Math.max(0, Math.min(1, progressRef?.current ?? 0))
      const glowStrength = Math.max(0, Math.min(1, (p - 0.72) / 0.28))

      if (glowStrength <= 0.01) {
        if (wasGlowActive) {
          ctx.setTransform(1, 0, 0, 1, 0, 0)
          ctx.clearRect(0, 0, canvas.width, canvas.height)
          wasGlowActive = false
        }
        return
      }

      wasGlowActive = true

      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = canvas.clientWidth || window.innerWidth
      const h = canvas.clientHeight || window.innerHeight
      const targetW = Math.round(w * dpr)
      const targetH = Math.round(h * dpr)

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW
        canvas.height = targetH
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.imageSmoothingEnabled = true
      ctx.clearRect(0, 0, w, h)

      const cx = w * 0.74
      const cy = h * 0.82

      const gradient = ctx.createRadialGradient(cx, cy, 10, cx, cy, Math.max(w, h) * 0.34)
      gradient.addColorStop(0, `rgba(56, 189, 248, ${0.24 * glowStrength})`)
      gradient.addColorStop(0.55, `rgba(14, 165, 233, ${0.09 * glowStrength})`)
      gradient.addColorStop(1, 'rgba(2, 6, 23, 0)')

      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, w, h)

      if (!reducedMotion) {
        for (let i = 0; i < 18; i++) {
          const cycle = (t * 0.55 + i * 0.13) % 1
          const px = cx + Math.sin(i * 2.4 + t) * 140
          const py = cy + 30 - cycle * 150
          const radius = (2 + (i % 3) * 1.6) * glowStrength

          ctx.fillStyle = `rgba(186, 230, 253, ${(1 - cycle) * 0.62 * glowStrength})`
          ctx.beginPath()
          ctx.arc(px, py, radius, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }

    rafId = requestAnimationFrame(drawOverlay)
    return () => cancelAnimationFrame(rafId)
  }, [progressRef, reducedMotion])

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#080d16]"
    >
      {posterReady && (
        <img
          src={getFrameUrl(0)}
          alt="Borewell drilling rig arriving on site"
          className="absolute inset-0 h-full w-full object-cover object-[62%_50%] md:object-center"
        />
      )}

      <canvas
        ref={renderCanvasRef}
        style={{ opacity: 0 }}
        className="relative z-[1] block h-full w-full"
      />

      <canvas
        ref={overlayCanvasRef}
        className="absolute inset-0 z-[2] h-full w-full"
      />

      <div
        className="absolute inset-0 z-[3] md:hidden"
        style={{
          background:
            'linear-gradient(180deg, rgba(8, 13, 22, 0.42) 0%, rgba(8, 13, 22, 0.56) 45%, rgba(8, 13, 22, 0.35) 100%)',
        }}
      />

      <div
        className="absolute inset-0 z-[3]"
        style={{
          background:
            'linear-gradient(90deg, rgba(8, 13, 22, 0.58) 0%, rgba(8, 13, 22, 0.32) 24%, rgba(8, 13, 22, 0.04) 46%, rgba(8, 13, 22, 0) 68%)',
        }}
      />

      <div
        className="absolute inset-0 z-[3]"
        style={{
          background:
            'linear-gradient(180deg, rgba(8, 13, 22, 0.32) 0%, rgba(8, 13, 22, 0) 14%, rgba(8, 13, 22, 0) 86%, rgba(8, 13, 22, 0.45) 100%)',
        }}
      />
    </div>
  )
}
