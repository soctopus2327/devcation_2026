import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// ── Section-aware messages ─────────────────────────────────────────────────
const SECTION_MESSAGES = {
  hero:         "Welcome to Devcation Delhi 2026 — let's build something amazing! 🦌",
  tracks:       'Explore tracks to find your perfect challenge! 🚀',
  prizes:       'Amazing prizes await the winners — keep your eyes on the goal! 🏆',
  timeline:     'Check out the timeline to plan your hackathon journey! 📅',
  sponsors:     'Huge thanks to our sponsors for making this possible! 💛',
  testimonials: 'Hear from past participants — their stories might inspire you!',
  register:     "Don't forget to register before the deadline! 🔥",
  default:      'Scroll around and I\'ll guide you through Devcation! 🦌',
}

// ── Deer SVG mascot ────────────────────────────────────────────────────────
function DeerMascot({ blinking }) {
  return (
    <svg width="80" height="100" viewBox="0 0 80 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Antlers */}
      <g stroke="#FBBC05" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M26 30 L20 12 L14 20" />
        <path d="M20 12 L24 6" />
        <path d="M20 12 L16 8" />
        <path d="M54 30 L60 12 L66 20"/>
        <path d="M60 12 L56 6"/>
        <path d="M60 12 L64 8"/>
      </g>

      {/* Ears */}
      <ellipse cx="22" cy="35" rx="6" ry="10" fill="#8B5E3C" transform="rotate(-15 22 35)"/>
      <ellipse cx="22" cy="35" rx="3.5" ry="6" fill="#C4956A" transform="rotate(-15 22 35)"/>
      <ellipse cx="58" cy="35" rx="6" ry="10" fill="#8B5E3C" transform="rotate(15 58 35)"/>
      <ellipse cx="58" cy="35" rx="3.5" ry="6" fill="#C4956A" transform="rotate(15 58 35)"/>

      {/* Head */}
      <ellipse cx="40" cy="50" rx="20" ry="24" fill="#8B5E3C"/>
      <ellipse cx="40" cy="53" rx="15" ry="17" fill="#C4956A"/>

      {/* Eyes */}
      {blinking ? (
        <>
          <line x1="31" y1="46" x2="37" y2="46" stroke="#1a1a2e" strokeWidth="2" strokeLinecap="round"/>
          <line x1="43" y1="46" x2="49" y2="46" stroke="#1a1a2e" strokeWidth="2" strokeLinecap="round"/>
        </>
      ) : (
        <>
          <circle cx="33" cy="45" r="4" fill="#1a1a2e"/>
          <circle cx="47" cy="45" r="4" fill="#1a1a2e"/>
          <circle cx="34.5" cy="43.5" r="1.5" fill="white"/>
          <circle cx="48.5" cy="43.5" r="1.5" fill="white"/>
        </>
      )}

      {/* Nose */}
      <ellipse cx="40" cy="56" rx="4" ry="3" fill="#1a1a2e"/>
      {/* Nose shine */}
      <ellipse cx="41" cy="55" rx="1.2" ry="0.8" fill="rgba(255,255,255,0.3)"/>

      {/* Mouth / smile */}
      <path d="M36 60 Q40 64 44 60" stroke="#1a1a2e" strokeWidth="1.5" strokeLinecap="round" fill="none"/>

      {/* Spots */}
      <circle cx="28" cy="52" r="2" fill="#A67B5B" opacity="0.5"/>
      <circle cx="52" cy="52" r="2" fill="#A67B5B" opacity="0.5"/>

      {/* Body hint */}
      <ellipse cx="40" cy="82" rx="18" ry="14" fill="#8B5E3C"/>
      <ellipse cx="40" cy="84" rx="13" ry="10" fill="#C4956A"/>

      {/* GDG scarf */}
      <path d="M25 68 Q30 75 40 73 Q50 75 55 68" stroke="#4285F4" strokeWidth="3" strokeLinecap="round" fill="none"/>
      <path d="M25 68 Q28 78 32 80" stroke="#EA4335" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
      <path d="M55 68 Q52 78 48 80" stroke="#34A853" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
    </svg>
  )
}

