import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, MapPin, Trophy, Code, Database, Cpu, GitBranch } from 'lucide-react'
import { EVENT } from '../data/content'

// ─── Mini Deer Component (simplified for floating elements) ──────────────────
const FloatingDeer = ({ className = '', style = {}, variant = 'default' }) => {
  const colors = {
    default: { body: '#e67e22', accent: '#FBBC05' },
    blue: { body: '#4285F4', accent: '#ffffff' },
    green: { body: '#34A853', accent: '#ffffff' },
    red: { body: '#EA4335', accent: '#ffffff' },
  }
  
  const color = colors[variant]
  
  return (
    <svg
      viewBox="0 0 40 50"
      className={`w-8 h-10 ${className}`}
      style={style}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Body */}
      <ellipse cx="20" cy="30" rx="12" ry="8" fill={color.body} />
      {/* Head */}
      <circle cx="20" cy="18" r="8" fill={color.body} />
      {/* Antlers */}
      <path d="M15,10 L12,5 M15,10 L18,5" stroke={color.accent} strokeWidth="2" fill="none" />
      <path d="M25,10 L28,5 M25,10 L22,5" stroke={color.accent} strokeWidth="2" fill="none" />
      {/* Eyes */}
      <circle cx="17" cy="16" r="1.5" fill="#1a0530" />
      <circle cx="23" cy="16" r="1.5" fill="#1a0530" />
      {/* Legs */}
      <rect x="16" y="36" width="2" height="8" fill={color.body} />
      <rect x="22" y="36" width="2" height="8" fill={color.body} />
    </svg>
  )
}

// ─── Tech Icon Components ────────────────────────────────────────────────────
const FloatingTechIcon = ({ icon: Icon, color, label, className = '' }) => (
  <div className={`flex flex-col items-center gap-1 p-2 rounded-lg card-glass border border-white/10 ${className}`}>
    <Icon size={20} style={{ color }} />
    <span className="text-xs text-white/60 font-mono">{label}</span>
  </div>
)

// ─── Code Snippet Component ──────────────────────────────────────────────────
const FloatingCodeSnippet = ({ code, className = '' }) => (
  <div className={`p-3 rounded-lg card-glass border border-gdg-blue/20 font-mono text-xs max-w-[140px] ${className}`}>
    <div className="text-gdg-blue/60 mb-1">js</div>
    {code.map((line, i) => (
      <div key={i} className="text-gdg-blue/80 leading-tight">{line}</div>
    ))}
  </div>
)

// ─── Terminal Component ──────────────────────────────────────────────────────
const FloatingTerminal = ({ commands, className = '' }) => (
  <div className={`p-3 rounded-lg card-glass border border-gdg-green/20 font-mono text-xs max-w-[160px] ${className}`}>
    <div className="flex items-center gap-1 mb-2">
      <div className="w-2 h-2 rounded-full bg-gdg-red"></div>
      <div className="w-2 h-2 rounded-full bg-gdg-yellow"></div>
      <div className="w-2 h-2 rounded-full bg-gdg-green"></div>
    </div>
    {commands.map((cmd, i) => (
      <div key={i} className="text-gdg-green/80 leading-tight">{cmd}</div>
    ))}
  </div>
)

// ─── Floating Elements Data (reduced for cleaner UI) ─────────────────────────
const FLOATING_ELEMENTS = [
  // Deer mascots - positioned like the reference
  { id: 'deer1', type: 'deer', variant: 'default', position: { x: '8%', y: '35%' }, delay: 0.5 },
  { id: 'deer2', type: 'deer', variant: 'blue', position: { x: '88%', y: '25%' }, delay: 1.2 },
  { id: 'deer3', type: 'deer', variant: 'green', position: { x: '12%', y: '75%' }, delay: 1.8 },
  { id: 'deer4', type: 'deer', variant: 'red', position: { x: '85%', y: '70%' }, delay: 2.4 },
  
  // Minimal tech elements
  { id: 'code', type: 'tech', icon: Code, color: '#4285F4', label: 'Code', position: { x: '18%', y: '55%' }, delay: 0.8 },
  { id: 'db', type: 'tech', icon: Database, color: '#34A853', label: 'DB', position: { x: '82%', y: '50%' }, delay: 1.5 },
  
  // Single code snippet
  { 
    id: 'snippet1', 
    type: 'code', 
    code: ['const hack = () => {', '  return "epic";', '}'], 
    position: { x: '25%', y: '20%' }, 
    delay: 1.1 
  },
  
  // Single terminal
  { 
    id: 'terminal1', 
    type: 'terminal', 
    commands: ['$ npm run dev', '> Starting...', '✓ Ready on :3000'], 
    position: { x: '75%', y: '80%' }, 
    delay: 1.4 
  },
]

