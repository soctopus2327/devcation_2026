import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import SectionWrapper, { SectionHeader } from './SectionWrapper'
import { FAQS } from '../data/content'

function FAQItem({ item, index }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.07 }}
      className={`rounded-xl border transition-all duration-300 overflow-hidden ${
        open ? 'border-gdg-blue/30 bg-gdg-blue/5' : 'border-white/5 card-glass'
      }`}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left gap-4"
        aria-expanded={open}
      >
        <span className="text-white font-medium text-sm sm:text-base">{item.q}</span>
        <span className={`flex-shrink-0 transition-colors duration-200 ${open ? 'text-gdg-blue' : 'text-white/30'}`}>
          {open ? <Minus size={18} /> : <Plus size={18} />}
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-5 pb-5 text-white/50 text-sm leading-relaxed border-t border-white/5 pt-4">
              {item.a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  return (
    <SectionWrapper id="faq" className="bg-dark-800/20">
      <div className="max-w-3xl mx-auto">
        <SectionHeader
          tag="FAQ"
          title="Got Questions?"
          subtitle="Everything you need to know before you register."
        />

        <div className="space-y-3">
          {FAQS.map((item, i) => (
            <FAQItem key={i} item={item} index={i} />
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-white/30 text-sm mt-8"
        >
          Still have questions?{' '}
          <a href="mailto:dscigdtuw@gmail.com" className="text-gdg-blue hover:underline">
            Reach out to us
          </a>
        </motion.p>
      </div>
    </SectionWrapper>
  )
}
