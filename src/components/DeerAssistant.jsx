import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Send, ArrowRight } from 'lucide-react'

const FAQ_DATA = [
  {
    q: 'Who can participate in Devcation Delhi 2026?',
    a: 'Any student currently enrolled in an undergraduate or postgraduate program can participate. Teams of 2–4 members are encouraged, but solo participation is also allowed.',
    link: null,
  },
  {
    q: 'Is there a registration fee?',
    a: 'No! Devcation is completely free to participate in. We believe in making tech accessible to everyone.',
    link: { label: 'Register now →', href: '#register' },
  },
  {
    q: 'What should I bring to the hackathon?',
    a: 'Bring your laptop, charger, student ID, and your best ideas. We\'ll provide food, beverages, swag, and a high-speed internet connection.',
    link: null,
  },
  {
    q: 'Can I start working on my project before the hackathon?',
    a: 'All code must be written during the hackathon. You can brainstorm ideas and form teams beforehand, but no pre-built code is allowed.',
    link: { label: 'View Timeline →', href: '#timeline' },
  },
  {
    q: 'Will there be mentors available?',
    a: 'Yes! We have 30+ mentors from top tech companies including Google, Microsoft, and various startups who will be available throughout the event.',
    link: null,
  },
  {
    q: 'How are projects judged?',
    a: 'Projects are evaluated on Innovation, Technical Complexity, Impact, Design/UX, and Presentation. Each track has dedicated judges from the industry.',
    link: { label: 'Explore Tracks →', href: '#tracks' },
  },
]

// Inline SVG deer icon to keep it lightweight
function DeerIcon({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Antlers */}
      <path d="M20 22 L16 10 L12 16 M16 10 L20 6" stroke="#FBBC05" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M44 22 L48 10 L52 16 M48 10 L44 6" stroke="#FBBC05" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      {/* Head */}
      <ellipse cx="32" cy="34" rx="14" ry="16" fill="#8B5E3C"/>
      {/* Inner face */}
      <ellipse cx="32" cy="36" rx="10" ry="11" fill="#C4956A"/>
      {/* Eyes */}
      <circle cx="26" cy="31" r="2.5" fill="#1a1a2e"/>
      <circle cx="38" cy="31" r="2.5" fill="#1a1a2e"/>
      <circle cx="27" cy="30" r="0.8" fill="white"/>
      <circle cx="39" cy="30" r="0.8" fill="white"/>
      {/* Nose */}
      <ellipse cx="32" cy="39" rx="3" ry="2" fill="#1a1a2e"/>
      {/* Ears */}
      <ellipse cx="18" cy="26" rx="4" ry="7" fill="#8B5E3C" transform="rotate(-20 18 26)"/>
      <ellipse cx="46" cy="26" rx="4" ry="7" fill="#8B5E3C" transform="rotate(20 46 26)"/>
      <ellipse cx="18" cy="26" rx="2.5" ry="4.5" fill="#C4956A" transform="rotate(-20 18 26)"/>
      <ellipse cx="46" cy="26" rx="2.5" ry="4.5" fill="#C4956A" transform="rotate(20 46 26)"/>
      {/* Smile */}
      <path d="M29 42 Q32 45 35 42" stroke="#1a1a2e" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
    </svg>
  )
}

