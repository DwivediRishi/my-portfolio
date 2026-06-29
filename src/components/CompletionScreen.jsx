import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { hero } from '../data/journey.js'

export default function CompletionScreen({ coins, onReplay, onClose }) {
  const confetti = useMemo(
    () =>
      Array.from({ length: 48 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 2.5,
        dur: 2.4 + Math.random() * 2.2,
        color: ['#ffcf3f', '#ff6b9d', '#36e0b0', '#6fc3ff', '#c084fc'][i % 5],
        size: 7 + Math.random() * 8,
        rot: Math.random() * 360,
      })),
    [],
  )

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="absolute inset-0 z-50 flex items-center justify-center overflow-hidden p-4"
    >
      <div className="absolute inset-0 bg-night-900/80 backdrop-blur-sm" />
      {/* confetti */}
      {confetti.map((c) => (
        <span
          key={c.id}
          className="absolute top-[-20px] block rounded-[2px]"
          style={{
            left: `${c.left}%`,
            width: c.size,
            height: c.size * 1.4,
            background: c.color,
            transform: `rotate(${c.rot}deg)`,
            animation: `fall ${c.dur}s linear ${c.delay}s infinite`,
          }}
        />
      ))}
      <style>{`@keyframes fall{0%{transform:translateY(-20px) rotate(0)}100%{transform:translateY(105vh) rotate(540deg)}}`}</style>

      <motion.div
        initial={{ scale: 0.8, y: 30, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 18 }}
        className="relative z-10 w-full max-w-md rounded-3xl border-2 border-gold/40 bg-night-800 p-7 text-center shadow-card"
      >
        <div className="mx-auto mb-3 grid h-20 w-20 place-items-center rounded-full bg-gradient-to-b from-gold-400 to-gold-600 text-4xl shadow-gold animate-bob">
          🏆
        </div>
        <h2 className="font-display text-3xl font-extrabold text-white">Journey Complete!</h2>
        <p className="mt-2 text-sm text-white/70">
          You discovered every chapter of <span className="font-bold text-gold">{hero.name}</span>'s story — from
          college all the way to AI automation.
        </p>

        <div className="my-5 flex items-center justify-center gap-3 rounded-2xl border border-gold/30 bg-gold/10 px-5 py-4">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-b from-gold-400 to-gold-600 text-night-900">★</span>
          <div className="text-left">
            <div className="font-display text-3xl font-extrabold text-gold tabular-nums">{coins}</div>
            <div className="text-[11px] uppercase tracking-wide text-white/60">coins collected · 100%</div>
          </div>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2">
          <a
            href={`mailto:${hero.email}`}
            className="btn-press rounded-xl bg-gold px-4 py-3 font-display text-sm font-bold text-night-900 shadow-[0_5px_0_#c8901a]"
          >
            ✉️ Hire Rishi
          </a>
          <button
            onClick={onClose}
            className="btn-press rounded-xl border-2 border-white/15 bg-night-700 px-4 py-3 font-display text-sm font-bold text-white hover:border-white/30"
          >
            🚗 Keep exploring
          </button>
        </div>
        <button onClick={onReplay} className="mt-3 text-xs text-white/50 underline-offset-2 hover:text-white hover:underline">
          ↺ Back to start menu
        </button>
      </motion.div>
    </motion.div>
  )
}
