import { useEffect, useState } from 'react'

export default function TouchControls({ onKey, onInteract }) {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const check = () =>
      setShow(window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 820)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])
  if (!show) return null

  const Pad = ({ k, label, className }) => (
    <button
      className={`btn-press grid h-14 w-14 select-none place-items-center rounded-2xl border-2 border-white/15 bg-night-800/80 text-2xl text-white backdrop-blur active:bg-gold/30 ${className}`}
      onPointerDown={(e) => {
        e.preventDefault()
        onKey(k, true)
      }}
      onPointerUp={(e) => {
        e.preventDefault()
        onKey(k, false)
      }}
      onPointerLeave={() => onKey(k, false)}
      onPointerCancel={() => onKey(k, false)}
      style={{ touchAction: 'none' }}
    >
      {label}
    </button>
  )

  return (
    <div className="pointer-events-none absolute inset-0 z-30 select-none">
      {/* D-pad bottom-left */}
      <div className="pointer-events-auto absolute bottom-5 left-5 grid grid-cols-3 grid-rows-3 gap-1.5">
        <span />
        <Pad k="up" label="▲" />
        <span />
        <Pad k="left" label="◀" />
        <span className="grid place-items-center text-white/30">●</span>
        <Pad k="right" label="▶" />
        <span />
        <Pad k="down" label="▼" />
        <span />
      </div>

      {/* interact bottom-right */}
      <button
        className="btn-press pointer-events-auto absolute bottom-9 right-6 grid h-20 w-20 place-items-center rounded-full border-2 border-gold/70 bg-gold/25 font-display text-base font-bold text-gold backdrop-blur active:bg-gold/40"
        onPointerDown={(e) => {
          e.preventDefault()
          onInteract()
        }}
        style={{ touchAction: 'none' }}
      >
        TALK
      </button>
    </div>
  )
}
