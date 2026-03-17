import { useEffect, useRef } from 'react'

// ─── Low-poly deer polygons (viewBox 0 0 200 300) ────────────────────────────
const BODY = [
  { pts: '100,155 55,230 145,230',  fill: '#c0392b' },
  { pts: '100,155 145,230 175,185', fill: '#e74c3c' },
  { pts: '55,230 100,265 145,230',  fill: '#922b21' },
  { pts: '100,155 68,125 55,230',   fill: '#e67e22' },
  { pts: '100,155 132,125 175,185', fill: '#d35400' },
  { pts: '68,125 100,155 132,125',  fill: '#f39c12' },
]
const NECK = [
  { pts: '92,125 108,125 100,90',  fill: '#e67e22' },
  { pts: '92,125 78,100 100,90',   fill: '#f39c12' },
  { pts: '108,125 118,100 100,90', fill: '#e67e22' },
]
const HEAD = [
  { pts: '100,90 78,100 82,62',  fill: '#f39c12' },
  { pts: '100,90 108,62 122,88', fill: '#e67e22' },
  { pts: '82,62 100,90 108,62',  fill: '#FBBC05' },
  { pts: '82,62 68,54 74,36',    fill: '#f39c12' },
  { pts: '108,62 122,50 116,30', fill: '#e67e22' },
  { pts: '82,62 74,36 90,30',    fill: '#FBBC05' },
  { pts: '108,62 90,30 116,30',  fill: '#FBBC05' },
  { pts: '68,54 74,36 60,44',    fill: '#c0392b' },
  { pts: '60,44 68,54 56,60',    fill: '#e74c3c' },
]
const EARS = [
  { pts: '68,54 52,32 74,36',   fill: '#FBBC05' },
  { pts: '52,32 58,14 74,36',   fill: '#f39c12' },
  { pts: '58,14 68,4 74,36',    fill: '#e67e22' },
  { pts: '122,50 130,28 116,30',fill: '#FBBC05' },
  { pts: '130,28 140,14 116,30',fill: '#f39c12' },
  { pts: '140,14 148,4 116,30', fill: '#e67e22' },
]
const ANTLERS = [
  { pts: '58,14 44,4 52,32',   fill: '#922b21' },
  { pts: '44,4 28,14 52,32',   fill: '#c0392b' },
  { pts: '44,4 36,-8 28,14',   fill: '#e74c3c' },
  { pts: '36,-8 22,0 28,14',   fill: '#c0392b' },
  { pts: '22,0 10,12 28,14',   fill: '#922b21' },
  { pts: '140,14 156,4 130,28',fill: '#922b21' },
  { pts: '156,4 172,14 130,28',fill: '#c0392b' },
  { pts: '156,4 164,-8 172,14',fill: '#e74c3c' },
  { pts: '164,-8 178,0 172,14',fill: '#c0392b' },
  { pts: '178,0 190,12 172,14',fill: '#922b21' },
]
const EXTRAS = [
  { pts: '175,185 192,168 188,200', fill: '#FBBC05' },
  { pts: '192,168 202,182 188,200', fill: '#f39c12' },
  { pts: '84,68 90,74 82,74',       fill: '#1a0530' },
  { pts: '62,52 68,58 60,58',       fill: '#1a0530' },
]
const LEGS_FRONT = [
  { pts: '75,230 68,285 88,230',   fill: '#922b21' },
  { pts: '68,285 82,298 88,230',   fill: '#c0392b' },
  { pts: '108,230 102,285 122,230',fill: '#922b21' },
  { pts: '102,285 116,298 122,230',fill: '#c0392b' },
]
const LEGS_BACK = [
  { pts: '55,230 46,285 68,230',   fill: '#7b241c' },
  { pts: '46,285 60,298 68,230',   fill: '#922b21' },
  { pts: '132,230 126,285 148,230',fill: '#7b241c' },
  { pts: '126,285 140,298 148,230',fill: '#922b21' },
]

const STATIC_POLYS = [...BODY, ...NECK, ...HEAD, ...EARS, ...ANTLERS, ...EXTRAS]

// ─── A handful of code snippets for the trail ────────────────────────────────
const SNIPPETS = [
  'const hack = () => {}',
  'git commit -m "🦌"',
  'npm run build',
  '{ innovation: true }',
  'async function win()',
  '> devcation --delhi',
  'console.log("🏆")',
  'import { future }',
]
const COLORS = ['#4285F4', '#FBBC05', '#34A853', '#EA4335', '#b43cdc']

