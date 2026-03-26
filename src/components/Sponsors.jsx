import React from 'react'
import { motion } from 'framer-motion'
import SectionWrapper, { SectionHeader } from './SectionWrapper'
import { SPONSORS } from '../data/content'

function SponsorLogo({ sponsor }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -2 }}
      className="w-40 h-32 card-glass rounded-xl flex items-center justify-center border border-white/5 hover:border-white/15 transition-all duration-300 cursor-default"
      style={{ background: 'rgba(255, 255, 255, 0.03)' }}
    >
      <div className="text-center w-full h-full flex flex-col items-center justify-between p-3">
        <img 
          src={sponsor.logo} 
          alt={sponsor.name}
          className="w-full h-20 object-contain"
          style={{ filter: 'brightness(0.95)' }}
        />
        <div className="text-white/40 text-xs">{sponsor.name}</div>
      </div>
    </motion.div>
  )
}

function TierRow({ label, sponsors, accentColor }) {
  return (
    <div className="mb-10">
      <div className="flex items-center gap-3 mb-5 justify-center">
        <div className="h-px flex-1 max-w-24" style={{ background: `linear-gradient(to right, transparent, ${accentColor}40)` }} />
        <span
          className="text-xs font-mono font-bold tracking-widest uppercase px-3 py-1 rounded-full"
          style={{ color: accentColor, background: `${accentColor}15`, border: `1px solid ${accentColor}25` }}
        >
          {label}
        </span>
        <div className="h-px flex-1 max-w-24" style={{ background: `linear-gradient(to left, transparent, ${accentColor}40)` }} />
      </div>
      <div className="flex flex-wrap justify-center gap-4">
        {sponsors.map((s, i) => (
          <motion.div
            key={s.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
          >
            <SponsorLogo sponsor={s} />
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default function Sponsors() {
  return (
    <SectionWrapper id="sponsors" className="bg-dark-800/20">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          tag="Sponsors"
          title="Backed by the Best"
          subtitle="Industry leaders powering Devcation Delhi 2026."
        />

        <TierRow label="Track Sponsors" sponsors={SPONSORS.Track_Sponsors} accentColor="#FBBC05" />
        <TierRow label="Organising Partners" sponsors={SPONSORS.Organising_Partner} accentColor="#d34970" />
        <TierRow label="Platform Partner" sponsors={SPONSORS.Platform_Partner} accentColor="#9CA3AF" />
        {/* <TierRow label="Beverage Partner" sponsors={SPONSORS.silver} size="sm" accentColor="#9CA3AF" /> */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <p className="text-white/30 text-sm mb-3">Interested in sponsoring?</p>
          <a
            href="mailto:gdsc@igdtuw.ac.in"
            className="text-gdg-blue text-sm font-medium hover:underline"
          >
            dscigdtuw@gmail.com →
          </a>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
