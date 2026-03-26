import React from 'react'
import { motion } from 'framer-motion'
import SectionWrapper, { SectionHeader } from './SectionWrapper'
import { TRACKS } from '../data/content'

export default function Tracks() {
  return (
    <SectionWrapper id="tracks">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          tag="Hack Tracks"
          title="Choose Your Arena"
          subtitle="Four tracks, one mission — build tech that matters. Pick your domain and start hacking."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRACKS.map((track, i) => (
            <motion.div
              key={track.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="card-glass rounded-2xl p-6 border border-white/5 cursor-default group transition-all duration-300"
              style={{
                '--track-color': track.color,
              }}
            >
              {/* Icon */}
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl mb-5 transition-all duration-300 group-hover:scale-110"
                style={{ background: `${track.color}18`, border: `1px solid ${track.color}30` }}
              >
                {track.icon}
              </div>

              {/* Color accent line */}
              <div
                className="w-8 h-0.5 rounded-full mb-4 transition-all duration-300 group-hover:w-16"
                style={{ background: track.color }}
              />

              <h3 className="text-lg font-bold text-white mb-3 leading-tight">{track.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed mb-5">{track.description}</p>

              {/* Resources button (TigerGraph and Duality only) */}
              {(track.title.includes('TigerGraph') || track.title.includes('Duality')) && (
                <a
                  href={
                    track.title.includes('TigerGraph')
                      ? 'https://alluring-beryllium-491.notion.site/TigerGraph-Devcation-Hack-N-Solve-2026-32ec2cb129c081e59d8ec16ab55dc23e'
                      : 'https://drive.google.com/file/d/101fNFPoXQBswM95OcOrS-fOunYz9ej5k/view?usp=sharing'
                  }
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-2 mb-4 text-xs font-medium rounded-md border border-white/10 text-white/80 hover:text-white hover:bg-white/10 transition"
                >
                  Resources 🔗
                </a>
              )}

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {track.tags.map(tag => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded-md text-xs font-mono font-medium"
                    style={{ color: track.color, background: `${track.color}15`, border: `1px solid ${track.color}25` }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
