import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function DialogCard({ station, onClose }) {
  return (
    <AnimatePresence>
      {station && <Inner key={station.id} station={station} onClose={onClose} />}
    </AnimatePresence>
  )
}

function Inner({ station, onClose }) {
  const lines = station.dialogue
  const [idx, setIdx] = useState(0)
  const [typed, setTyped] = useState('')
  const [done, setDone] = useState(false)
  const timer = useRef(null)

  useEffect(() => {
    setTyped('')
    setDone(false)
    const full = lines[idx]
    let i = 0
    clearInterval(timer.current)
    timer.current = setInterval(() => {
      i++
      setTyped(full.slice(0, i))
      if (i >= full.length) {
        clearInterval(timer.current)
        setDone(true)
      }
    }, 18)
    return () => clearInterval(timer.current)
  }, [idx, lines])

  const advance = () => {
    if (!done) {
      clearInterval(timer.current)
      setTyped(lines[idx])
      setDone(true)
    } else if (idx < lines.length - 1) {
      setIdx((i) => i + 1)
    }
  }
  const onLast = idx >= lines.length - 1

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-40 flex items-end justify-center p-3 sm:items-center sm:p-6"
    >
      <div className="absolute inset-0 bg-night-900/60 backdrop-blur-[2px]" onClick={onClose} />

      <motion.div
        initial={{ y: 60, scale: 0.96, opacity: 0 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 240, damping: 24 }}
        className="relative z-10 flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border-2 border-white/10 bg-night-800 shadow-card"
      >
        {/* header band */}
        <div className="relative flex items-center gap-4 p-5" style={{ background: `linear-gradient(135deg, ${station.color}33, transparent)` }}>
          <div
            className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl text-3xl shadow-lg"
            style={{ background: station.color, boxShadow: `0 0 24px ${station.color}88` }}
          >
            {station.icon}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="font-display text-xl font-extrabold text-white">{station.npc}</span>
              {station.details.badge && (
                <span className="rounded-full bg-gold px-2 py-0.5 text-[10px] font-bold text-night-900">
                  {station.details.badge}
                </span>
              )}
            </div>
            <div className="text-sm text-white/60">{station.npcRole} · {station.place}</div>
          </div>
          <div className="hidden shrink-0 items-center gap-1.5 rounded-full bg-gold/15 px-3 py-1.5 text-sm font-bold text-gold sm:flex">
            ★ +{station.coins}
          </div>
          <button
            onClick={onClose}
            className="btn-press grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/10 text-white/70 hover:bg-white/20"
          >
            ✕
          </button>
        </div>

        {/* speech bubble */}
        <div className="px-5 pb-2">
          <div
            onClick={advance}
            className="cursor-pointer rounded-2xl border border-white/10 bg-night-900/70 p-4 text-[15px] leading-relaxed text-white/90"
          >
            <span className={done ? '' : 'dialog-typewriter'}>{typed}</span>
          </div>
          <div className="mt-1 flex justify-center gap-1.5">
            {lines.map((_, i) => (
              <span key={i} className={`h-1.5 w-1.5 rounded-full transition ${i === idx ? 'bg-gold' : i < idx ? 'bg-white/40' : 'bg-white/15'}`} />
            ))}
          </div>
        </div>

        {/* details */}
        <div className="flex-1 overflow-y-auto nice-scroll px-5 py-3">
          <Details d={station.details} color={station.color} />
        </div>

        {/* footer */}
        <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-night-900/40 p-4">
          <div className="text-xs text-white/40">Chapter {station.chapter} · {station.title}</div>
          <button
            onClick={onLast ? onClose : advance}
            className="btn-press rounded-xl bg-gold px-5 py-2.5 font-display text-sm font-bold text-night-900 shadow-[0_6px_0_#c8901a] hover:brightness-105"
          >
            {onLast ? 'Continue driving →' : done ? 'Next ▸' : 'Skip ▸'}
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}

function Chip({ children, color }) {
  return (
    <span
      className="rounded-lg border px-2.5 py-1 text-xs font-semibold"
      style={{ borderColor: `${color}55`, background: `${color}1a`, color: '#eaf0ff' }}
    >
      {children}
    </span>
  )
}

function Stats({ items, color }) {
  return (
    <div className="grid grid-cols-3 gap-2.5">
      {items.map((s, i) => (
        <div key={i} className="rounded-2xl border border-white/10 bg-night-900/50 px-3 py-3 text-center">
          <div className="font-display text-xl font-extrabold" style={{ color }}>{s.value}</div>
          <div className="mt-0.5 text-[11px] text-white/60">{s.label}</div>
        </div>
      ))}
    </div>
  )
}

