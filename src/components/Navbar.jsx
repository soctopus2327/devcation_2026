import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { EVENT } from '../data/content'

const NAV_LINKS = [
  { label: 'Tracks', href: '#tracks' },
  { label: 'Prizes', href: '#prizes' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'Sponsors', href: '#sponsors' },
  { label: 'FAQ', href: '#faq' },
]

export default function Navbar({ onFaqClick }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-dark-700/90 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-black/20' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gdg-yellow flex items-center justify-center text-black text-xs font-bold font-mono">
              &lt;/&gt;
            </div>
            <span className="font-bold text-white text-sm sm:text-base">
              Devcation
              <span className="text-gdg-yellow ml-1">'26</span>
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map(link => (
              link.label === 'FAQ' ? (
                <button
                  key={link.label}
                  onClick={onFaqClick}
                  className="text-sm text-white/60 hover:text-white transition-colors duration-200 font-medium cursor-pointer"
                >
                  {link.label}
                </button>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm text-white/60 hover:text-white transition-colors duration-200 font-medium"
                >
                  {link.label}
                </a>
              )
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:block">
            <a
              href={EVENT.registrationLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg bg-gdg-yellow text-black text-sm font-bold hover:bg-yellow-400 transition-all duration-200"
            >
              Register Now
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden text-white/70 hover:text-white"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-dark-800/95 backdrop-blur-xl border-b border-white/5"
          >
            <div className="px-4 py-4 flex flex-col gap-3">
              {NAV_LINKS.map(link => (
                link.label === 'FAQ' ? (
                  <button
                    key={link.label}
                    onClick={() => {
                      onFaqClick()
                      setOpen(false)
                    }}
                    className="text-white/70 hover:text-white py-2 text-sm font-medium transition-colors text-left cursor-pointer"
                  >
                    {link.label}
                  </button>
                ) : (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="text-white/70 hover:text-white py-2 text-sm font-medium transition-colors"
                  >
                    {link.label}
                  </a>
                )
              ))}
              <a
                href={EVENT.registrationLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 px-4 py-2 rounded-lg bg-gdg-yellow text-black text-sm font-bold text-center"
              >
                Register Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
