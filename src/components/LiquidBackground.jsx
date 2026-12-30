import { useEffect, useRef, useState } from 'react'

const VERTEX_SHADER = `
  attribute vec2 a_pos;
  varying vec2 v_uv;
  void main() {
    v_uv = a_pos * 0.5 + 0.5;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`

const FRAGMENT_SHADER = `
  precision highp float;

  varying vec2 v_uv;
  uniform vec2 u_res;
  uniform float u_time;
  uniform float u_scroll;
  uniform vec2 u_pointer;

  // Smooth 2D value noise + FBM for dark viscous groundwater liquid folds
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float val = 0.0;
    float amp = 0.52;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      val += amp * noise(p);
      p = rot * p * 2.03 + vec2(13.1, 7.7);
      amp *= 0.5;
    }
    return val;
  }

  void main() {
    vec2 uv = v_uv;
    float aspect = u_res.x / max(1.0, u_res.y);
    vec2 st = (uv - 0.5) * vec2(aspect, 1.0);

    // Subtle drift coupled to scroll depth so fluid responds naturally down the page
    float t = u_time * 0.11;
    vec2 p = st * 1.65 + vec2(0.0, -u_scroll * 0.42);

    // Gentle pointer ripple distortion
    vec2 pointerVec = st - (u_pointer - 0.5) * vec2(aspect, 1.0);
    float pointerDist = length(pointerVec);
    float pointerPull = exp(-pointerDist * 2.6) * 0.22;
    p += normalize(pointerVec + vec2(0.0001)) * pointerPull;

    // Two-stage domain warping for flowing liquid streams and caustics
    vec2 q = vec2(
      fbm(p + vec2(t * 0.65, t * 0.35)),
      fbm(p + vec2(-t * 0.45, t * 0.55) + vec2(5.2, 1.3))
    );

    vec2 r = vec2(
      fbm(p + 2.35 * q + vec2(1.7, 9.2) + vec2(t * 0.38, -t * 0.25)),
      fbm(p + 2.35 * q + vec2(8.3, 2.8) + vec2(-t * 0.30, t * 0.42))
    );

    float flow = fbm(p + 2.15 * r);
    float ridge = smoothstep(0.42, 0.88, flow);
    float crest = smoothstep(0.66, 0.95, length(q) * 0.65 + flow * 0.48);

    // Deep obsidian abyss + sapphire fluid currents + crisp sky-400 caustic sheen
    vec3 abyss = vec3(0.018, 0.025, 0.044);
    vec3 deepWater = vec3(0.032, 0.072, 0.135);
    vec3 liquidStream = vec3(0.055, 0.215, 0.365);
    vec3 causticRim = vec3(0.22, 0.74, 0.97);

    vec3 col = mix(abyss, deepWater, smoothstep(0.18, 0.72, flow));
    col = mix(col, liquidStream, ridge * 0.52);
    col += causticRim * crest * 0.13;
    col += causticRim * pointerPull * 0.28;

    // Soft edge vignette so typography always stays high-contrast
    float edgeFade = smoothstep(1.38, 0.22, length(st));
    col = mix(abyss * 0.85, col, edgeFade);

    gl_FragColor = vec4(col, 1.0);
  }
`

function compileShader(gl, type, source) {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader)
    return null
  }
  return shader
}

