import React from 'react'
import { motion } from 'framer-motion'
import { Trophy } from 'lucide-react'
import SectionWrapper, { SectionHeader } from './SectionWrapper'
import { PRIZES, EVENT } from '../data/content'

export default function Prizes() {
  const [first, ...rest] = PRIZES

  return (
    <SectionWrapper id="prizes" className="bg-dark-800/40">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          tag="Prizes"
          title={<>Win Big. <span className="text-gdg-yellow">Really Big.</span></>}
          subtitle={`Over ${EVENT.prizePool} in prizes, credits, and opportunities waiting for you.`}
        />

        {/* Prize pool total */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl card-glass border border-gdg-yellow/20">
            <Trophy size={20} className="text-gdg-yellow" />
            <span className="text-2xl font-black text-gdg-yellow">{EVENT.prizePool}</span>
            <span className="text-white/40 text-sm">Total Prize Pool</span>
          </div>
        </motion.div>

        {/* Winner card (large) */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl p-8 mb-6 text-center overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${first.color}12, ${first.color}06)`,
            border: `1px solid ${first.color}30`,
            boxShadow: `0 0 60px ${first.glow}`,
          }}
        >
          {/* Decorative glow */}
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 rounded-full pointer-events-none"
            style={{ background: `radial-gradient(ellipse, ${first.color}20, transparent)`, filter: 'blur(30px)' }}
          />

          <div className="relative z-10">
            <div className="text-5xl mb-3">🏆</div>
            <div className="text-xs font-mono text-white/40 tracking-widest uppercase mb-1">{first.place} Place</div>
            <div className="text-4xl sm:text-5xl font-black mb-2" style={{ color: first.color }}>{first.amount}</div>
            <div className="text-white/60 text-sm mb-6">{first.label}</div>
            <div className="flex flex-wrap justify-center gap-3">
              {first.perks.map(perk => (
                <span
                  key={perk}
                  className="px-3 py-1 rounded-full text-xs font-medium"
                  style={{ color: first.color, background: `${first.color}15`, border: `1px solid ${first.color}25` }}
                >
                  ✓ {perk}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Other prizes */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {rest.map((prize, i) => (
            <motion.div
              key={prize.place}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="rounded-2xl p-6 text-center transition-all duration-300"
              style={{
                background: `${prize.color}08`,
                border: `1px solid ${prize.color}25`,
              }}
            >
              <div className="text-3xl mb-2">
                {prize.place === '2nd' ? '🥈' : prize.place === '3rd' ? '🥉' : '⭐'}
              </div>
              <div className="text-xs font-mono text-white/40 tracking-widest uppercase mb-1">{prize.place} Place</div>
              <div className="text-2xl font-black mb-1" style={{ color: prize.color }}>{prize.amount}</div>
              <div className="text-white/50 text-xs mb-4">{prize.label}</div>
              <div className="flex flex-col gap-1.5">
                {prize.perks.map(perk => (
                  <div key={perk} className="text-xs text-white/40">✓ {perk}</div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