function Bullets({ items, color }) {
  return (
    <ul className="space-y-2">
      {items.map((b, i) => (
        <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-white/80">
          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: color }} />
          {b}
        </li>
      ))}
    </ul>
  )
}

function Details({ d, color }) {
  if (d.kind === 'about') {
    return (
      <div className="space-y-4">
        <p className="text-sm leading-relaxed text-white/80">{d.summary}</p>
        <Stats items={d.stats} color={color} />
        <div className="flex flex-wrap gap-2">{d.specialties.map((s) => <Chip key={s} color={color}>{s}</Chip>)}</div>
      </div>
    )
  }
  if (d.kind === 'education') {
    return (
      <div className="space-y-4">
        <Block color={color} title={d.degree} sub={`${d.org} · ${d.period}`} />
        <Stats items={d.stats} color={color} />
        <Bullets items={d.bullets} color={color} />
      </div>
    )
  }
  if (d.kind === 'certs') {
    return (
      <div className="space-y-3">
        <p className="text-sm text-white/80">{d.summary}</p>
        {d.certList.map((c, i) => (
          <div key={i} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-night-900/50 px-4 py-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-mint/20 text-mint">🏅</span>
            <span className="flex-1 text-sm font-semibold text-white">{c.name}</span>
            <Chip color={color}>{c.tag}</Chip>
          </div>
        ))}
      </div>
    )
  }
  if (d.kind === 'job') {
    return (
      <div className="space-y-4">
        <Block color={color} title={d.role} sub={`${d.org} · ${d.period}`} />
        <Bullets items={d.bullets} color={color} />
        <div className="flex flex-wrap gap-2">{d.tags.map((t) => <Chip key={t} color={color}>{t}</Chip>)}</div>
      </div>
    )
  }
  if (d.kind === 'projects') {
    return (
      <div className="space-y-3">
        {d.projectList.map((p, i) => (
          <div key={i} className="rounded-2xl border border-white/10 bg-night-900/50 p-4">
            <div className="font-display text-base font-bold text-white">{p.name}</div>
            <p className="mt-1 text-sm leading-relaxed text-white/70">{p.desc}</p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">{p.tags.map((t) => <Chip key={t} color={color}>{t}</Chip>)}</div>
          </div>
        ))}
      </div>
    )
  }
  if (d.kind === 'skills') {
    return (
      <div className="grid gap-3 sm:grid-cols-2">
        {d.groups.map((g) => (
          <div key={g.label} className="rounded-2xl border border-white/10 bg-night-900/50 p-3.5">
            <div className="mb-2 font-display text-sm font-bold" style={{ color }}>{g.label}</div>
            <div className="flex flex-wrap gap-1.5">{g.items.map((s) => <Chip key={s} color={color}>{s}</Chip>)}</div>
          </div>
        ))}
      </div>
    )
  }
  if (d.kind === 'contact') {
    return (
      <div className="space-y-4">
        <p className="text-sm text-white/80">{d.summary}</p>
        <div className="grid gap-2.5 sm:grid-cols-3">
          {d.contacts.map((c) => {
            const href = c.type === 'tel' ? `tel:${c.value.replace(/\s/g, '')}` : c.type === 'mailto' ? `mailto:${c.value}` : c.value
            const icon = c.type === 'tel' ? '📞' : c.type === 'mailto' ? '✉️' : '🔗'
            return (
              <a
                key={c.label}
                href={href}
                target={c.type === 'link' ? '_blank' : undefined}
                rel="noreferrer"
                className="btn-press flex flex-col items-center gap-1 rounded-2xl border-2 px-3 py-4 text-center transition hover:brightness-110"
                style={{ borderColor: `${color}55`, background: `${color}14` }}
              >
                <span className="text-2xl">{icon}</span>
                <span className="font-display text-sm font-bold text-white">{c.label}</span>
                <span className="break-all text-[10px] text-white/60">{c.value}</span>
              </a>
            )
          })}
        </div>
      </div>
    )
  }
  return null
}

function Block({ title, sub, color }) {
  return (
    <div className="rounded-2xl border-l-4 bg-night-900/50 px-4 py-3" style={{ borderColor: color }}>
      <div className="font-display text-lg font-bold text-white">{title}</div>
      <div className="text-sm text-white/60">{sub}</div>
    </div>
  )
}