export default function GridHero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const containerRef = useRef(null)

  // Track mouse for subtle parallax effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect()
        setMousePosition({
          x: (e.clientX - rect.left - rect.width / 2) / rect.width,
          y: (e.clientY - rect.top - rect.height / 2) / rect.height,
        })
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-20 pb-16 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #1a0530 0%, #2d0a4e 50%, #220840 100%)',
      }}
    >
      {/* Starfield Grid Pattern - enhanced visibility */}
      <div 
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at 20% 20%, rgba(255,255,255,0.15) 2px, transparent 2px),
            radial-gradient(circle at 80% 30%, rgba(255,255,255,0.1) 1.5px, transparent 1.5px),
            radial-gradient(circle at 40% 70%, rgba(255,255,255,0.12) 2px, transparent 2px),
            radial-gradient(circle at 90% 80%, rgba(255,255,255,0.08) 1px, transparent 1px),
            radial-gradient(circle at 10% 60%, rgba(255,255,255,0.1) 1.5px, transparent 1.5px),
            radial-gradient(circle at 60% 10%, rgba(255,255,255,0.13) 2px, transparent 2px),
            radial-gradient(circle at 30% 90%, rgba(255,255,255,0.09) 1px, transparent 1px),
            radial-gradient(circle at 70% 50%, rgba(255,255,255,0.11) 1.5px, transparent 1.5px),
            linear-gradient(rgba(255, 255, 255, 0.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.15) 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px, 100px 100px, 100px 100px, 100px 100px, 100px 100px, 100px 100px, 100px 100px, 100px 100px, 50px 50px, 50px 50px',
        }}
      />

      {/* Floating Elements */}
      <AnimatePresence>
        {FLOATING_ELEMENTS.map((element) => {
          const parallaxX = mousePosition.x * 10
          const parallaxY = mousePosition.y * 10
          
          return (
            <motion.div
              key={element.id}
              className="absolute pointer-events-none"
              style={{
                left: element.position.x,
                top: element.position.y,
                transform: 'translate(-50%, -50%)',
              }}
              initial={{ opacity: 0, scale: 0.5, y: 20 }}
              animate={{ 
                opacity: 1, 
                scale: 1, 
                y: 0,
                x: parallaxX * (element.type === 'deer' ? 0.5 : 0.3),
                y: parallaxY * (element.type === 'deer' ? 0.5 : 0.3),
              }}
              transition={{ 
                delay: element.delay, 
                duration: 0.8,
                type: 'spring',
                stiffness: 100,
              }}
              whileHover={{ 
                scale: 1.1, 
                y: -5,
                transition: { duration: 0.2 }
              }}
            >
              {element.type === 'deer' && (
                <motion.div
                  animate={{ 
                    y: [0, -8, 0],
                    rotate: [0, 2, 0, -2, 0],
                  }}
                  transition={{ 
                    duration: 3 + Math.random() * 2, 
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  <FloatingDeer variant={element.variant} />
                </motion.div>
              )}
              
              {element.type === 'tech' && (
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ 
                    duration: 2.5 + Math.random() * 1, 
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  <FloatingTechIcon 
                    icon={element.icon} 
                    color={element.color} 
                    label={element.label} 
                  />
                </motion.div>
              )}
              
              {element.type === 'code' && (
                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{ 
                    duration: 3.5 + Math.random() * 1, 
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  <FloatingCodeSnippet code={element.code} />
                </motion.div>
              )}
              
              {element.type === 'terminal' && (
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ 
                    duration: 4 + Math.random() * 1, 
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  <FloatingTerminal commands={element.commands} />
                </motion.div>
              )}
            </motion.div>
          )
        })}
      </AnimatePresence>

      {/* Main Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        {/* GDG Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-2 mb-8"
        >
          <div className="flex gap-1">
            {[{ color: '#4285F4', delay: 0 }, { color: '#EA4335', delay: 0.1 }, { color: '#FBBC05', delay: 0.2 }, { color: '#34A853', delay: 0.3 }].map((d, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: d.delay, type: 'spring', stiffness: 300 }}
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: d.color }}
              />
            ))}
          </div>
          <span className="text-sm text-white/70 font-medium tracking-wider uppercase ml-3">
            GDG ON CAMPUS IGDTUW
          </span>
        </motion.div>

        {/* Main Title */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8"
        >
          <h1 className="font-black tracking-tight leading-none">
            <span className="block text-6xl sm:text-8xl lg:text-9xl text-white mb-2">
              DEVCATION
            </span>
            <span className="block text-6xl sm:text-8xl lg:text-9xl text-gdg-yellow">
              DELHI 2026
            </span>
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-xl sm:text-2xl text-white/80 font-medium mb-12 tracking-wide"
        >
          INDIA'S MOST INNOVATIVE STUDENT HACKATHON
        </motion.p>

        {/* Event Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-wrap justify-center gap-8 mb-12 text-white/70"
        >
          <div className="flex items-center gap-2">
            <Calendar size={16} className="text-gdg-blue" />
            <span className="font-medium">April 12, 2026</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin size={16} className="text-gdg-red" />
            <span className="font-medium">IIT x IGDTUW, Delhi</span>
          </div>
          <div className="flex items-center gap-2">
            <Trophy size={16} className="text-gdg-yellow" />
            <span className="font-medium">₹1,50,000+ Prize Pool</span>
          </div>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <motion.a
            href={EVENT.registrationLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-12 py-4 rounded-xl bg-gdg-blue text-white font-bold text-lg shadow-lg border-2 border-gdg-blue hover:bg-transparent hover:text-gdg-blue transition-all duration-300"
            whileHover={{ 
              scale: 1.05, 
              y: -2,
            }}
            whileTap={{ scale: 0.98 }}
          >
            REGISTRATIONS STARTED!
          </motion.a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-white/30 tracking-widest uppercase font-mono">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-0.5 h-8 rounded-full bg-gradient-to-b from-gdg-blue to-transparent"
        />
      </motion.div>
    </section>
  )
}