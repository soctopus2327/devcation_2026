import { useEffect, useRef, useCallback } from 'react'

/*
  DeerCursor – custom animated cursor system
  • Minimal glowing pointer with soft ring
  • Glowing particle trail following cursor movement
  • On hover over interactive elements: burst of geometric mini-deer silhouettes
    that spread outward in a circle and fade over ~500 ms
  • Fully disabled on mobile / touch devices
*/

const GDG_COLORS = ['#FBBC05', '#4285F4', '#EA4335', '#34A853', '#b43cdc']

// ---- Draw helpers --------------------------------------------------------

/** Draw a recognisable geometric deer head at (0,0) with the given scale */
function drawDeerIcon(ctx, s) {
  // Head (diamond body)
  ctx.beginPath()
  ctx.moveTo(0, -s * 1.1)
  ctx.lineTo(-s * 0.55, -s * 0.3)
  ctx.lineTo(0, s * 0.4)
  ctx.lineTo(s * 0.55, -s * 0.3)
  ctx.closePath()
  ctx.fill()

  // Left antler
  ctx.beginPath()
  ctx.moveTo(-s * 0.2, -s * 1.0)
  ctx.lineTo(-s * 0.55, -s * 1.7)
  ctx.lineTo(-s * 0.85, -s * 1.3)
  ctx.moveTo(-s * 0.55, -s * 1.7)
  ctx.lineTo(-s * 0.35, -s * 2.0)
  ctx.stroke()

  // Right antler (mirrored)
  ctx.beginPath()
  ctx.moveTo(s * 0.2, -s * 1.0)
  ctx.lineTo(s * 0.55, -s * 1.7)
  ctx.lineTo(s * 0.85, -s * 1.3)
  ctx.moveTo(s * 0.55, -s * 1.7)
  ctx.lineTo(s * 0.35, -s * 2.0)
  ctx.stroke()

  // Ears
  ctx.beginPath()
  ctx.ellipse(-s * 0.45, -s * 0.85, s * 0.15, s * 0.3, -0.35, 0, Math.PI * 2)
  ctx.fill()
  ctx.beginPath()
  ctx.ellipse(s * 0.45, -s * 0.85, s * 0.15, s * 0.3, 0.35, 0, Math.PI * 2)
  ctx.fill()
}

// --------------------------------------------------------------------------

