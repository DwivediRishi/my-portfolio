import { stations, WORLD } from '../data/journey.js'

// deterministic RNG so the village looks the same every load
function mulberry32(a) {
  return function () {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// Catmull-Rom spline → dense polyline through the station waypoints
function smoothPath(points, perSeg = 26) {
  const pts = [points[0], ...points, points[points.length - 1]]
  const out = []
  for (let i = 1; i < pts.length - 2; i++) {
    const p0 = pts[i - 1]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[i + 2]
    for (let t = 0; t < perSeg; t++) {
      const s = t / perSeg
      const s2 = s * s
      const s3 = s2 * s
      out.push({
        x: 0.5 * (2 * p1.x + (-p0.x + p2.x) * s + (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * s2 + (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * s3),
        y: 0.5 * (2 * p1.y + (-p0.y + p2.y) * s + (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * s2 + (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * s3),
      })
    }
  }
  out.push(points[points.length - 1])
  return out
}

function distToPath(x, y, path, step = 2) {
  let min = Infinity
  for (let i = 0; i < path.length; i += step) {
    const dx = path[i].x - x
    const dy = path[i].y - y
    const d = dx * dx + dy * dy
    if (d < min) min = d
  }
  return Math.sqrt(min)
}

export function buildWorld() {
  const rng = mulberry32(20260626)
  const waypoints = stations.map((s) => ({ x: s.pos.x, y: s.pos.y }))
  const roadPath = smoothPath(waypoints)

  const stationCenters = stations.map((s) => s.pos)
  const nearStation = (x, y, r) => stationCenters.some((c) => Math.hypot(c.x - x, c.y - y) < r)

  // ---- ground coins sprinkled along the road, between stations ----
  const coins = []
  let cid = 0
  for (let i = 10; i < roadPath.length - 10; i += 6) {
    const p = roadPath[i]
    if (nearStation(p.x, p.y, 150)) continue
    // alternate slight side offset for a playful zig-zag
    const prev = roadPath[i - 2]
    const ang = Math.atan2(p.y - prev.y, p.x - prev.x) + Math.PI / 2
    const off = (cid % 2 === 0 ? 1 : -1) * 18
    coins.push({ id: cid++, x: p.x + Math.cos(ang) * off, y: p.y + Math.sin(ang) * off, collected: false })
  }

  // ---- ponds (blocking) placed off the road ----
  const ponds = []
  const pondTries = [
    { x: 1750, y: 350, rx: 230, ry: 150 },
    { x: 700, y: 1950, rx: 200, ry: 130 },
    { x: 3150, y: 1750, rx: 240, ry: 150 },
    { x: 2650, y: 1700, rx: 180, ry: 120 },
  ]
  for (const p of pondTries) {
    if (distToPath(p.x, p.y, roadPath) > p.rx + 80) ponds.push(p)
  }

  const inPond = (x, y, pad = 0) =>
    ponds.some((p) => ((x - p.x) ** 2) / (p.rx + pad) ** 2 + ((y - p.y) ** 2) / (p.ry + pad) ** 2 < 1)

  // ---- filler houses on the grass (decorative) ----
  const houses = []
  const palettes = ['#e2574c', '#d98a3a', '#5b8def', '#7c5cd6', '#3aa66b', '#d65a9a']
  for (let i = 0; i < 16; i++) {
    let tries = 0
    while (tries++ < 30) {
      const x = 200 + rng() * (WORLD.w - 400)
      const y = 160 + rng() * (WORLD.h - 320)
      if (distToPath(x, y, roadPath) < 230) continue
      if (nearStation(x, y, 320)) continue
      if (inPond(x, y, 60)) continue
      if (houses.some((h) => Math.hypot(h.x - x, h.y - y) < 260)) continue
      houses.push({
        x,
        y,
        w: 86 + Math.floor(rng() * 50),
        h: 70 + Math.floor(rng() * 36),
        roof: palettes[Math.floor(rng() * palettes.length)],
      })
      break
    }
  }

  // ---- trees (decorative, non-blocking) ----
  const trees = []
  for (let i = 0; i < 200; i++) {
    const x = 80 + rng() * (WORLD.w - 160)
    const y = 100 + rng() * (WORLD.h - 200)
    if (distToPath(x, y, roadPath) < 110) continue
    if (nearStation(x, y, 180)) continue
    if (inPond(x, y, 30)) continue
    if (houses.some((h) => Math.abs(h.x - x) < h.w && Math.abs(h.y - y) < h.h)) continue
    trees.push({ x, y, s: 0.7 + rng() * 0.7, kind: rng() > 0.78 ? 'pine' : 'round', sway: rng() * Math.PI * 2 })
  }

  // ---- small decals: flowers, bushes, rocks (decorative) ----
  const decals = []
  for (let i = 0; i < 260; i++) {
    const x = 60 + rng() * (WORLD.w - 120)
    const y = 80 + rng() * (WORLD.h - 160)
    if (distToPath(x, y, roadPath) < 64) continue
    if (inPond(x, y, 20)) continue
    const r = rng()
    decals.push({
      x,
      y,
      type: r > 0.62 ? 'flower' : r > 0.34 ? 'bush' : 'rock',
      c: ['#ff6b9d', '#ffd84d', '#ff8fb0', '#c084fc', '#ffffff'][Math.floor(rng() * 5)],
      s: 0.7 + rng() * 0.6,
    })
  }

  return {
    ...WORLD,
    waypoints,
    roadPath,
    coins,
    ponds,
    houses,
    trees,
    decals,
    start: { x: stations[0].pos.x, y: stations[0].pos.y + 70 },
  }
}

export function isBlocked(world, x, y) {
  if (x < 40 || y < 40 || x > world.w - 40 || y > world.h - 40) return true
  for (const p of world.ponds) {
    if (((x - p.x) ** 2) / (p.rx - 10) ** 2 + ((y - p.y) ** 2) / (p.ry - 10) ** 2 < 1) return true
  }
  return false
}

export function onRoad(world, x, y) {
  // cheap-ish check: distance to road path < road half width
  let min = Infinity
  const path = world.roadPath
  for (let i = 0; i < path.length; i += 2) {
    const d = (path[i].x - x) ** 2 + (path[i].y - y) ** 2
    if (d < min) min = d
  }
  return min < 70 * 70
}
