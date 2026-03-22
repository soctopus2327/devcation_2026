import React from 'react'
import { motion } from 'framer-motion'
import SectionWrapper, { SectionHeader } from './SectionWrapper'
import { SPONSORS } from '../data/content'

function SponsorLogo({ sponsor, size = 'md' }) {
  const sizes = { sm: 'w-20 h-12', md: 'w-28 h-16', lg: 'w-36 h-20' }
  const textSizes = { sm: 'text-xs', md: 'text-sm', lg: 'text-base' }

  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -2 }}
      className={`${sizes[size]} card-glass rounded-xl flex items-center justify-center border border-white/5 hover:border-white/15 transition-all duration-300 cursor-default`}
    >
      <div className="text-center">
        <div
          className={`font-black ${textSizes[size]} font-mono`}
          style={{ color: sponsor.color }}
        >
          {sponsor.logo}
        </div>
        <div className="text-white/40 text-xs mt-0.5">{sponsor.name}</div>
      </div>
    </motion.div>
  )
}

function TierRow({ label, sponsors, size, accentColor }) {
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
            <SponsorLogo sponsor={s} size={size} />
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

        <TierRow label="Track Sponsors" sponsors={SPONSORS.Track_Sponsors} size="lg" accentColor="#FBBC05" />
        <TierRow label="Organising Partner" sponsors={SPONSORS.Organising_Partner} size="md" accentColor="#d34970" />
        <TierRow label="Platform Partner" sponsors={SPONSORS.Platform_Partner} size="sm" accentColor="#9CA3AF" />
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
            gdsc@igdtuw.ac.in →
          </a>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