export default function DeerAssistant({ isOpen = false, onClose = () => {}, onOpen = () => {} }) {
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Hey there! 🦌 I\'m the Deer Assistant. Ask me anything about Devcation Delhi 2026!' },
  ])
  const [showQuestions, setShowQuestions] = useState(true)
  const chatEndRef = useRef(null)

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSelect = (faq) => {
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: faq.q },
    ])

    // Small delay to simulate "typing"
    setTimeout(() => {
      const botReply = { role: 'bot', text: faq.a, link: faq.link || null }
      setMessages((prev) => [...prev, botReply])
    }, 400)
  }

  const handleStillHaveQuestions = () => {
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: 'I still have questions!' },
    ])
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: 'bot',
          text: 'No worries! Reach out to us directly and we\'ll get back to you ASAP. 💛',
          link: { label: 'Email Us →', href: 'mailto:gdsc@igdtuw.ac.in' },
        },
      ])
    }, 400)
  }

  const resetChat = () => {
    setMessages([
      { role: 'bot', text: 'Hey there! 🦌 I\'m the Deer Assistant. Ask me anything about Devcation Delhi 2026!' },
    ])
    setShowQuestions(true)
  }

  return (
    <>
      {/* Floating Deer Button */}
      <div className="fixed bottom-6 right-6 z-50 group">
        {/* Hover tooltip */}
        <span className="absolute -top-9 left-1/2 -translate-x-1/2 px-3 py-1 rounded-lg text-xs font-semibold text-yellow-300 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none"
              style={{ background: 'rgba(26,5,48,0.92)', border: '1px solid rgba(251,188,5,0.3)' }}>
          Chatbot
        </span>
        <motion.button
          id="deer-assistant-toggle"
          onClick={() => {
            if (isOpen) {
              onClose()
            } else {
              onOpen()
            }
          }}
          className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg cursor-pointer border border-yellow-500/30"
          style={{ background: 'linear-gradient(135deg, #2d0a4e 0%, #1a0530 100%)' }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          aria-label="Open Deer Assistant"
        >
          {isOpen ? (
            <X size={22} className="text-yellow-400" />
          ) : (
            <>
              <DeerIcon size={32} />
              {/* Pulsing ring */}
              <span className="absolute inset-0 rounded-full border-2 border-yellow-400/40 animate-ping" />
            </>
          )}
        </motion.button>
      </div>

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="deer-assistant-panel"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed bottom-24 right-6 z-50 w-[360px] max-h-[520px] rounded-2xl overflow-hidden flex flex-col border border-white/10 shadow-2xl"
            style={{ background: 'linear-gradient(180deg, #1a0530 0%, #2d0a4e 100%)' }}
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10"
                 style={{ background: 'rgba(251, 188, 5, 0.06)' }}>
              <DeerIcon size={28} />
              <div>
                <h3 className="text-white font-semibold text-sm leading-none">Deer Assistant</h3>
                <span className="text-yellow-400/70 text-xs">Devcation Delhi 2026</span>
              </div>
              <button onClick={resetChat} className="ml-auto text-white/30 hover:text-white/70 text-xs transition-colors cursor-pointer">
                Reset
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 scrollbar-thin" style={{ maxHeight: '320px' }}>
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-yellow-500/20 text-yellow-100 rounded-br-md'
                        : 'bg-white/5 text-gray-200 rounded-bl-md border border-white/5'
                    }`}
                  >
                    {msg.text}
                    {msg.link && (
                      <a
                        href={msg.link.href}
                        onClick={() => onClose()}
                        className="block mt-2 text-yellow-400 hover:text-yellow-300 text-xs font-medium transition-colors"
                      >
                        {msg.link.label}
                      </a>
                    )}
                  </div>
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Questions */}
            <div className="border-t border-white/10 px-4 py-3 space-y-2 max-h-[200px] overflow-y-auto"
                 style={{ background: 'rgba(0,0,0,0.15)' }}>
              <p className="text-white/40 text-xs font-medium mb-1">Quick questions:</p>
              <div className="flex flex-wrap gap-1.5">
                {FAQ_DATA.map((faq, i) => (
                  <button
                    key={i}
                    onClick={() => handleSelect(faq)}
                    className="text-xs px-3 py-1.5 rounded-full border border-white/10 text-white/70 hover:border-yellow-500/40 hover:text-yellow-300 hover:bg-yellow-500/5 transition-all cursor-pointer"
                  >
                    {faq.q.length > 35 ? faq.q.slice(0, 35) + '…' : faq.q}
                  </button>
                ))}
              </div>
              <button
                onClick={handleStillHaveQuestions}
                className="w-full mt-2 flex items-center justify-center gap-1.5 text-xs text-yellow-400/70 hover:text-yellow-400 py-2 rounded-lg border border-dashed border-yellow-500/20 hover:border-yellow-500/40 transition-all cursor-pointer"
              >
                Still have questions? <ArrowRight size={12} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
