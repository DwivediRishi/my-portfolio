import { useEffect, useRef } from 'react'
import { stations, WORLD } from '../data/journey.js'

export default function MiniMap({ stateRef, visited }) {
  const ref = useRef(null)
  const visitedRef = useRef(visited)
  visitedRef.current = visited

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const W = 176
    const H = 100
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = W * dpr
    canvas.height = H * dpr
    ctx.scale(dpr, dpr)
    const pad = 10
    const sx = (W - pad * 2) / WORLD.w
    const sy = (H - pad * 2) / WORLD.h
    const s = Math.min(sx, sy)
    const tx = (x) => pad + x * s
    const ty = (y) => pad + y * s

    let raf
    const draw = () => {
      ctx.clearRect(0, 0, W, H)
      // road polyline through stations
      ctx.strokeStyle = 'rgba(255,255,255,0.25)'
      ctx.lineWidth = 3
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      ctx.beginPath()
      stations.forEach((st, i) => {
        const X = tx(st.pos.x)
        const Y = ty(st.pos.y)
        if (i === 0) ctx.moveTo(X, Y)
        else ctx.lineTo(X, Y)
      })
      ctx.stroke()
      // station dots
      const vis = visitedRef.current
      stations.forEach((st) => {
        const X = tx(st.pos.x)
        const Y = ty(st.pos.y)
        ctx.beginPath()
        ctx.arc(X, Y, 4, 0, Math.PI * 2)
        ctx.fillStyle = vis.includes(st.id) ? '#36e0b0' : st.color
        ctx.fill()
        if (!vis.includes(st.id)) {
          ctx.strokeStyle = 'rgba(255,255,255,0.85)'
          ctx.lineWidth = 1.2
          ctx.stroke()
        }
      })
      // car
      const car = stateRef.current?.car
      if (car) {
        ctx.save()
        ctx.translate(tx(car.x), ty(car.y))
        ctx.rotate(car.angle)
        ctx.fillStyle = '#ff5a4d'
        ctx.beginPath()
        ctx.moveTo(6, 0)
        ctx.lineTo(-4, -4)
        ctx.lineTo(-4, 4)
        ctx.closePath()
        ctx.fill()
        ctx.restore()
      }
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(raf)
  }, [stateRef])

  return (
    <div className="absolute bottom-5 right-5 z-20 hidden rounded-2xl border border-white/10 bg-night-800/85 p-2 shadow-card backdrop-blur md:block">
      <canvas ref={ref} style={{ width: 176, height: 100 }} />
      <div className="mt-1 text-center text-[10px] font-semibold text-white/50">VILLAGE MAP</div>
    </div>
  )
}
