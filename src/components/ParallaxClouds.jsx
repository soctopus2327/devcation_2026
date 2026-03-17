import React, { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Code, Trophy, Calendar, Users, Zap, Database, GitBranch, Cpu, Terminal, Star } from 'lucide-react'

// ─── Cloud SVG Component ──────────────────────────────────────────────────────
const CloudSVG = ({ className = '', style = {} }) => (
  <svg
    viewBox="0 0 200 120"
    className={className}
    style={style}
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <filter id="cloudGlow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
        <feMerge> 
          <feMergeNode in="coloredBlur"/>
          <feMergeNode in="SourceGraphic"/> 
        </feMerge>
      </filter>
    </defs>
    <path
      d="M40,80 C20,80 10,60 25,45 C25,30 40,20 55,25 C65,15 85,15 95,25 C110,20 125,30 125,45 C140,60 130,80 110,80 Z"
      fill="rgba(255,255,255,0.08)"
      stroke="rgba(255,255,255,0.15)"
      strokeWidth="1"
      filter="url(#cloudGlow)"
    />
    <path
      d="M160,70 C145,70 140,55 150,45 C150,35 160,30 170,32 C175,25 185,25 190,32 C195,30 200,35 200,45 C205,55 200,70 185,70 Z"
      fill="rgba(255,255,255,0.06)"
      stroke="rgba(255,255,255,0.12)"
      strokeWidth="0.8"
      filter="url(#cloudGlow)"
    />
  </svg>
)

// ─── Deer Antler Circuit Pattern ─────────────────────────────────────────────
const CircuitPattern = ({ className = '' }) => (
  <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="circuit" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
        <path d="M0,10 L20,10 M10,0 L10,20 M5,5 L15,15 M15,5 L5,15" 
              stroke="rgba(251,188,5,0.15)" strokeWidth="0.5" fill="none"/>
        <circle cx="10" cy="10" r="1" fill="rgba(251,188,5,0.3)"/>
      </pattern>
    </defs>
    <rect width="100" height="100" fill="url(#circuit)"/>
  </svg>
)

// ─── Geometric Tech Shapes ───────────────────────────────────────────────────
const TechShape = ({ type, className = '' }) => {
  const shapes = {
    hexagon: "M50,5 L85,25 L85,65 L50,85 L15,65 L15,25 Z",
    diamond: "M50,10 L80,50 L50,90 L20,50 Z",
    triangle: "M50,10 L80,70 L20,70 Z",
    octagon: "M30,10 L70,10 L90,30 L90,70 L70,90 L30,90 L10,70 L10,30 Z"
  }
  
  return (
    <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
      <path 
        d={shapes[type]} 
        fill="none" 
        stroke="rgba(66,133,244,0.3)" 
        strokeWidth="1.5"
        style={{
          filter: 'drop-shadow(0 0 8px rgba(66,133,244,0.4))'
        }}
      />
    </svg>
  )
}

// ─── Cloud Content Data ──────────────────────────────────────────────────────
const CLOUD_LAYERS = [
  // Background layer - slowest
  {
    id: 'bg-1',
    layer: 'background',
    speed: 0.1,
    content: null,
    position: { x: '10%', y: '20%' },
    size: 'large',
    opacity: 0.4,
  },
  {
    id: 'bg-2',
    layer: 'background',
    speed: 0.15,
    content: null,
    position: { x: '70%', y: '60%' },
    size: 'medium',
    opacity: 0.3,
  },
  
  // Content layer - medium speed
  {
    id: 'tracks-cloud',
    layer: 'content',
    speed: 0.3,
    content: {
      type: 'section-preview',
      title: 'Hack Tracks',
      icon: Code,
      items: ['Sustainable Dev', 'Mental Health', 'Women Empowerment', 'Open Innovation'],
      color: '#4285F4'
    },
    position: { x: '15%', y: '25%' },
    size: 'large',
    triggerSection: 'tracks',
  },
  
  {
    id: 'prizes-cloud',
    layer: 'content',
    speed: 0.25,
    content: {
      type: 'section-preview',
      title: 'Prizes',
      icon: Trophy,
      items: ['₹40,000 Winner', '₹25,000 Runner Up', '₹15,000 2nd Runner', 'Track Prizes'],
      color: '#FBBC05'
    },
    position: { x: '75%', y: '35%' },
    size: 'large',
    triggerSection: 'prizes',
  },
  
  {
    id: 'timeline-cloud',
    layer: 'content',
    speed: 0.35,
    content: {
      type: 'section-preview',
      title: 'Timeline',
      icon: Calendar,
      items: ['Applications Open', 'Team Selection', 'Pre-Hack Workshop', 'Demo Day'],
      color: '#34A853'
    },
    position: { x: '20%', y: '70%' },
    size: 'medium',
    triggerSection: 'timeline',
  },
  
  {
    id: 'sponsors-cloud',
    layer: 'content',
    speed: 0.28,
    content: {
      type: 'section-preview',
      title: 'Sponsors',
      icon: Star,
      items: ['Google', 'GitHub', 'Devfolio', 'Replit'],
      color: '#EA4335'
    },
    position: { x: '80%', y: '75%' },
    size: 'medium',
    triggerSection: 'sponsors',
  },
  
  // Foreground layer - fastest
  {
    id: 'code-snippet-1',
    layer: 'foreground',
    speed: 0.5,
    content: {
      type: 'code-snippet',
      code: ['const hack = () => {', '  return "amazing";', '}'],
      language: 'javascript'
    },
    position: { x: '25%', y: '15%' },
    size: 'small',
  },
  
  {
    id: 'terminal-1',
    layer: 'foreground',
    speed: 0.45,
    content: {
      type: 'terminal',
      commands: ['$ npm run dev', '> Starting...', '✓ Ready!']
    },
    position: { x: '65%', y: '20%' },
    size: 'small',
  },
  
  {
    id: 'stats-cloud',
    layer: 'foreground',
    speed: 0.4,
    content: {
      type: 'stats',
      stats: [
        { label: 'Participants', value: '500+', icon: Users },
        { label: 'Hours', value: '36', icon: Zap },
      ]
    },
    position: { x: '85%', y: '45%' },
    size: 'small',
  },
]