// ── Main component ─────────────────────────────────────────────────────────
export default function DeerGuide() {
  const [activeSection, setActiveSection] = useState('hero')
  const [showBubble, setShowBubble] = useState(true)
  const [dismissed, setDismissed] = useState(false)
  const [blinking, setBlinking] = useState(false)
  const prevSection = useRef('hero')

  // ── Blink animation loop ──────────────────────────────────────────────
  useEffect(() => {
    const blink = () => {
      setBlinking(true)
      setTimeout(() => setBlinking(false), 180)
    }
    const id = setInterval(blink, 3500 + Math.random() * 2000)
    return () => clearInterval(id)
  }, [])

  // ── Section detection via IntersectionObserver ────────────────────────
  useEffect(() => {
    const sectionIds = ['tracks', 'prizes', 'timeline', 'sponsors', 'testimonials', 'register']
    const observers = []

    const handleIntersect = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id
          if (id && id !== prevSection.current) {
            prevSection.current = id
            setActiveSection(id)
            // Re-show bubble on section change (unless user dismissed)
            if (!dismissed) setShowBubble(true)
          }
        }
      })
    }

    // Small delay to ensure DOM is ready
    const timer = setTimeout(() => {
      sectionIds.forEach((id) => {
        const el = document.getElementById(id)
        if (el) {
          const obs = new IntersectionObserver(handleIntersect, {
            rootMargin: '-30% 0px -30% 0px',
            threshold: 0.1,
          })
          obs.observe(el)
          observers.push(obs)
        }
      })
    }, 1000)

    // Detect hero by scroll being near top
    const onScroll = () => {
      if (window.scrollY < 400 && prevSection.current !== 'hero') {
        prevSection.current = 'hero'
        setActiveSection('hero')
        if (!dismissed) setShowBubble(true)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      clearTimeout(timer)
      observers.forEach((o) => o.disconnect())
      window.removeEventListener('scroll', onScroll)
    }
  }, [dismissed])

  // ── Auto-hide bubble after a while ────────────────────────────────────
  useEffect(() => {
    if (!showBubble) return
    const t = setTimeout(() => setShowBubble(false), 6000)
    return () => clearTimeout(t)
  }, [showBubble, activeSection])

  const message = SECTION_MESSAGES[activeSection] || SECTION_MESSAGES.default

  // ── Hide on very small screens ────────────────────────────────────────
  // (rendered but hidden via CSS so React hooks always run)

  return (
    <div className="fixed bottom-4 left-4 z-[9990] hidden sm:flex flex-col items-start gap-2 pointer-events-auto select-none">
      {/* Speech bubble */}
      <AnimatePresence>
        {showBubble && !dismissed && (
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.92 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="relative ml-2 max-w-[260px] px-4 py-3 rounded-2xl rounded-bl-md border shadow-xl"
            style={{
              background: 'linear-gradient(135deg, rgba(45,10,78,0.92) 0%, rgba(30,8,55,0.95) 100%)',
              borderColor: 'rgba(251, 188, 5, 0.25)',
              boxShadow: '0 0 20px rgba(251,188,5,0.08), 0 8px 30px rgba(0,0,0,0.4)',
            }}
          >
            <p className="text-gray-200 text-sm leading-relaxed">{message}</p>

            {/* Close / dismiss */}
            <button
              onClick={() => setDismissed(true)}
              className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/20 transition-colors text-xs leading-none cursor-pointer"
              aria-label="Hide guide"
            >
              ×
            </button>

            {/* Tail / pointer triangle */}
            <div
              className="absolute -bottom-[6px] left-4 w-3 h-3 rotate-45 border-b border-r"
              style={{
                background: 'rgba(30,8,55,0.95)',
                borderColor: 'rgba(251, 188, 5, 0.25)',
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Deer mascot — click to toggle bubble */}
      <motion.div
        onClick={() => {
          if (dismissed) {
            setDismissed(false)
            setShowBubble(true)
          } else {
            setShowBubble((v) => !v)
          }
        }}
        className="cursor-pointer"
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        title="Click me for tips!"
      >
        <DeerMascot blinking={blinking} />
      </motion.div>
    </div>
  )
}
