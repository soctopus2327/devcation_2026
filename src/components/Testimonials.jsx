import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import SectionWrapper, { SectionHeader } from './SectionWrapper'
import { TESTIMONIALS } from '../data/content'

export default function Testimonials() {
  const [active, setActive] = useState(0)

  const prev = () => setActive(i => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  const next = () => setActive(i => (i + 1) % TESTIMONIALS.length)

  const t = TESTIMONIALS[active]

  return (
    <SectionWrapper id="testimonials">
      <div className="max-w-4xl mx-auto">
        <SectionHeader
          tag="Alumni Voices"
          title="Hear From Our Hackers"
          subtitle="Real stories from people who built real things at Devcation."
        />

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="card-glass rounded-3xl p-8 sm:p-12 border border-white/5 text-center"
            >
              <Quote size={32} className="text-gdg-blue/30 mx-auto mb-6" />

              <p className="text-white/80 text-lg sm:text-xl leading-relaxed mb-8 italic max-w-2xl mx-auto">
                "{t.quote}"
              </p>

              <div className="flex items-center justify-center gap-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold text-white"
                  style={{ background: `linear-gradient(135deg, ${t.color}, ${t.color}80)` }}
                >
                  {t.avatar}
                </div>
                <div className="text-left">
                  <div className="text-white font-semibold">{t.name}</div>
                  <div className="text-white/40 text-sm">{t.role}</div>
                  <div className="text-xs font-mono mt-0.5" style={{ color: t.color }}>{t.year}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full card-glass border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-gdg-blue/40 transition-all"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === active ? 'w-6 h-2 bg-gdg-blue' : 'w-2 h-2 bg-white/20 hover:bg-white/40'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 rounded-full card-glass border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-gdg-blue/40 transition-all"
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
