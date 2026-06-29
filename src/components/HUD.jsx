import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { stations } from '../data/journey.js'

export default function HUD({ coins, visited, total, muted, onToggleMute, onExit, showLog, onToggleLog, visitedSet }) {
  const display = useCountUp(coins)
  const pct = Math.round((visited / total) * 100)

  return (
    <>
      {/* top-left: coins */}
      <div className="absolute left-3 top-3 z-30 flex items-center gap-2 sm:left-5 sm:top-5">
        <motion.div
          key={coins}
          initial={{ scale: 1 }}
          animate={{ scale: [1.15, 1] }}
          transition={{ duration: 0.25 }}
          className="flex items-center gap-2 rounded-2xl border-2 border-gold/60 bg-night-800/85 px-3.5 py-2 shadow-card backdrop-blur"
        >
          <Coin />
          <span className="font-display text-xl font-extrabold text-gold tabular-nums">{display}</span>
        </motion.div>
      </div>

      {/* top-center: progress */}
      <div className="absolute left-1/2 top-3 z-30 -translate-x-1/2 sm:top-5">
        <div className="rounded-2xl border border-white/10 bg-night-800/85 px-4 py-2 shadow-card backdrop-blur">
          <div className="flex items-center gap-2 text-xs font-semibold text-white/80">
            <span className="font-display text-sm">🗺️ Journey</span>
            <span className="text-mint">{visited}/{total} chapters</span>
          </div>
          <div className="mt-1.5 h-2 w-40 overflow-hidden rounded-full bg-night-600 sm:w-52">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-gold to-mint"
              animate={{ width: `${pct}%` }}
              transition={{ type: 'spring', stiffness: 120, damping: 18 }}
            />
          </div>
        </div>
      </div>

      {/* top-right: buttons */}
      <div className="absolute right-3 top-3 z-30 flex items-center gap-2 sm:right-5 sm:top-5">
        <HudBtn onClick={onToggleLog} active={showLog} title="Quest log">📋</HudBtn>
        <HudBtn onClick={onToggleMute} title="Sound">{muted ? '🔇' : '🔊'}</HudBtn>
        <HudBtn onClick={onExit} title="Menu">🏁</HudBtn>
      </div>

      {/* quest log panel */}
      <AnimatePresence>
        {showLog && (
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 30 }}
            className="absolute right-3 top-20 z-30 w-72 rounded-2xl border border-white/10 bg-night-800/95 p-4 shadow-card backdrop-blur sm:right-5 sm:top-24"
          >
            <div className="mb-3 flex items-center justify-between">
              <div className="font-display text-base font-bold text-white">Quest Log</div>
              <div className="text-xs text-mint">{visited}/{total}</div>
            </div>
            <div className="max-h-[55vh] space-y-1.5 overflow-y-auto nice-scroll pr-1">
              {stations.map((st) => {
                const done = visitedSet.includes(st.id)
                return (
                  <div
                    key={st.id}
                    className={`flex items-center gap-2.5 rounded-xl border px-2.5 py-2 text-sm transition ${
                      done ? 'border-mint/40 bg-mint/10' : 'border-white/10 bg-night-700/50'
                    }`}
                  >
                    <span className="text-lg">{st.icon}</span>
                    <div className="min-w-0 flex-1">
                      <div className="truncate font-semibold text-white">{st.title}</div>
                      <div className="truncate text-[11px] text-white/50">{st.place}</div>
                    </div>
                    {done ? (
                      <span className="text-mint">✓</span>
                    ) : (
                      <span className="text-gold/70">●</span>
                    )}
                  </div>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* controls hint (desktop) */}
      <div className="pointer-events-none absolute bottom-4 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-3 rounded-full border border-white/10 bg-night-800/70 px-4 py-1.5 text-[11px] text-white/60 backdrop-blur md:flex">
        <span><kbd className="rounded bg-white/15 px-1.5 py-0.5">W A S D</kbd> / arrows to drive</span>
        <span className="text-white/30">·</span>
        <span><kbd className="rounded bg-white/15 px-1.5 py-0.5">E</kbd> to talk · collect ★ coins</span>
      </div>
    </>
  )
}

function HudBtn({ children, onClick, title, active }) {
  return (
    <button
      onClick={onClick}
      title={title}
      className={`btn-press flex h-11 w-11 items-center justify-center rounded-2xl border-2 text-lg shadow-card backdrop-blur transition ${
        active ? 'border-gold bg-gold/20' : 'border-white/10 bg-night-800/85 hover:border-white/30'
      }`}
    >
      {children}
    </button>
  )
}

function Coin() {
  return (
    <div className="grid h-6 w-6 place-items-center rounded-full bg-gradient-to-b from-gold-400 to-gold-600 text-[11px] font-bold text-night-900 shadow-[0_0_10px_rgba(255,207,63,0.6)]">
      ★
    </div>
  )
}

function useCountUp(target) {
  const [val, setVal] = useState(target)
  const ref = useRef(target)
  useEffect(() => {
    let raf
    const from = ref.current
    const start = performance.now()
    const dur = 450
    const tick = (now) => {
      const p = Math.min(1, (now - start) / dur)
      const e = 1 - Math.pow(1 - p, 3)
      const v = Math.round(from + (target - from) * e)
      setVal(v)
      ref.current = v
      if (p < 1) raf = requestAnimationFrame(tick)
      else ref.current = target
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target])
  return val
}
