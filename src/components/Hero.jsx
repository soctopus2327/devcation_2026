import React, { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { gsap } from 'gsap'
import { Calendar, MapPin, Users, Trophy, Terminal, Code, Cpu, Database, Zap, GitBranch } from 'lucide-react'
import { EVENT } from '../data/content'

// ─── Mini deer SVG (simplified for small mascots) ─────────────────────────────
const MiniDeer = ({ className = '', style = {}, onHover = false }) => (
  <svg
    viewBox="0 0 60 80"
    className={`w-8 h-10 ${className}`}
    style={style}
    xmlns="http://www.w3.org/2000/svg"
  >
    <style>{`
      .antler { transition: all 0.3s ease; }
      .antler-glow { 
        filter: ${onHover ? 'drop-shadow(0 0 8px #FBBC05) drop-shadow(0 0 16px #4285F4)' : 'none'};
        stroke: ${onHover ? '#FBBC05' : 'rgba(0,0,0,0.1)'};
        stroke-width: ${onHover ? '0.8' : '0.3'};
      }
    `}</style>
    
    {/* Body */}
    <polygon points="30,35 18,50 42,50" fill="#e67e22" />
    <polygon points="30,35 42,50 48,40" fill="#d35400" />
    <polygon points="18,50 30,60 42,50" fill="#c0392b" />
    
    {/* Head */}
    <polygon points="30,35 22,30 26,20" fill="#f39c12" />
    <polygon points="30,35 34,20 38,30" fill="#e67e22" />
    <polygon points="26,20 30,35 34,20" fill="#FBBC05" />
    
    {/* Antlers with hover glow */}
    <g className="antler-glow">
      <polygon points="22,15 18,8 26,20" fill="#922b21" className="antler" />
      <polygon points="18,8 14,12 26,20" fill="#c0392b" className="antler" />
      <polygon points="38,15 42,8 34,20" fill="#922b21" className="antler" />
      <polygon points="42,8 46,12 34,20" fill="#c0392b" className="antler" />
    </g>
    
    {/* Legs */}
    <polygon points="22,50 20,70 26,50" fill="#922b21" />
    <polygon points="34,50 32,70 38,50" fill="#922b21" />
    
    {/* Eye */}
    <circle cx="28" cy="28" r="1.5" fill="#1a0530" />
  </svg>
)

// ─── Floating elements data ───────────────────────────────────────────────────
const FLOATING_ELEMENTS = [
  {
    id: 'terminal1',
    type: 'terminal',
    content: ['$ npm run dev', '> Starting dev server...', '✓ Ready on localhost:3000'],
    icon: Terminal,
    position: { x: '15%', y: '25%' },
    delay: 0.5,
  },
  {
    id: 'code1',
    type: 'code',
    content: ['const hack = () => {', '  return "amazing";', '}'],
    icon: Code,
    position: { x: '75%', y: '30%' },
    delay: 0.8,
  },
  {
    id: 'terminal2',
    type: 'terminal',
    content: ['$ git commit -m "🦌"', '[main abc123] 🦌', '1 file changed, ∞ dreams'],
    icon: GitBranch,
    position: { x: '20%', y: '70%' },
    delay: 1.1,
  },
  {
    id: 'code2',
    type: 'code',
    content: ['// TODO: Win hackathon', 'while(motivated) {', '  code();', '}'],
    icon: Cpu,
    position: { x: '70%', y: '65%' },
    delay: 1.4,
  },
  {
    id: 'db',
    type: 'icon',
    content: 'DB',
    icon: Database,
    position: { x: '85%', y: '50%' },
    delay: 1.7,
  },
  {
    id: 'zap',
    type: 'icon',
    content: '⚡',
    icon: Zap,
    position: { x: '10%', y: '45%' },
    delay: 2.0,
  },
]

// ─── Deer behavior patterns ───────────────────────────────────────────────────
const DEER_BEHAVIORS = [
  {
    id: 'jumper1',
    type: 'title-jumper',
    startDelay: 2000,
    interval: 8000,
    path: 'arc-over-title',
  },
  {
    id: 'runner1',
    type: 'element-runner',
    startDelay: 3500,
    interval: 12000,
    targetElement: 'terminal1',
  },
  {
    id: 'jumper2',
    type: 'title-jumper',
    startDelay: 6000,
    interval: 10000,
    path: 'arc-over-title',
  },
  {
    id: 'runner2',
    type: 'element-runner',
    startDelay: 8000,
    interval: 15000,
    targetElement: 'code1',
  },
]

const GDG_DOTS = [
  { color: '#4285F4', delay: 0 },
  { color: '#EA4335', delay: 0.1 },
  { color: '#FBBC05', delay: 0.2 },
  { color: '#34A853', delay: 0.3 },
]

const STATS = [
  { label: 'Participants', value: EVENT.participants, color: '#4285F4' },
  { label: 'Prize Pool', value: EVENT.prizePool, color: '#FBBC05' },
  { label: 'Mentors', value: EVENT.mentors, color: '#34A853' },
  { label: 'Hours of Hacking', value: '36', color: '#EA4335' },
]

export default function Hero() {
  const glowRef = useRef(null)
  const sectionRef = useRef(null)
  const [activeDeer, setActiveDeer] = useState([])
  const [particles, setParticles] = useState([])
  const [hoveredElement, setHoveredElement] = useState(null)

  // ── Background glow animation ─────────────────────────────────────────────────
  useEffect(() => {
    if (glowRef.current) {
      gsap.to(glowRef.current, {
        scale: 1.2,
        opacity: 0.7,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
    }
  }, [])

  // ── Deer animation system ─────────────────────────────────────────────────────
  useEffect(() => {
    const timers = []

    DEER_BEHAVIORS.forEach((behavior) => {
      const startTimer = setTimeout(() => {
        const runBehavior = () => {
          const deerId = `deer-${Date.now()}-${Math.random()}`
          
          if (behavior.type === 'title-jumper') {
            // Deer jumps over the title
            setActiveDeer(prev => [...prev, {
              id: deerId,
              type: 'title-jumper',
              startX: -60,
              startY: window.innerHeight * 0.5,
              endX: window.innerWidth + 60,
              endY: window.innerHeight * 0.5,
              arcHeight: 120,
              duration: 2500,
            }])
          } else if (behavior.type === 'element-runner') {
            // Deer runs across a floating element
            const element = document.getElementById(behavior.targetElement)
            if (element) {
              const rect = element.getBoundingClientRect()
              setActiveDeer(prev => [...prev, {
                id: deerId,
                type: 'element-runner',
                startX: -60,
                startY: rect.top + rect.height / 2,
                endX: window.innerWidth + 60,
                endY: rect.top + rect.height / 2,
                duration: 3000,
                targetRect: rect,
              }])
            }
          }

          // Remove deer after animation
          setTimeout(() => {
            setActiveDeer(prev => prev.filter(d => d.id !== deerId))
          }, Math.max(behavior.duration || 3000, 3000))
        }

        runBehavior()
        const intervalTimer = setInterval(runBehavior, behavior.interval)
        timers.push(intervalTimer)
      }, behavior.startDelay)
      
      timers.push(startTimer)
    })

    return () => timers.forEach(clearTimeout)
  }, [])

  // ── Particle system for deer landings ────────────────────────────────────────
  const spawnLandingParticles = (x, y) => {
    const newParticles = Array.from({ length: 8 }, (_, i) => ({
      id: `particle-${Date.now()}-${i}`,
      x: x + (Math.random() - 0.5) * 40,
      y: y + (Math.random() - 0.5) * 20,
      vx: (Math.random() - 0.5) * 4,
      vy: -Math.random() * 3 - 1,
      life: 1,
      color: ['#FBBC05', '#4285F4', '#34A853', '#EA4335'][Math.floor(Math.random() * 4)],
    }))
    
    setParticles(prev => [...prev, ...newParticles])
    
    setTimeout(() => {
      setParticles(prev => prev.filter(p => !newParticles.find(np => np.id === p.id)))
    }, 1000)
  }

  return (
    <section 
      ref={sectionRef}
      className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-20 pb-16 overflow-hidden"
    >
      {/* Circuit board grid overlay */}
      <div className="absolute inset-0 grid-bg pointer-events-none" />

      {/* Purple radial glow */}
      <div
        ref={glowRef}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(180,60,220,0.18) 0%, rgba(100,20,160,0.10) 50%, transparent 75%)',
          filter: 'blur(50px)',
        }}
      />

      {/* ── Floating Developer Elements ── */}
      {FLOATING_ELEMENTS.map((element) => (
        <motion.div
          key={element.id}
          id={element.id}
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: element.delay, duration: 0.6 }}
          className="absolute pointer-events-auto cursor-pointer"
          style={{
            left: element.position.x,
            top: element.position.y,
            transform: 'translate(-50%, -50%)',
          }}
          onMouseEnter={() => setHoveredElement(element.id)}
          onMouseLeave={() => setHoveredElement(null)}
          whileHover={{ scale: 1.05, y: -4 }}
        >
          <div className="card-glass rounded-lg p-3 border border-white/10 hover:border-gdg-blue/30 transition-all duration-300 min-w-[120px]">
            {element.type === 'terminal' && (
              <div className="font-mono text-xs">
                <div className="flex items-center gap-2 mb-2 text-gdg-green">
                  <element.icon size={12} />
                  <span className="text-white/60">terminal</span>
                </div>
                {element.content.map((line, i) => (
                  <div key={i} className="text-gdg-green/80 leading-tight">
                    {line}
                  </div>
                ))}
              </div>
            )}
            
            {element.type === 'code' && (
              <div className="font-mono text-xs">
                <div className="flex items-center gap-2 mb-2 text-gdg-blue">
                  <element.icon size={12} />
                  <span className="text-white/60">code</span>
                </div>
                {element.content.map((line, i) => (
                  <div key={i} className="text-gdg-blue/80 leading-tight">
                    {line}
                  </div>
                ))}
              </div>
            )}
            
            {element.type === 'icon' && (
              <div className="flex items-center justify-center">
                <element.icon size={20} className="text-gdg-yellow" />
              </div>
            )}
          </div>
        </motion.div>
      ))}

      {/* ── Animated Deer Mascots ── */}
      <AnimatePresence>
        {activeDeer.map((deer) => (
          <motion.div
            key={deer.id}
            className="absolute pointer-events-none z-30"
            initial={{ x: deer.startX, y: deer.startY }}
            animate={{
              x: deer.endX,
              y: deer.type === 'title-jumper' 
                ? [deer.startY, deer.startY - deer.arcHeight, deer.endY]
                : deer.endY,
            }}
            transition={{
              duration: deer.duration / 1000,
              ease: deer.type === 'title-jumper' ? 'easeInOut' : 'linear',
              times: deer.type === 'title-jumper' ? [0, 0.5, 1] : undefined,
            }}
            onAnimationComplete={() => {
              if (deer.type === 'title-jumper') {
                spawnLandingParticles(deer.endX - 100, deer.endY)
              }
            }}
            style={{
              filter: 'drop-shadow(0 0 12px rgba(251,188,5,0.6)) drop-shadow(0 4px 8px rgba(0,0,0,0.3))',
            }}
          >
            <MiniDeer 
              className="animate-bounce"
              onHover={hoveredElement !== null}
            />
          </motion.div>
        ))}
      </AnimatePresence>

      {/* ── Landing Particles ── */}
      <AnimatePresence>
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute pointer-events-none w-1 h-1 rounded-full"
            style={{
              backgroundColor: particle.color,
              left: particle.x,
              top: particle.y,
            }}
            initial={{ opacity: 1, scale: 1 }}
            animate={{
              opacity: 0,
              scale: 0,
              x: particle.vx * 20,
              y: particle.vy * 20,
            }}
            transition={{ duration: 1, ease: 'easeOut' }}
          />
        ))}
      </AnimatePresence>

      {/* GDG badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex items-center gap-2 mb-6 px-4 py-2 rounded-full card-glass border border-white/10 z-20"
      >
        <div className="flex gap-1">
          {GDG_DOTS.map((d, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: d.delay, type: 'spring', stiffness: 300 }}
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: d.color }}
            />
          ))}
        </div>
        <span className="text-xs text-white/70 font-medium tracking-wider uppercase">
          GDG on Campus IGDTUW × IITD
        </span>
      </motion.div>

      {/* Powered by line */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15 }}
        className="flex items-center gap-2 mb-5 text-white/40 text-xs font-medium italic z-20"
      >
        <span>Powered by</span>
        <span className="text-gdg-yellow font-bold not-italic">TigerGraph</span>
      </motion.div>

      {/* Main title */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-center mb-4 z-20 relative"
      >
        <h1 className="font-black tracking-tight leading-none">
          <span className="block text-5xl sm:text-7xl lg:text-8xl text-white">
            DEVCATION
          </span>
          <span className="block text-5xl sm:text-7xl lg:text-8xl text-gdg-yellow mt-1">
            DELHI 2026
          </span>
        </h1>
      </motion.div>

      {/* Tagline */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="text-base sm:text-xl text-white/80 italic mb-8 tracking-wide z-20"
      >
        Where Speed, Skill, and Code Converge.
      </motion.p>

      {/* Prize pool callout */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
        className="flex items-center gap-2 mb-4 px-4 py-2 rounded-lg border border-gdg-yellow/30 bg-gdg-yellow/10 z-20"
      >
        <Trophy size={16} className="text-gdg-yellow" />
        <span className="text-gdg-yellow font-bold text-sm">Prize Pool 3 Lakh+</span>
      </motion.div>

      {/* Event meta */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="flex flex-wrap justify-center gap-4 mb-10 text-sm text-white/60 z-20"
      >
        <div className="flex items-center gap-1.5">
          <Calendar size={14} className="text-gdg-blue" />
          <span>{EVENT.date}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <MapPin size={14} className="text-gdg-red" />
          <span>IIT x IGDTUW, Delhi</span>
        </div>
      </motion.div>

      {/* CTA buttons - Enhanced prominence */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="flex flex-col sm:flex-row gap-4 mb-16 z-20"
      >
        <motion.a
          href={EVENT.registrationLink}
          target="_blank"
          rel="noopener noreferrer"
          className="px-10 py-4 rounded-xl bg-gdg-yellow text-black font-bold text-lg hover:bg-yellow-400 transition-all duration-200 glow-yellow text-center shadow-lg"
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.98 }}
        >
          🚀 Register Now - Deadline 1 April
        </motion.a>
        <motion.a
          href="#tracks"
          className="px-8 py-4 rounded-xl card-glass border border-white/15 text-white font-semibold text-lg hover:border-gdg-yellow/40 transition-all duration-200 text-center"
          whileHover={{ scale: 1.02, y: -1 }}
        >
          Explore Tracks
        </motion.a>
      </motion.div>

      {/* Stats bar */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full max-w-3xl z-20"
      >
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.9 + i * 0.1 }}
            className="card-glass rounded-xl p-4 text-center border border-white/5 hover:border-white/10 transition-all duration-300"
            whileHover={{ y: -2 }}
          >
            <div className="text-2xl font-black" style={{ color: stat.color }}>{stat.value}</div>
            <div className="text-xs text-white/40 mt-1 font-medium">{stat.label}</div>
          </motion.div>
        ))}
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
      >
        <span className="text-xs text-white/30 tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-0.5 h-8 rounded-full"
          style={{ background: 'linear-gradient(to bottom, #FBBC05, transparent)' }}
        />
      </motion.div>
    </section>
  )
}