// ─── Floating Particles ──────────────────────────────────────────────────────
const FloatingParticles = () => {
  const [particles, setParticles] = useState([])
  
  useEffect(() => {
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      speed: Math.random() * 0.5 + 0.1,
      color: ['#4285F4', '#FBBC05', '#34A853', '#EA4335'][Math.floor(Math.random() * 4)],
    }))
    setParticles(newParticles)
  }, [])
  
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {particles.map(particle => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            backgroundColor: particle.color,
            opacity: 0.6,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.6, 0.3, 0.6],
          }}
          transition={{
            duration: 3 + particle.speed * 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}

// ─── Cloud Content Renderer ──────────────────────────────────────────────────
const CloudContent = ({ content, isVisible }) => {
  if (!content) return null
  
  const { type } = content
  
  if (type === 'section-preview') {
    const { title, icon: Icon, items, color } = content
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: isVisible ? 1 : 0.7, scale: isVisible ? 1 : 0.9 }}
        className="p-4 rounded-lg card-glass border border-white/10"
        style={{ borderColor: isVisible ? `${color}40` : 'rgba(255,255,255,0.1)' }}
      >
        <div className="flex items-center gap-2 mb-3">
          <Icon size={16} style={{ color }} />
          <span className="text-white font-semibold text-sm">{title}</span>
        </div>
        <div className="space-y-1">
          {items.map((item, i) => (
            <div key={i} className="text-xs text-white/60 flex items-center gap-1">
              <div className="w-1 h-1 rounded-full" style={{ backgroundColor: color }} />
              {item}
            </div>
          ))}
        </div>
      </motion.div>
    )
  }
  
  if (type === 'code-snippet') {
    const { code, language } = content
    return (
      <div className="p-3 rounded-lg card-glass border border-gdg-blue/20 font-mono text-xs">
        <div className="text-gdg-blue/60 mb-1">{language}</div>
        {code.map((line, i) => (
          <div key={i} className="text-gdg-blue/80">{line}</div>
        ))}
      </div>
    )
  }
  
  if (type === 'terminal') {
    const { commands } = content
    return (
      <div className="p-3 rounded-lg card-glass border border-gdg-green/20 font-mono text-xs">
        <div className="text-gdg-green/60 mb-1">terminal</div>
        {commands.map((cmd, i) => (
          <div key={i} className="text-gdg-green/80">{cmd}</div>
        ))}
      </div>
    )
  }
  
  if (type === 'stats') {
    const { stats } = content
    return (
      <div className="p-3 rounded-lg card-glass border border-white/10">
        {stats.map((stat, i) => (
          <div key={i} className="flex items-center gap-2 mb-1 last:mb-0">
            <stat.icon size={12} className="text-gdg-yellow" />
            <span className="text-white font-bold text-sm">{stat.value}</span>
            <span className="text-white/50 text-xs">{stat.label}</span>
          </div>
        ))}
      </div>
    )
  }
  
  if (type === 'tech-icons') {
    const { icons } = content
    return (
      <div className="flex gap-2 p-2 rounded-lg card-glass border border-white/10">
        {icons.map((item, i) => (
          <div key={i} className="flex flex-col items-center gap-1">
            <item.icon size={16} style={{ color: item.color }} />
            <span className="text-xs text-white/60">{item.label}</span>
          </div>
        ))}
      </div>
    )
  }
  
  if (type === 'quote') {
    const { text, author } = content
    return (
      <div className="p-4 rounded-lg card-glass border border-gdg-yellow/20 text-center">
        <div className="text-gdg-yellow text-sm italic mb-2">{text}</div>
        <div className="text-white/40 text-xs">— {author}</div>
      </div>
    )
  }
  
  return null
}

