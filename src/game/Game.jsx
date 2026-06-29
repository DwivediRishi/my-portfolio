import { useEffect, useRef, useState, useCallback } from 'react'
import { buildWorld, isBlocked } from './world.js'
import {
  drawGround,
  drawRoad,
  drawPond,
  drawHouse,
  drawTree,
  drawDecal,
  drawCoin,
  drawStation,
  drawCar,
  drawParticle,
} from './draw.js'
import { stations, TOTAL_STATIONS } from '../data/journey.js'
import { playCoin, playVisit, playComplete, initAudio, setMuted as setAudioMuted } from './audio.js'
import HUD from '../components/HUD.jsx'
import DialogCard from '../components/DialogCard.jsx'
import CompletionScreen from '../components/CompletionScreen.jsx'
import TouchControls from '../components/TouchControls.jsx'
import MiniMap from '../components/MiniMap.jsx'

const ZOOM = 1.12
const MAXF = 6.6
const MAXR = 3.3

const clamp = (v, a, b) => Math.max(a, Math.min(b, v))

export default function Game({ onExit }) {
  const canvasRef = useRef(null)
  const stateRef = useRef(null)
  const pausedRef = useRef(false)
  const apiRef = useRef({})

  const [coins, setCoins] = useState(0)
  const [visited, setVisited] = useState([])
  const [nearby, setNearby] = useState(null)
  const [active, setActive] = useState(null)
  const [completed, setCompleted] = useState(false)
  const [muted, setMuted] = useState(false)
  const [showLog, setShowLog] = useState(false)

  // lazy init game state
  if (!stateRef.current) {
    const world = buildWorld()
    stateRef.current = {
      world,
      car: { x: stations[0].pos.x, y: stations[0].pos.y + 60, angle: -0.6, speed: 0 },
      cam: { x: 0, y: 0 },
      keys: { up: false, down: false, left: false, right: false },
      visited: new Set(),
      particles: [],
      nearbyId: null,
      interact: false,
      t: 0,
    }
  }

  pausedRef.current = !!active || completed

  // ---- open / close station ----
  const openStation = useCallback(
    (st) => {
      const s = stateRef.current
      const firstTime = !s.visited.has(st.id)
      if (firstTime) {
        s.visited.add(st.id)
        setVisited([...s.visited])
        setCoins((c) => c + st.coins)
        spawnFx(s, st.pos.x, st.pos.y - 30, `+${st.coins}`, '#ffcf3f', 16)
        playVisit()
      }
      setActive(st)
    },
    [],
  )

  const closeStation = useCallback(() => {
    const s = stateRef.current
    setActive(null)
    s.car.speed = 0
    if (s.visited.size >= TOTAL_STATIONS) {
      setCompleted(true)
      playComplete()
    }
  }, [])

  apiRef.current = { openStation, closeStation }

  // ---- input ----
  useEffect(() => {
    const keyMap = {
      ArrowUp: 'up', KeyW: 'up',
      ArrowDown: 'down', KeyS: 'down',
      ArrowLeft: 'left', KeyA: 'left',
      ArrowRight: 'right', KeyD: 'right',
    }
    const down = (e) => {
      if (keyMap[e.code]) {
        stateRef.current.keys[keyMap[e.code]] = true
        e.preventDefault()
      }
      if (e.code === 'KeyE' || e.code === 'Space' || e.code === 'Enter') {
        if (pausedRef.current) {
          if (e.code !== 'Enter') closeStation()
        } else {
          stateRef.current.interact = true
        }
        e.preventDefault()
      }
      if (e.code === 'Escape' && pausedRef.current) closeStation()
    }
    const up = (e) => {
      if (keyMap[e.code]) {
        stateRef.current.keys[keyMap[e.code]] = false
        e.preventDefault()
      }
    }
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
    }
  }, [closeStation])

  // ---- main loop ----
  useEffect(() => {
    initAudio()
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let raf
    let last = performance.now()
    let dpr = 1

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(window.innerWidth * dpr)
      canvas.height = Math.floor(window.innerHeight * dpr)
      canvas.style.width = window.innerWidth + 'px'
      canvas.style.height = window.innerHeight + 'px'
    }
    resize()
    window.addEventListener('resize', resize)

    const loop = (now) => {
      const dt = clamp((now - last) / 16.667, 0, 2.5)
      last = now
      const s = stateRef.current
      s.t += dt / 60
      const { world, car, keys } = s
      const cssW = window.innerWidth
      const cssH = window.innerHeight
      const viewW = cssW / ZOOM
      const viewH = cssH / ZOOM

      // ---- physics (skip when paused) ----
      if (!pausedRef.current) {
        let accel = 0
        if (keys.up) accel += 0.5
        if (keys.down) accel -= 0.42
        car.speed += accel * dt
        car.speed *= Math.pow(0.9, dt)
        car.speed = clamp(car.speed, -MAXR, MAXF)
        if (Math.abs(car.speed) < 0.02) car.speed = 0

        const steer = (keys.left ? -1 : 0) + (keys.right ? 1 : 0)
        if (steer && Math.abs(car.speed) > 0.15) {
          const eff = clamp(Math.abs(car.speed) / 2.6, 0.3, 1)
          car.angle += steer * 0.055 * dt * eff * (car.speed >= 0 ? 1 : -1)
        }
        const nx = car.x + Math.cos(car.angle) * car.speed * dt
        const ny = car.y + Math.sin(car.angle) * car.speed * dt
        if (!isBlocked(world, nx, ny)) {
          car.x = nx
          car.y = ny
        } else {
          car.speed *= -0.3
        }

        // coins
        for (const c of world.coins) {
          if (c.collected) continue
          if ((c.x - car.x) ** 2 + (c.y - car.y) ** 2 < 30 * 30) {
            c.collected = true
            setCoins((v) => v + 10)
            spawnFx(s, c.x, c.y, '+10', '#ffcf3f', 6)
            playCoin()
          }
        }

        // station proximity
        let best = null
        let bestD = Infinity
        for (const st of stations) {
          const d = (st.pos.x - car.x) ** 2 + (st.pos.y - car.y) ** 2
          if (d < bestD) {
            bestD = d
            best = st
          }
        }
        const within = bestD < 96 * 96
        const newNearbyId = within ? best.id : null
        if (newNearbyId !== s.nearbyId) {
          s.nearbyId = newNearbyId
          setNearby(within ? best : null)
        }
        // auto-open when nearly stopped on an unvisited station
        if (within && !s.visited.has(best.id) && Math.abs(car.speed) < 0.7) {
          apiRef.current.openStation(best)
        }
        if (s.interact && within) {
          apiRef.current.openStation(best)
        }
        s.interact = false
      }

      // camera follow
      const tcx = clamp(car.x - viewW / 2, 0, Math.max(0, world.w - viewW))
      const tcy = clamp(car.y - viewH / 2, 0, Math.max(0, world.h - viewH))
      s.cam.x += (tcx - s.cam.x) * Math.min(1, 0.12 * dt)
      s.cam.y += (tcy - s.cam.y) * Math.min(1, 0.12 * dt)

      // particles
      for (const p of s.particles) {
        p.life -= dt
        p.x += p.vx * dt
        p.y += p.vy * dt
        if (!p.text) p.vy += 0.12 * dt
        else p.vy *= Math.pow(0.96, dt)
      }
      s.particles = s.particles.filter((p) => p.life > 0)

      // ---- render ----
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, cssW, cssH)
      ctx.save()
      ctx.scale(ZOOM, ZOOM)
      ctx.translate(-s.cam.x, -s.cam.y)

      const pad = 140
      const view = {
        x0: s.cam.x - pad,
        y0: s.cam.y - pad,
        x1: s.cam.x + viewW + pad,
        y1: s.cam.y + viewH + pad,
      }
      const vis = (x, y, m = 160) =>
        x > view.x0 - m && x < view.x1 + m && y > view.y0 - m && y < view.y1 + m

      drawGround(ctx, view)
      for (const p of world.ponds) if (vis(p.x, p.y, p.rx + 40)) drawPond(ctx, p, s.t)
      drawRoad(ctx, world)
      for (const d of world.decals) if (vis(d.x, d.y, 30)) drawDecal(ctx, d)
      for (const c of world.coins) if (!c.collected && vis(c.x, c.y, 30)) drawCoin(ctx, c, s.t)
      for (const h of world.houses) if (vis(h.x, h.y, 120)) drawHouse(ctx, h)
      for (const tr of world.trees) if (vis(tr.x, tr.y, 80)) drawTree(ctx, tr, s.t)
      for (const st of stations) if (vis(st.pos.x, st.pos.y, 220)) drawStation(ctx, st, s.visited.has(st.id), s.t, s.nearbyId === st.id)
      for (const p of s.particles) drawParticle(ctx, p)
      drawCar(ctx, car, s.t)

      ctx.restore()
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  // touch controls → keys
  const setKey = useCallback((k, v) => {
    if (stateRef.current) stateRef.current.keys[k] = v
  }, [])
  const touchInteract = useCallback(() => {
    if (pausedRef.current) closeStation()
    else stateRef.current.interact = true
  }, [closeStation])

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#57bd60]">
      <canvas ref={canvasRef} className="absolute inset-0" />

      <HUD
        coins={coins}
        visited={visited.length}
        total={TOTAL_STATIONS}
        muted={muted}
        onToggleMute={() => {
          setAudioMuted(!muted)
          setMuted((x) => !x)
        }}
        onExit={onExit}
        showLog={showLog}
        onToggleLog={() => setShowLog((x) => !x)}
        visitedSet={visited}
      />

      <MiniMap stateRef={stateRef} visited={visited} />

      {/* interaction prompt */}
      {nearby && !active && !completed && (
        <div className="pointer-events-none absolute bottom-28 left-1/2 z-20 -translate-x-1/2 sm:bottom-10">
          <div className="animate-bob rounded-2xl border-2 border-gold/70 bg-night-800/90 px-5 py-3 text-center shadow-card backdrop-blur">
            <div className="font-display text-lg font-bold text-gold">{nearby.npc}</div>
            <div className="text-xs text-white/70">{nearby.npcRole} · {nearby.place}</div>
            <div className="mt-1.5 text-sm font-semibold text-white">
              Press <kbd className="rounded bg-white/15 px-1.5">E</kbd> / tap{' '}
              <span className="text-gold">●</span> to talk
              {visited.includes(nearby.id) && <span className="text-mint"> ✓ visited</span>}
            </div>
          </div>
        </div>
      )}

      <TouchControls onKey={setKey} onInteract={touchInteract} />

      <DialogCard station={active} onClose={closeStation} />

      {completed && (
        <CompletionScreen
          coins={coins}
          onReplay={onExit}
          onClose={() => setCompleted(false)}
        />
      )}
    </div>
  )
}

function spawnFx(s, x, y, text, color, count) {
  s.particles.push({ x, y: y - 6, vx: 0, vy: -0.9, life: 60, maxLife: 60, text, color })
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2
    const sp = 1 + Math.random() * 3
    s.particles.push({
      x,
      y,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp - 1,
      r: 2 + Math.random() * 2.5,
      life: 30 + Math.random() * 20,
      maxLife: 50,
      color,
    })
  }
}