export default function LiquidBackground({ paused = false }) {
  const canvasRef = useRef(null)
  const pausedRef = useRef(paused)
  pausedRef.current = paused
  const [fallbackActive, setFallbackActive] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const gl =
      canvas.getContext('webgl', {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: 'low-power',
      }) ||
      canvas.getContext('experimental-webgl')

    if (!gl) {
      setFallbackActive(true)
      return
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER)
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER)
    if (!vs || !fs) {
      if (vs) gl.deleteShader(vs)
      if (fs) gl.deleteShader(fs)
      setFallbackActive(true)
      return
    }

    const program = gl.createProgram()
    if (!program) {
      gl.deleteShader(vs)
      gl.deleteShader(fs)
      setFallbackActive(true)
      return
    }

    gl.attachShader(program, vs)
    gl.attachShader(program, fs)
    gl.linkProgram(program)

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
      setFallbackActive(true)
      return
    }

    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    )

    const aPos = gl.getAttribLocation(program, 'a_pos')
    const uRes = gl.getUniformLocation(program, 'u_res')
    const uTime = gl.getUniformLocation(program, 'u_time')
    const uScroll = gl.getUniformLocation(program, 'u_scroll')
    const uPointer = gl.getUniformLocation(program, 'u_pointer')

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    let reducedMotion = mq.matches
    const onMotionChange = () => {
      reducedMotion = mq.matches
    }
    mq.addEventListener('change', onMotionChange)

    const pointerTarget = { x: 0.5, y: 0.5 }
    const pointerSmooth = { x: 0.5, y: 0.5 }
    let scrollTarget = 0
    let scrollSmooth = 0
    let rafId = 0
    let contextLost = false
    let isMobile = (window.innerWidth || 1280) < 768
    let lastDrawAt = 0
    const startMs = performance.now()

    const updateSize = () => {
      isMobile = (window.innerWidth || 1280) < 768
      // Lower backing buffer on mobile GPUs keeps domain-warped shader crisp and stutter-free
      const scale = isMobile
        ? 0.35
        : Math.min(1, Math.max(0.5, (window.devicePixelRatio || 1) * 0.55))
      const w = Math.max(220, Math.round(window.innerWidth * scale))
      const h = Math.max(180, Math.round(window.innerHeight * scale))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }
      gl.viewport(0, 0, canvas.width, canvas.height)
    }

    const updateScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      scrollTarget = window.scrollY / maxScroll
    }

    const onPointerMove = (e) => {
      pointerTarget.x = e.clientX / Math.max(1, window.innerWidth)
      pointerTarget.y = 1 - e.clientY / Math.max(1, window.innerHeight)
    }

    const drawFrame = (elapsedSec) => {
      if (contextLost) return
      gl.useProgram(program)
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
      gl.enableVertexAttribArray(aPos)
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

      gl.uniform2f(uRes, canvas.width, canvas.height)
      gl.uniform1f(uTime, elapsedSec)
      gl.uniform1f(uScroll, scrollSmooth)
      gl.uniform2f(uPointer, pointerSmooth.x, pointerSmooth.y)
      gl.drawArrays(gl.TRIANGLES, 0, 6)
    }

    const renderLoop = (now) => {
      rafId = requestAnimationFrame(renderLoop)
      // Pause shader redraws when hidden, under splash, or completely covered by the Hero section
      const underHero = window.scrollY < window.innerHeight * 1.8
      if (document.hidden || contextLost || pausedRef.current || underHero) return
      // Cap mobile WebGL redraw to ~30fps so touch scrolling stays silky smooth
      if (isMobile && now - lastDrawAt < 32) return
      lastDrawAt = now

      pointerSmooth.x += (pointerTarget.x - pointerSmooth.x) * 0.06
      pointerSmooth.y += (pointerTarget.y - pointerSmooth.y) * 0.06
      scrollSmooth += (scrollTarget - scrollSmooth) * 0.08

      const elapsedSec = reducedMotion ? 12.0 : (now - startMs) * 0.001
      drawFrame(elapsedSec)
    }

    const onContextLost = (e) => {
      e.preventDefault()
      contextLost = true
      setFallbackActive(true)
    }

    updateSize()
    updateScroll()

    if (reducedMotion) {
      drawFrame(12.0)
    } else {
      rafId = requestAnimationFrame(renderLoop)
    }

    window.addEventListener('resize', updateSize, { passive: true })
    window.addEventListener('scroll', updateScroll, { passive: true })
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    canvas.addEventListener('webglcontextlost', onContextLost)

    return () => {
      cancelAnimationFrame(rafId)
      mq.removeEventListener('change', onMotionChange)
      window.removeEventListener('resize', updateSize)
      window.removeEventListener('scroll', updateScroll)
      window.removeEventListener('pointermove', onPointerMove)
      canvas.removeEventListener('webglcontextlost', onContextLost)
      if (!contextLost) {
        gl.deleteBuffer(buffer)
        gl.deleteProgram(program)
        gl.deleteShader(vs)
        gl.deleteShader(fs)
      }
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050810]"
    >
      {!fallbackActive ? (
        <canvas ref={canvasRef} className="block h-full w-full" />
      ) : (
        <div className="liquid-fallback-bg absolute inset-0" />
      )}
    </div>
  )
}
