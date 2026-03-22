import React from 'react'
import { motion } from 'framer-motion'
import { Trophy } from 'lucide-react'
import SectionWrapper, { SectionHeader } from './SectionWrapper'
import { PRIZES, EVENT } from '../data/content'

export default function Prizes() {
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

        {/* All prizes in 3-2-1-1 layout */}
        <div className="space-y-5">
          {/* Row 1: 3 boxes */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 justify-center mx-auto max-w-4xl">
            {PRIZES.slice(0, 3).map((prize, i) => (
              <motion.div
                key={prize.place + i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ y: -4 }}
                className="rounded-3xl p-8 text-center transition-all duration-300 overflow-hidden relative"
                style={{
                  background: `linear-gradient(135deg, ${prize.color}12, ${prize.color}06)`,
                  border: `1px solid ${prize.color}30`,
                  boxShadow: `0 0 60px ${prize.glow}`,
                }}
              >
                <div
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 rounded-full pointer-events-none"
                  style={{ background: `radial-gradient(ellipse, ${prize.color}20, transparent)`, filter: 'blur(30px)' }}
                />
                <div className="relative z-10">
                  <div style={{ fontSize: '3rem', marginBottom: '0.75rem' }}>
                    {i === 0 ? '🏆' : prize.place === '2nd' ? '🥈' : prize.place === '3rd' ? '🥉' : '⭐'}
                  </div>
                  <div className="text-xs font-mono text-white/40 tracking-widest uppercase mb-1">{prize.place} Place</div>
                  <div style={{ fontSize: '2.25rem', fontWeight: 900, marginBottom: '0.5rem', color: prize.color }} className="sm:text-5xl">{prize.amount}</div>
                  <div style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.6)', marginBottom: '1.5rem' }}>{prize.label}</div>
                  <div style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem' }}>
                    {prize.perks.map(perk => (
                      <span
                        key={perk}
                        className="rounded-full text-xs font-medium"
                        style={{ padding: '0.25rem 0.75rem', color: prize.color, background: `${prize.color}15`, border: `1px solid ${prize.color}25` }}
                      >
                        ✓ {perk}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Row 2: 2 boxes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-2xl mx-auto">
            {PRIZES.slice(3, 5).map((prize, i) => (
              <motion.div
                key={prize.place + i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i + 3) * 0.1, duration: 0.5 }}
                whileHover={{ y: -4 }}
                className="rounded-3xl p-8 text-center transition-all duration-300 relative overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, ${prize.color}12, ${prize.color}06)`,
                  border: `1px solid ${prize.color}30`,
                  boxShadow: `0 0 60px ${prize.glow}`,
                }}
              >
                <div
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 rounded-full pointer-events-none"
                  style={{ background: `radial-gradient(ellipse, ${prize.color}20, transparent)`, filter: 'blur(30px)' }}
                />
                <div className="relative z-10">
                  <div style={{ fontSize: '3rem', marginBottom: '0.75rem' }}>
                    {prize.place === '2nd' ? '🥈' : prize.place === '3rd' ? '🥉' : '⭐'}
                  </div>
                  <div className="text-xs font-mono text-white/40 tracking-widest uppercase mb-1">{prize.place} Place</div>
                  <div style={{ fontSize: '2.25rem', fontWeight: 900, marginBottom: '0.5rem', color: prize.color }} className="sm:text-5xl">{prize.amount}</div>
                  <div style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.6)', marginBottom: '1.5rem' }}>{prize.label}</div>
                  <div style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem' }}>
                    {prize.perks.map(perk => (
                      <span
                        key={perk}
                        className="rounded-full text-xs font-medium"
                        style={{ padding: '0.25rem 0.75rem', color: prize.color, background: `${prize.color}15`, border: `1px solid ${prize.color}25` }}
                      >
                        ✓ {perk}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Row 3 & 4: 1 box each */}
          {PRIZES.slice(5).map((prize, i) => (
            <div key={prize.place + i} className="grid grid-cols-1 gap-5 max-w-sm mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i + 5) * 0.1, duration: 0.5 }}
                whileHover={{ y: -4 }}
                className="rounded-3xl p-8 text-center transition-all duration-300 relative overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, ${prize.color}12, ${prize.color}06)`,
                  border: `1px solid ${prize.color}30`,
                  boxShadow: `0 0 60px ${prize.glow}`,
                }}
              >
                <div
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 rounded-full pointer-events-none"
                  style={{ background: `radial-gradient(ellipse, ${prize.color}20, transparent)`, filter: 'blur(30px)' }}
                />
                <div className="relative z-10">
                  <div style={{ fontSize: '3rem', marginBottom: '0.75rem' }}>
                    {prize.place === '2nd' ? '🥈' : prize.place === '3rd' ? '🥉' : '⭐'}
                  </div>
                  <div className="text-xs font-mono text-white/40 tracking-widest uppercase mb-1">{prize.place} Place</div>
                  <div style={{ fontSize: '2.25rem', fontWeight: 900, marginBottom: '0.5rem', color: prize.color }} className="sm:text-5xl">{prize.amount}</div>
                  <div style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.6)', marginBottom: '1.5rem' }}>{prize.label}</div>
                  <div style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem' }}>
                    {prize.perks.map(perk => (
                      <span
                        key={perk}
                        className="rounded-full text-xs font-medium"
                        style={{ padding: '0.25rem 0.75rem', color: prize.color, background: `${prize.color}15`, border: `1px solid ${prize.color}25` }}
                      >
                        ✓ {perk}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
