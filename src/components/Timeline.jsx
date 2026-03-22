import { motion } from 'framer-motion'
import { TIMELINE } from '../data/content'

// Row colour palette matching the reference (alternating blue-ish / purple-ish bands)
const ROW_COLORS = [
  'rgba(130, 180, 220, 0.55)',   // light blue
  'rgba(140, 120, 180, 0.55)',   // muted purple
  'rgba(160, 140, 190, 0.50)',   // lavender
  'rgba(150, 130, 175, 0.50)',   // mauve
  'rgba(170, 140, 200, 0.55)',   // soft violet
]

export default function Timeline() {
  return (
    <section id="timeline" className="relative w-full overflow-hidden">
      {/* ── Video background ──────────────────────────────────────────── */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        // src="/cloud-bg.mp4 "
        src="/Futuristic_Cloud_Parallax_Animation.mp4"
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
      />

      {/* ── Dark gradient overlay for readability ─────────────────────── */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(45,10,78,0.82) 0%, rgba(80,20,100,0.75) 40%, rgba(120,40,80,0.78) 100%)',
        }}
      />

      {/* ── Content ───────────────────────────────────────────────────── */}
      <div className="relative z-10 py-16 sm:py-24 px-4 max-w-4xl mx-auto">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span
            className="text-5xl sm:text-7xl font-black uppercase tracking-wider text-white"
            style={{
              textShadow: '3px 3px 0 rgba(0,0,0,0.35), 0 0 30px rgba(180,60,220,0.3)',
              WebkitTextStroke: '1px rgba(255,255,255,0.15)',
            }}
          >
            Timeline
          </span>
        </motion.h2>

        {/* Rows */}
        <div className="flex flex-col gap-4 sm:gap-5">
          {TIMELINE.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: 'easeOut' }}
              className="flex items-stretch rounded-xl overflow-hidden shadow-lg"
              style={{ backdropFilter: 'blur(6px)' }}
            >
              {/* Date pill */}
              <div
                className="flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-4 sm:py-5 shrink-0"
                style={{
                  background: ROW_COLORS[i % ROW_COLORS.length],
                  minWidth: '170px',
                }}
              >
                <span className="text-white font-extrabold text-sm sm:text-base uppercase tracking-wide">
                  {item.month}
                </span>
                <span
                  className="text-white font-black text-3xl sm:text-5xl leading-none"
                  style={{ textShadow: '2px 2px 0 rgba(0,0,0,0.25)' }}
                >
                  {item.days}
                </span>
              </div>

              {/* Event description */}
              <div
                className="flex items-center px-5 sm:px-8 py-4 sm:py-5 flex-1"
                style={{
                  background: ROW_COLORS[i % ROW_COLORS.length].replace(
                    /[\d.]+\)$/,
                    '0.35)'
                  ),
                }}
              >
                <p className="text-white font-semibold text-sm sm:text-lg leading-snug whitespace-pre-line">
                  {item.event}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