export default function DeerCursor() {
  const canvasRef = useRef(null)
  const mouse = useRef({ x: -200, y: -200 })
  const smoothMouse = useRef({ x: -200, y: -200 })
  const trail = useRef([])
  const bursts = useRef([])
  const hovering = useRef(false)
  const animId = useRef(null)

  // Spawn a ring of deer icons
  const spawnBurst = useCallback((x, y) => {
    const count = 8
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count
      const speed = 2.2 + Math.random() * 1.5
      bursts.current.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        decay: 0.018 + Math.random() * 0.008,   // ~500 ms lifespan
        size: 5 + Math.random() * 3,
        color: GDG_COLORS[Math.floor(Math.random() * GDG_COLORS.length)],
        rotation: angle + Math.PI,                // face outward
      })
    }
  }, [])

  useEffect(() => {
    // ---- Mobile guard ---------------------------------------------------
    const isMobile = () =>
      window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768

    if (isMobile()) return          // render nothing, keep native cursor

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight }
    resize()
    window.addEventListener('resize', resize)

    // ---- Mouse tracking -------------------------------------------------
    const onMouseMove = (e) => {
      mouse.current.x = e.clientX
      mouse.current.y = e.clientY

      // Spawn trail particles along path
      trail.current.push({
        x: e.clientX + (Math.random() - 0.5) * 4,
        y: e.clientY + (Math.random() - 0.5) * 4,
        life: 1,
        size: 1.5 + Math.random() * 1.5,
        color: GDG_COLORS[Math.floor(Math.random() * GDG_COLORS.length)],
      })
      if (trail.current.length > 30) trail.current.shift()
    }

    // ---- Hover detection ------------------------------------------------
    const onMouseOver = (e) => {
      const hit = e.target.closest(
        'a, button, [role="button"], .card-glass-hover, input, select, textarea, [data-hover]'
      )
      if (hit) {
        if (!hovering.current) {
          hovering.current = true
          spawnBurst(mouse.current.x, mouse.current.y)
        }
      } else {
        hovering.current = false
      }
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    window.addEventListener('mouseover', onMouseOver, { passive: true })

    // ---- Render loop ----------------------------------------------------
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Smooth-follow for the pointer ring (lerp)
      smoothMouse.current.x += (mouse.current.x - smoothMouse.current.x) * 0.18
      smoothMouse.current.y += (mouse.current.y - smoothMouse.current.y) * 0.18
      const sx = smoothMouse.current.x
      const sy = smoothMouse.current.y
      const mx = mouse.current.x
      const my = mouse.current.y

      // ── Trail particles ────────────────────────────────────────────────
      for (let i = trail.current.length - 1; i >= 0; i--) {
        const t = trail.current[i]
        t.life -= 0.03
        if (t.life <= 0) { trail.current.splice(i, 1); continue }

        ctx.globalAlpha = t.life * 0.45
        ctx.fillStyle = t.color
        ctx.shadowColor = t.color
        ctx.shadowBlur = 6
        ctx.beginPath()
        ctx.arc(t.x, t.y, t.size * t.life, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.shadowBlur = 0
      ctx.globalAlpha = 1

      // ── Burst deer icons ───────────────────────────────────────────────
      for (let i = bursts.current.length - 1; i >= 0; i--) {
        const b = bursts.current[i]
        b.x += b.vx
        b.y += b.vy
        b.vx *= 0.965
        b.vy *= 0.965
        b.life -= b.decay
        if (b.life <= 0) { bursts.current.splice(i, 1); continue }

        ctx.save()
        ctx.translate(b.x, b.y)
        ctx.rotate(b.rotation)
        ctx.globalAlpha = b.life * 0.7
        ctx.fillStyle = b.color
        ctx.strokeStyle = b.color
        ctx.lineWidth = 1
        ctx.lineCap = 'round'

        drawDeerIcon(ctx, b.size * (0.6 + b.life * 0.4))

        ctx.restore()
      }

      // ── Pointer: outer smooth-follow ring ──────────────────────────────
      const ringR = hovering.current ? 24 : 18
      ctx.beginPath()
      ctx.arc(sx, sy, ringR, 0, Math.PI * 2)
      ctx.strokeStyle = hovering.current
        ? 'rgba(251, 188, 5, 0.55)'
        : 'rgba(251, 188, 5, 0.22)'
      ctx.lineWidth = 1.5
      ctx.stroke()

      // ── Pointer: inner glowing dot ─────────────────────────────────────
      ctx.shadowColor = '#FBBC05'
      ctx.shadowBlur = hovering.current ? 16 : 8
      ctx.fillStyle = '#FBBC05'
      ctx.beginPath()
      ctx.arc(mx, my, 3.5, 0, Math.PI * 2)
      ctx.fill()
      ctx.shadowBlur = 0

      // ── Mini antler accent on top of dot ───────────────────────────────
      ctx.save()
      ctx.translate(mx, my - 7)
      ctx.strokeStyle = 'rgba(251,188,5,0.45)'
      ctx.lineWidth = 1.2
      ctx.lineCap = 'round'
      // Left
      ctx.beginPath()
      ctx.moveTo(0, 0); ctx.lineTo(-3, -5); ctx.lineTo(-5.5, -3)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(-3, -5); ctx.lineTo(-2, -7)
      ctx.stroke()
      // Right
      ctx.beginPath()
      ctx.moveTo(0, 0); ctx.lineTo(3, -5); ctx.lineTo(5.5, -3)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(3, -5); ctx.lineTo(2, -7)
      ctx.stroke()
      ctx.restore()

      animId.current = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      cancelAnimationFrame(animId.current)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseover', onMouseOver)
      window.removeEventListener('resize', resize)
    }
  }, [spawnBurst])

  // SSR / mobile guard – render nothing
  if (
    typeof window !== 'undefined' &&
    (window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768)
  ) {
    return null
  }

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-[9999] pointer-events-none"
      aria-hidden="true"
    />
  )
}
