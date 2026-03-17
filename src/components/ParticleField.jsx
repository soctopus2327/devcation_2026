import React, { useEffect, useRef } from 'react'

export default function ParticleField() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d', { alpha: false }) // Opt-out of alpha canvas blending if possible for speed, we'll draw a solid dark bg
    let animId

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const GDG_COLORS = ['#4285F4', '#EA4335', '#FBBC05', '#34A853', '#b43cdc']

    // Reduced number of particles for performance
    const particles = Array.from({ length: 40 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2 + 0.5,
      dx: (Math.random() - 0.5) * 0.4,
      dy: (Math.random() - 0.5) * 0.4,
      color: GDG_COLORS[Math.floor(Math.random() * GDG_COLORS.length)],
      alpha: Math.random() * 0.6 + 0.2,
    }))

    const bgFill = '#2d0a4e';

    const draw = () => {
      // Use a solid fill instead of clearRect for better composite performance
      ctx.fillStyle = bgFill;
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Draw grid
      ctx.strokeStyle = 'rgba(251, 188, 5, 0.03)' // fainter
      ctx.lineWidth = 1
      ctx.beginPath()
      for (let x = 0; x < canvas.width; x += 100) { // wider grid = less lines
        ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height)
      }
      for (let y = 0; y < canvas.height; y += 100) {
        ctx.moveTo(0, y); ctx.lineTo(canvas.width, y)
      }
      ctx.stroke()

      // Draw connections with spatial awareness simulation (optimized O(N^2))
      ctx.lineWidth = 0.5
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j]
          
          // Quick bounding box check before expensive hypotenuse
          if (Math.abs(p.x - q.x) < 100 && Math.abs(p.y - q.y) < 100) {
            const dist = Math.hypot(p.x - q.x, p.y - q.y)
            if (dist < 100) {
              ctx.beginPath()
              ctx.strokeStyle = `rgba(180, 60, 220, ${0.1 * (1 - dist / 100)})`
              ctx.moveTo(Math.floor(p.x), Math.floor(p.y))
              ctx.lineTo(Math.floor(q.x), Math.floor(q.y))
              ctx.stroke()
            }
          }
        }
      }

      // Draw particles
      particles.forEach(p => {
        ctx.beginPath()
        // Integer coordinates render faster
        const ix = Math.floor(p.x)
        const iy = Math.floor(p.y)
        
        ctx.arc(ix, iy, p.r, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.globalAlpha = p.alpha
        ctx.fill()
        ctx.globalAlpha = 1

        // Simple Glow instead of expensive creating gradients every frame
        ctx.beginPath()
        ctx.arc(ix, iy, p.r * 2.5, 0, Math.PI * 2)
        ctx.fillStyle = p.color + '20'
        ctx.fill()

        p.x += p.dx
        p.y += p.dy
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1
      })

      animId = requestAnimationFrame(draw)
    }

    draw()
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      style={{ opacity: 0.9 }} // Increased opacity slightly as we removed alpha blending
    />
  )
}