// ─── Main Parallax Component ─────────────────────────────────────────────────
export default function ParallaxClouds() {
  const containerRef = useRef(null)
  const [visibleSections, setVisibleSections] = useState(new Set())
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 })
  const { scrollYProgress } = useScroll()
  
  // Handle window resize
  useEffect(() => {
    const updateSize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight })
    }
    updateSize()
    window.addEventListener('resize', updateSize)
    return () => window.removeEventListener('resize', updateSize)
  }, [])
  
  // Track which sections are in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setVisibleSections(prev => new Set([...prev, entry.target.id]))
          } else {
            setVisibleSections(prev => {
              const newSet = new Set(prev)
              newSet.delete(entry.target.id)
              return newSet
            })
          }
        })
      },
      { threshold: 0.3 }
    )
    
    // Observe all sections
    const sections = ['tracks', 'prizes', 'timeline', 'sponsors']
    sections.forEach(id => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })
    
    return () => observer.disconnect()
  }, [])
  
  return (
    <div ref={containerRef} className="fixed inset-0 pointer-events-none z-0">
      {/* Background Circuit Pattern */}
      <div className="absolute inset-0 opacity-20">
        <CircuitPattern className="w-full h-full" />
      </div>
      
      {/* Floating Particles */}
      <FloatingParticles />
      
      {/* Geometric Tech Shapes */}
      <div className="absolute inset-0">
        <TechShape type="hexagon" className="absolute top-20 left-10 w-16 h-16 opacity-30" />
        <TechShape type="diamond" className="absolute top-40 right-20 w-12 h-12 opacity-25" />
        <TechShape type="triangle" className="absolute bottom-32 left-1/4 w-20 h-20 opacity-20" />
        <TechShape type="octagon" className="absolute bottom-20 right-1/3 w-14 h-14 opacity-35" />
      </div>
      
      {/* Cloud Layers */}
      {CLOUD_LAYERS.map((cloud) => {
        const yTransform = useTransform(
          scrollYProgress,
          [0, 1],
          [0, -(windowSize.height || 800) * cloud.speed]
        )
        
        const isContentVisible = cloud.triggerSection 
          ? visibleSections.has(cloud.triggerSection)
          : true
        
        const sizeClasses = {
          small: 'w-32 h-20',
          medium: 'w-48 h-32',
          large: 'w-64 h-40'
        }
        
        return (
          <motion.div
            key={cloud.id}
            className="absolute"
            style={{
              left: cloud.position.x,
              top: cloud.position.y,
              y: yTransform,
              opacity: cloud.opacity || 1,
            }}
          >
            {/* Cloud Background */}
            <div className="relative">
              <CloudSVG 
                className={`${sizeClasses[cloud.size]} opacity-80 transition-all duration-700`}
                style={{
                  filter: isContentVisible 
                    ? 'drop-shadow(0 0 20px rgba(251,188,5,0.3)) drop-shadow(0 0 40px rgba(66,133,244,0.2))' 
                    : 'drop-shadow(0 0 8px rgba(255,255,255,0.1))',
                  transform: isContentVisible ? 'scale(1.05)' : 'scale(1)',
                }}
              />
              
              {/* Cloud Content */}
              {cloud.content && (
                <motion.div 
                  className="absolute inset-0 flex items-center justify-center p-4"
                  animate={{
                    opacity: isContentVisible ? 1 : 0.6,
                    scale: isContentVisible ? 1 : 0.95,
                  }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                >
                  <CloudContent 
                    content={cloud.content} 
                    isVisible={isContentVisible}
                  />
                </motion.div>
              )}
            </div>
          </motion.div>
        )
      })}
      
      {/* Cinematic depth layers */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-dark-700/20"
        style={{
          y: useTransform(scrollYProgress, [0, 1], [0, -200])
        }}
      />
      
      {/* Atmospheric fog effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-radial from-transparent via-dark-700/10 to-dark-700/30"
        style={{
          y: useTransform(scrollYProgress, [0, 1], [0, -100])
        }}
      />
    </div>
  )
}