import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

export default function SectionWrapper({ id, children, className = '' }) {
  const [ref, inView] = useInView({ threshold: 0.1 })

  return (
    <motion.section
      id={id}
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className={`py-20 px-4 ${className}`}
    >
      {children}
    </motion.section>
  )
}

export function SectionHeader({ tag, title, subtitle }) {
  return (
    <div className="text-center mb-14">
      {tag && (
        <span className="inline-block px-3 py-1 rounded-full text-xs font-mono font-semibold text-gdg-blue bg-gdg-blue/10 border border-gdg-blue/20 mb-4 tracking-widest uppercase">
          {tag}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">{title}</h2>
      {subtitle && <p className="text-white/50 text-base sm:text-lg max-w-2xl mx-auto">{subtitle}</p>}
    </div>
  )
}