export default function LoadingScreen({ onComplete }) {
  const canvasRef   = useRef(null)
  const deerRef     = useRef(null)
  const curtainRef  = useRef(null)
  const wrapperRef  = useRef(null)
  const rafRef      = useRef(null)
  const startRef    = useRef(null)
  const particlesRef = useRef([])

  useEffect(() => {
    const canvas = canvasRef.current
    const deer   = deerRef.current
    const curtain = curtainRef.current
    const wrapper = wrapperRef.current
    if (!canvas || !deer || !curtain || !wrapper) return

    const ctx = canvas.getContext('2d')
    const TOTAL_MS   = 3800   // total animation budget
    const WALK_END   = 0.78   // fraction when deer exits right
    const FADE_START = 0.85

    let vw = window.innerWidth
    let vh = window.innerHeight

    const setSize = () => {
      vw = window.innerWidth
      vh = window.innerHeight
      canvas.width  = vw
      canvas.height = vh
    }
    setSize()
    window.addEventListener('resize', setSize, { passive: true })

    // Deer is 80vh tall; compute its pixel width from the SVG aspect (200/320)
    const deerH = vh * 0.80
    const deerW = deerH * (200 / 320)

    // Start position: fully off-screen left; end: fully off-screen right
    const xStart = -(deerW + 20)
    const xEnd   = vw + deerW + 20

    // Apply fixed size once — no reflow during animation
    deer.style.height = `${deerH}px`
    deer.style.width  = `${deerW}px`
    deer.style.bottom = '2vh'

    // ── Particle helpers ──────────────────────────────────────────────────────
    let spawnClock = 0
    const spawnParticle = (px, py) => {
      particlesRef.current.push({
        x:     px - 10 + Math.random() * 20,
        y:     py - deerH * 0.3 + Math.random() * deerH * 0.6,
        text:  SNIPPETS[Math.floor(Math.random() * SNIPPETS.length)],
        vx:    -(Math.random() * 2 + 0.8),
        vy:    (Math.random() - 0.5) * 0.9,
        size:  Math.random() * 4 + 9,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        life:  1,
        decay: Math.random() * 0.007 + 0.004,
      })
    }

    // ── Main rAF loop ─────────────────────────────────────────────────────────
    const tick = (ts) => {
      if (!startRef.current) startRef.current = ts
      const elapsed = ts - startRef.current
      const t = Math.min(elapsed / TOTAL_MS, 1)

      // Ease: ease-in-out cubic
      const ease = t < 0.5
        ? 4 * t * t * t
        : 1 - Math.pow(-2 * t + 2, 3) / 2

      // ── Deer translateX (GPU transform only) ──────────────────────────────
      const walkT = Math.min(t / WALK_END, 1)
      const walkEase = walkT < 0.5
        ? 4 * walkT * walkT * walkT
        : 1 - Math.pow(-2 * walkT + 2, 3) / 2
      const deerX = xStart + (xEnd - xStart) * walkEase

      // Body bob — pure translateY, no layout
      const bobY = Math.sin(elapsed / 120) * 7
      deer.style.transform = `translateX(${deerX}px) translateY(${bobY}px)`

      // ── Curtain clip: scaleX from 1→0, origin right ───────────────────────
      // Curtain covers the right portion; as deer walks right it shrinks from right
      const curtainScale = Math.max(1 - ease, 0)
      curtain.style.transform = `scaleX(${curtainScale})`

      // ── Canvas: particles ─────────────────────────────────────────────────
      ctx.clearRect(0, 0, vw, vh)

      spawnClock++
      if (spawnClock % 4 === 0 && t < WALK_END) {
        spawnParticle(deerX + deerW * 0.1, vh - deerH * 0.5)
      }

      particlesRef.current = particlesRef.current.filter(p => p.life > 0)
      for (const p of particlesRef.current) {
        ctx.save()
        ctx.globalAlpha = p.life * 0.85
        ctx.font        = `${p.size}px 'JetBrains Mono', monospace`
        ctx.fillStyle   = p.color
        ctx.shadowColor = p.color
        ctx.shadowBlur  = 10
        ctx.fillText(p.text, p.x, p.y)
        ctx.restore()
        p.x    += p.vx
        p.y    += p.vy
        p.life -= p.decay
      }

      // ── Wrapper fade-out ──────────────────────────────────────────────────
      if (t >= FADE_START) {
        const fadeT = (t - FADE_START) / (1 - FADE_START)
        wrapper.style.opacity = String(1 - fadeT)
      }

      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick)
      } else {
        wrapper.style.opacity = '0'
        wrapper.style.pointerEvents = 'none'
        onComplete()
      }
    }

    rafRef.current = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('resize', setSize)
    }
  }, [onComplete])

  return (
    <div
      ref={wrapperRef}
      style={{
        position: 'fixed', inset: 0, zIndex: 100,
        background: '#2d0a4e',
        overflow: 'hidden',
        willChange: 'opacity',
      }}
    >
      {/* Grid */}
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />

      {/* Atmosphere glow */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse at 50% 50%, rgba(180,60,220,0.22) 0%, transparent 65%)',
      }} />

      {/* Curtain — shrinks from right, revealing site behind */}
      <div
        ref={curtainRef}
        style={{
          position: 'absolute', inset: 0,
          background: '#2d0a4e',
          transformOrigin: 'right center',
          willChange: 'transform',
          pointerEvents: 'none',
        }}
      />

      {/* Particle canvas */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute', inset: 0,
          pointerEvents: 'none',
          zIndex: 5,
        }}
      />

      {/* GDG dots */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 2,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        pointerEvents: 'none',
      }}>
        <p style={{ color: 'rgba(255,255,255,0.12)', fontSize: 11, fontFamily: 'monospace', letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: 12 }}>
          Initializing
        </p>
        <div style={{ display: 'flex', gap: 8 }}>
          {['#4285F4','#EA4335','#FBBC05','#34A853'].map((c, i) => (
            <div key={i} style={{
              width: 8, height: 8, borderRadius: '50%',
              backgroundColor: c, opacity: 0.7,
              animation: `pulse 1.2s ease-in-out ${i * 0.18}s infinite`,
            }} />
          ))}
        </div>
      </div>

      {/* ── DEER ── */}
      <div
        ref={deerRef}
        style={{
          position: 'absolute',
          zIndex: 20,
          willChange: 'transform',
          filter: [
            'drop-shadow(0 0 40px rgba(251,188,5,0.50))',
            'drop-shadow(0 0 80px rgba(251,188,5,0.20))',
            'drop-shadow(0 0 30px rgba(180,60,220,0.50))',
            'drop-shadow(0 24px 32px rgba(0,0,0,0.65))',
          ].join(' '),
        }}
      >
        {/* Ground glow */}
        <div style={{
          position: 'absolute', bottom: -6, left: '50%',
          transform: 'translateX(-50%)',
          width: '90%', height: 20,
          background: 'radial-gradient(ellipse, rgba(251,188,5,0.30), transparent 70%)',
          filter: 'blur(8px)',
          pointerEvents: 'none',
        }} />

        <svg
          viewBox="0 -20 200 320"
          style={{ width: '100%', height: '100%', display: 'block' }}
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Devcation deer mascot"
        >
          <style>{`
            @keyframes lf {
              0%,100%{ transform:rotate(-20deg); transform-origin:100px 230px; }
              50%    { transform:rotate(20deg);  transform-origin:100px 230px; }
            }
            @keyframes lb {
              0%,100%{ transform:rotate(20deg);  transform-origin:100px 230px; }
              50%    { transform:rotate(-20deg); transform-origin:100px 230px; }
            }
            .lf{ animation:lf 0.38s ease-in-out infinite; }
            .lb{ animation:lb 0.38s ease-in-out infinite; }
          `}</style>

          {STATIC_POLYS.map((p, i) => (
            <polygon key={i} points={p.pts} fill={p.fill}
              stroke="rgba(0,0,0,0.15)" strokeWidth="0.6" />
          ))}

          <g className="lf">
            {LEGS_FRONT.map((p, i) => (
              <polygon key={i} points={p.pts} fill={p.fill}
                stroke="rgba(0,0,0,0.15)" strokeWidth="0.6" />
            ))}
          </g>

          <g className="lb">
            {LEGS_BACK.map((p, i) => (
              <polygon key={i} points={p.pts} fill={p.fill}
                stroke="rgba(0,0,0,0.15)" strokeWidth="0.6" />
            ))}
          </g>
        </svg>
      </div>

      {/* Tagline */}
      <p style={{
        position: 'absolute', bottom: 20, left: 0, right: 0,
        textAlign: 'center', zIndex: 6, pointerEvents: 'none',
        color: 'rgba(255,255,255,0.20)', fontSize: 11,
        fontFamily: 'monospace', letterSpacing: '0.45em', textTransform: 'uppercase',
      }}>
        Where Speed, Skill, and Code Converge
      </p>

      <style>{`@keyframes pulse{0%,100%{opacity:.4}50%{opacity:1}}`}</style>
    </div>
  )
}
