import { motion } from 'framer-motion'
import { hero, stations, TOTAL_STATIONS } from '../data/journey.js'

export default function StartScreen({ onStart }) {
  const floaters = ['🚗', '🪙', '🌳', '🎓', '🤖', '🏠', '🚀', '📜']
  return (
    <div className="grid-bg relative flex h-full w-full items-center justify-center overflow-hidden bg-night-900 p-4">
      {/* floating decorations */}
      {floaters.map((f, i) => (
        <motion.span
          key={i}
          className="pointer-events-none absolute text-4xl opacity-40 sm:text-5xl"
          style={{ left: `${8 + (i * 11) % 84}%`, top: `${12 + ((i * 37) % 70)}%` }}
          animate={{ y: [0, -18, 0], rotate: [0, i % 2 ? 8 : -8, 0] }}
          transition={{ duration: 4 + (i % 4), repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }}
        >
          {f}
        </motion.span>
      ))}

      {/* ground strip */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-grass/40 to-transparent" />

      <motion.div
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-xl text-center"
      >
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-night-800/80 px-4 py-1.5 text-xs font-semibold text-mint backdrop-blur">
          🎮 An interactive portfolio game
        </div>

        <h1 className="font-display text-5xl font-extrabold leading-none text-white text-stroke sm:text-7xl">
          Rishi's <span className="text-gold">Journey</span>
        </h1>
        <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-white/70">
          Drive through the village and meet the people who tell {hero.name}'s story — from college and
          certificates to jobs, projects and skills. {hero.tagline}
        </p>

        {/* chapter teaser */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {stations.map((s) => (
            <span
              key={s.id}
              className="flex items-center gap-1.5 rounded-full border border-white/10 bg-night-800/70 px-3 py-1.5 text-xs font-semibold text-white/80"
            >
              <span>{s.icon}</span> {s.title}
            </span>
          ))}
        </div>

        <motion.button
          onClick={onStart}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="shine mt-8 rounded-2xl bg-white px-10 py-4 font-display text-xl font-extrabold text-gold shadow-[0_6px_0_#b8860b,0_0_24px_6px_rgba(255,207,63,0.45)] border-2 border-gold hover:shadow-[0_6px_0_#b8860b,0_0_36px_10px_rgba(255,207,63,0.6)]"
        >
          ▶ Start Driving
        </motion.button>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-white/55">
          <span><kbd className="rounded bg-white/15 px-1.5 py-0.5">W A S D</kbd> / arrows — drive</span>
          <span><kbd className="rounded bg-white/15 px-1.5 py-0.5">E</kbd> — talk to people</span>
          <span>★ collect coins · {TOTAL_STATIONS} chapters to find</span>
        </div>
        <div className="mt-4 text-[11px] text-white/35">📱 On mobile? On-screen controls appear automatically.</div>
      </motion.div>
    </div>
  )
}
