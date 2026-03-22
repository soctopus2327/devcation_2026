import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ArrowRight, Zap } from 'lucide-react'
import { EVENT } from '../data/content'

export default function CTA() {
  const orbRef = useRef(null)

  useEffect(() => {
    if (orbRef.current) {
      gsap.to(orbRef.current, {
        scale: 1.2,
        opacity: 0.8,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
    }
  }, [])

  return (
    <section id="register" className="relative py-28 px-4 overflow-hidden">
      {/* Background glow — purple, matches reference */}
      <div
        ref={orbRef}
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(180,60,220,0.15) 0%, rgba(100,20,160,0.08) 40%, transparent 70%)',
        }}
      />

      {/* Grid overlay */}
      <div className="absolute inset-0 grid-bg opacity-50 pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full card-glass border border-gdg-blue/20 mb-8">
            <Zap size={14} className="text-gdg-yellow" />
            <span className="text-xs font-mono text-white/60 tracking-widest uppercase">
              Applications Open
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight">
            Ready to{' '}
            <span className="text-gdg-yellow">Build</span>
            <br />
            Something Epic?
          </h2>

          <p className="text-white/50 text-lg mb-4 max-w-xl mx-auto">
            Join 2000+ developers, designers, and innovators at Devcation Delhi 2026.
            Innovative Ideas. 4 tracks. Unlimited possibilities.
          </p>

          <div className="flex items-center justify-center gap-2 text-sm text-white/30 mb-10 font-mono">
            <span>{EVENT.date}</span>
            <span>·</span>
            <span>GDG IGDTUW x IITD, Delhi</span>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href={EVENT.registrationLink}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-xl bg-gdg-yellow text-black font-bold text-lg glow-yellow transition-all duration-200 hover:bg-yellow-400"
            >
              Register on Unstop
              <ArrowRight size={20} />
            </motion.a>

            <motion.a
              href="mailto:dscigdtuw@gmail.com"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-xl card-glass border border-white/10 text-white font-semibold text-lg hover:border-gdg-blue/40 transition-all duration-200"
            >
              Contact Us
            </motion.a>
          </div>

          {/* GDG color dots row */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-16 flex justify-center gap-3"
          >
            {['#4285F4', '#EA4335', '#FBBC05', '#34A853'].map((c) => (
              <div key={c} className="w-4 h-4 rounded-full" style={{ backgroundColor: c }} />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
