// ============================================================================
//  Canvas drawing helpers — everything is drawn procedurally (no image assets)
//  All functions draw in WORLD coordinates; the caller applies the camera.
// ============================================================================

function rr(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2)
  ctx.beginPath()
  ctx.moveTo(x + rad, y)
  ctx.arcTo(x + w, y, x + w, y + h, rad)
  ctx.arcTo(x + w, y + h, x, y + h, rad)
  ctx.arcTo(x, y + h, x, y, rad)
  ctx.arcTo(x, y, x + w, y, rad)
  ctx.closePath()
}

// ---------- GROUND ----------
export function drawGround(ctx, view) {
  ctx.fillStyle = '#57bd60'
  ctx.fillRect(view.x0, view.y0, view.x1 - view.x0, view.y1 - view.y0)
  const T = 84
  const gx0 = Math.floor(view.x0 / T)
  const gx1 = Math.ceil(view.x1 / T)
  const gy0 = Math.floor(view.y0 / T)
  const gy1 = Math.ceil(view.y1 / T)
  for (let gx = gx0; gx <= gx1; gx++) {
    for (let gy = gy0; gy <= gy1; gy++) {
      if ((gx + gy) % 2 === 0) {
        ctx.fillStyle = '#61c869'
        ctx.fillRect(gx * T, gy * T, T, T)
      }
    }
  }
}

// ---------- ROAD ----------
export function drawRoad(ctx, world) {
  const path = world.roadPath
  ctx.lineJoin = 'round'
  ctx.lineCap = 'round'
  // curb / shoulder
  ctx.strokeStyle = '#465a7e'
  ctx.lineWidth = 132
  stroke(ctx, path)
  // asphalt
  ctx.strokeStyle = '#6c7a99'
  ctx.lineWidth = 118
  stroke(ctx, path)
  // lighter top
  ctx.strokeStyle = '#7c8aa8'
  ctx.lineWidth = 104
  stroke(ctx, path)
  // dashed center line
  ctx.save()
  ctx.setLineDash([26, 26])
  ctx.strokeStyle = 'rgba(255,255,255,0.7)'
  ctx.lineWidth = 5
  stroke(ctx, path)
  ctx.restore()
}

function stroke(ctx, path) {
  ctx.beginPath()
  ctx.moveTo(path[0].x, path[0].y)
  for (let i = 1; i < path.length; i++) ctx.lineTo(path[i].x, path[i].y)
  ctx.stroke()
}

// ---------- POND ----------
export function drawPond(ctx, p, t) {
  ctx.fillStyle = '#3a8fd0'
  ctx.beginPath()
  ctx.ellipse(p.x, p.y, p.rx, p.ry, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = '#56a8e6'
  ctx.beginPath()
  ctx.ellipse(p.x, p.y - 6, p.rx * 0.84, p.ry * 0.8, 0, 0, Math.PI * 2)
  ctx.fill()
  // shimmer
  ctx.strokeStyle = 'rgba(255,255,255,0.5)'
  ctx.lineWidth = 3
  for (let i = 0; i < 3; i++) {
    const yy = p.y - p.ry * 0.3 + i * 16 + Math.sin(t * 2 + i) * 3
    ctx.beginPath()
    ctx.moveTo(p.x - 40 + Math.sin(t + i) * 8, yy)
    ctx.lineTo(p.x + 30 + Math.cos(t + i) * 8, yy)
    ctx.stroke()
  }
}

// ---------- HOUSE ----------
export function drawHouse(ctx, h) {
  ctx.fillStyle = 'rgba(0,0,0,0.18)'
  ctx.beginPath()
  ctx.ellipse(h.x, h.y + h.h / 2 + 6, h.w * 0.6, 14, 0, 0, Math.PI * 2)
  ctx.fill()
  // wall
  ctx.fillStyle = '#f3ead7'
  rr(ctx, h.x - h.w / 2, h.y - h.h / 2, h.w, h.h, 8)
  ctx.fill()
  // roof
  ctx.fillStyle = h.roof
  ctx.beginPath()
  ctx.moveTo(h.x - h.w / 2 - 10, h.y - h.h / 2 + 6)
  ctx.lineTo(h.x, h.y - h.h / 2 - 30)
  ctx.lineTo(h.x + h.w / 2 + 10, h.y - h.h / 2 + 6)
  ctx.closePath()
  ctx.fill()
  // door
  ctx.fillStyle = '#9a6b3f'
  rr(ctx, h.x - 10, h.y + h.h / 2 - 26, 20, 26, 5)
  ctx.fill()
  // windows
  ctx.fillStyle = '#8fd4ff'
  rr(ctx, h.x - h.w / 2 + 10, h.y - 8, 16, 16, 3)
  ctx.fill()
  rr(ctx, h.x + h.w / 2 - 26, h.y - 8, 16, 16, 3)
  ctx.fill()
}

// ---------- TREE ----------
export function drawTree(ctx, tr, t) {
  const sway = Math.sin(t * 1.4 + tr.sway) * 3 * tr.s
  ctx.fillStyle = 'rgba(0,0,0,0.18)'
  ctx.beginPath()
  ctx.ellipse(tr.x, tr.y + 24 * tr.s, 24 * tr.s, 9 * tr.s, 0, 0, Math.PI * 2)
  ctx.fill()
  // trunk
  ctx.fillStyle = '#8a5a2b'
  rr(ctx, tr.x - 5 * tr.s, tr.y - 6 * tr.s, 10 * tr.s, 30 * tr.s, 4)
  ctx.fill()
  if (tr.kind === 'pine') {
    ctx.fillStyle = '#2f9e57'
    for (let i = 0; i < 3; i++) {
      const yy = tr.y - 6 * tr.s - i * 22 * tr.s
      const ww = (40 - i * 9) * tr.s
      ctx.beginPath()
      ctx.moveTo(tr.x - ww + sway, yy)
      ctx.lineTo(tr.x + sway, yy - 34 * tr.s)
      ctx.lineTo(tr.x + ww + sway, yy)
      ctx.closePath()
      ctx.fill()
    }
  } else {
    ctx.fillStyle = '#2fa15a'
    blob(ctx, tr.x - 18 * tr.s + sway, tr.y - 34 * tr.s, 30 * tr.s)
    blob(ctx, tr.x + 16 * tr.s + sway, tr.y - 32 * tr.s, 26 * tr.s)
    ctx.fillStyle = '#37b566'
    blob(ctx, tr.x - 2 * tr.s + sway, tr.y - 48 * tr.s, 30 * tr.s)
    ctx.fillStyle = 'rgba(255,255,255,0.16)'
    blob(ctx, tr.x - 10 * tr.s + sway, tr.y - 54 * tr.s, 13 * tr.s)
  }
}
function blob(ctx, x, y, r) {
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.fill()
}

// ---------- DECALS ----------
export function drawDecal(ctx, d) {
  if (d.type === 'flower') {
    ctx.fillStyle = '#3aa15a'
    ctx.fillRect(d.x - 1, d.y, 2, 8 * d.s)
    ctx.fillStyle = d.c
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2
      ctx.beginPath()
      ctx.arc(d.x + Math.cos(a) * 4 * d.s, d.y + Math.sin(a) * 4 * d.s, 2.6 * d.s, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.fillStyle = '#ffd84d'
    ctx.beginPath()
    ctx.arc(d.x, d.y, 2.2 * d.s, 0, Math.PI * 2)
    ctx.fill()
  } else if (d.type === 'bush') {
    ctx.fillStyle = '#2f9e57'
    blob(ctx, d.x - 6 * d.s, d.y, 9 * d.s)
    blob(ctx, d.x + 6 * d.s, d.y, 9 * d.s)
    blob(ctx, d.x, d.y - 5 * d.s, 11 * d.s)
  } else {
    ctx.fillStyle = '#9aa3b2'
    blob(ctx, d.x, d.y, 7 * d.s)
    ctx.fillStyle = '#b6bfce'
    blob(ctx, d.x - 2 * d.s, d.y - 2 * d.s, 4 * d.s)
  }
}

// ---------- COIN ----------
export function drawCoin(ctx, coin, t) {
  const bob = Math.sin(t * 3 + coin.id) * 3
  const sx = Math.abs(Math.cos(t * 3 + coin.id)) * 0.85 + 0.15 // fake 3D spin
  const x = coin.x
  const y = coin.y + bob
  ctx.fillStyle = 'rgba(0,0,0,0.18)'
  ctx.beginPath()
  ctx.ellipse(coin.x, coin.y + 12, 9, 3.5, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(sx, 1)
  ctx.fillStyle = '#f0a91e'
  ctx.beginPath()
  ctx.arc(0, 0, 12, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = '#ffcf3f'
  ctx.beginPath()
  ctx.arc(0, 0, 9.5, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = '#f0a91e'
  ctx.font = 'bold 12px "Baloo 2", sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText('★', 0, 1)
  ctx.restore()
}

// ---------- NPC (little person) ----------
function drawPerson(ctx, x, y, color, t, seed = 0) {
  const bob = Math.sin(t * 2.2 + seed) * 2.5
  const yy = y + bob
  ctx.fillStyle = 'rgba(0,0,0,0.2)'
  ctx.beginPath()
  ctx.ellipse(x, y + 22, 16, 5.5, 0, 0, Math.PI * 2)
  ctx.fill()
  // legs
  ctx.fillStyle = '#3a4458'
  rr(ctx, x - 8, yy + 8, 6, 14, 3)
  ctx.fill()
  rr(ctx, x + 2, yy + 8, 6, 14, 3)
  ctx.fill()
  // body
  ctx.fillStyle = color
  rr(ctx, x - 12, yy - 8, 24, 22, 9)
  ctx.fill()
  // arms
  ctx.fillStyle = color
  rr(ctx, x - 15, yy - 5, 6, 16, 3)
  ctx.fill()
  rr(ctx, x + 9, yy - 5, 6, 16, 3)
  ctx.fill()
  // head
  ctx.fillStyle = '#f1c8a2'
  ctx.beginPath()
  ctx.arc(x, yy - 18, 11, 0, Math.PI * 2)
  ctx.fill()
  // hair
  ctx.fillStyle = '#33271b'
  ctx.beginPath()
  ctx.arc(x, yy - 21, 11, Math.PI, 0)
  ctx.fill()
  ctx.fillRect(x - 11, yy - 21, 22, 4)
  // eyes
  ctx.fillStyle = '#2a2118'
  ctx.beginPath()
  ctx.arc(x - 4, yy - 17, 1.6, 0, Math.PI * 2)
  ctx.arc(x + 4, yy - 17, 1.6, 0, Math.PI * 2)
  ctx.fill()
}

// ---------- STATION (platform + building + npc + marker) ----------
export function drawStation(ctx, st, visited, t, nearby) {
  const { x, y } = st.pos
  // platform
  ctx.fillStyle = 'rgba(0,0,0,0.12)'
  ctx.beginPath()
  ctx.ellipse(x, y + 8, 74, 30, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = '#c9d2e6'
  ctx.beginPath()
  ctx.ellipse(x, y, 70, 28, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = '#dde4f2'
  ctx.beginPath()
  ctx.ellipse(x, y - 2, 60, 23, 0, 0, Math.PI * 2)
  ctx.fill()
  // colored ring
  ctx.strokeStyle = st.color
  ctx.lineWidth = 4
  ctx.beginPath()
  ctx.ellipse(x, y, 66, 26, 0, 0, Math.PI * 2)
  ctx.stroke()

  // glow ring when not visited (or pulsing when nearby)
  if (!visited) {
    const pulse = 0.5 + Math.sin(t * 4) * 0.5
    ctx.strokeStyle = st.color
    ctx.globalAlpha = 0.25 + pulse * 0.4
    ctx.lineWidth = 3 + pulse * 4
    ctx.beginPath()
    ctx.ellipse(x, y, 80 + pulse * 8, 32 + pulse * 4, 0, 0, Math.PI * 2)
    ctx.stroke()
    ctx.globalAlpha = 1
  }

  // building behind the platform
  const bx = x
  const by = y - 96
  drawStationBuilding(ctx, bx, by, st)

  // npc on the platform
  drawPerson(ctx, x, y - 8, st.color, t, st.chapter)

  // finish flag for last, start sign for first
  if (st.id === 'contact') drawFlag(ctx, x + 56, y - 6, t)

  // floating marker bubble with emoji icon
  const mb = Math.sin(t * 2 + st.chapter) * 4
  const my = y - 64 + mb
  ctx.fillStyle = 'rgba(0,0,0,0.18)'
  rr(ctx, x - 19, my - 19, 38, 38, 12)
  ctx.fill()
  ctx.fillStyle = visited ? '#2c3a55' : '#0e1630'
  rr(ctx, x - 18, my - 20, 36, 36, 11)
  ctx.fill()
  ctx.strokeStyle = visited ? '#36e0b0' : st.color
  ctx.lineWidth = 2.5
  rr(ctx, x - 18, my - 20, 36, 36, 11)
  ctx.stroke()
  ctx.font = '22px "Baloo 2", sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(st.icon, x, my - 1)
  // pointer
  ctx.fillStyle = visited ? '#2c3a55' : '#0e1630'
  ctx.beginPath()
  ctx.moveTo(x - 6, my + 15)
  ctx.lineTo(x + 6, my + 15)
  ctx.lineTo(x, my + 23)
  ctx.closePath()
  ctx.fill()

  // status badge
  if (visited) {
    ctx.fillStyle = '#36e0b0'
    ctx.beginPath()
    ctx.arc(x + 16, my - 18, 9, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = '#0e1630'
    ctx.lineWidth = 2.5
    ctx.beginPath()
    ctx.moveTo(x + 12, my - 18)
    ctx.lineTo(x + 15, my - 15)
    ctx.lineTo(x + 20, my - 21)
    ctx.stroke()
  } else {
    ctx.fillStyle = '#ffcf3f'
    ctx.beginPath()
    ctx.arc(x + 16, my - 18, 9, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#0e1630'
    ctx.font = 'bold 13px "Baloo 2", sans-serif'
    ctx.fillText('!', x + 16, my - 17)
  }

  // name sign under platform
  drawSign(ctx, x, y + 40, st.place, st.color)
}

function drawStationBuilding(ctx, x, y, st) {
  const w = 120
  const h = 86
  ctx.fillStyle = 'rgba(0,0,0,0.16)'
  ctx.beginPath()
  ctx.ellipse(x, y + h / 2 + 8, w * 0.55, 16, 0, 0, Math.PI * 2)
  ctx.fill()
  // wall
  ctx.fillStyle = '#f6efe0'
  rr(ctx, x - w / 2, y - h / 2, w, h, 10)
  ctx.fill()
  // colored band
  ctx.fillStyle = st.color
  rr(ctx, x - w / 2, y - h / 2, w, 22, 10)
  ctx.fill()
  ctx.fillRect(x - w / 2, y - h / 2 + 12, w, 10)
  // roof
  ctx.fillStyle = st.color
  ctx.beginPath()
  ctx.moveTo(x - w / 2 - 12, y - h / 2 + 4)
  ctx.lineTo(x, y - h / 2 - 34)
  ctx.lineTo(x + w / 2 + 12, y - h / 2 + 4)
  ctx.closePath()
  ctx.fill()
  ctx.fillStyle = 'rgba(255,255,255,0.18)'
  ctx.beginPath()
  ctx.moveTo(x - w / 2 - 12, y - h / 2 + 4)
  ctx.lineTo(x, y - h / 2 - 34)
  ctx.lineTo(x - 6, y - h / 2 - 30)
  ctx.lineTo(x - w / 2 + 2, y - h / 2 + 4)
  ctx.closePath()
  ctx.fill()
  // windows + door
  ctx.fillStyle = '#8fd4ff'
  rr(ctx, x - 38, y - 6, 22, 22, 4)
  ctx.fill()
  rr(ctx, x + 16, y - 6, 22, 22, 4)
  ctx.fill()
  ctx.fillStyle = '#a9743f'
  rr(ctx, x - 13, y + 6, 26, 32, 5)
  ctx.fill()
  // chapter pill
  ctx.fillStyle = '#0e1630'
  const label = `Chapter ${st.chapter}`
  ctx.font = 'bold 13px "Baloo 2", sans-serif'
  const tw = ctx.measureText(label).width
  rr(ctx, x - tw / 2 - 10, y - h / 2 - 60, tw + 20, 22, 11)
  ctx.fill()
  ctx.fillStyle = '#ffcf3f'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(label, x, y - h / 2 - 48)
}

function drawSign(ctx, x, y, text, color) {
  ctx.font = 'bold 14px "Baloo 2", sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  const tw = Math.min(ctx.measureText(text).width, 220)
  const w = tw + 26
  // posts
  ctx.fillStyle = '#7a5430'
  ctx.fillRect(x - w / 2 + 8, y + 4, 5, 16)
  ctx.fillRect(x + w / 2 - 13, y + 4, 5, 16)
  // board
  ctx.fillStyle = '#0e1630'
  rr(ctx, x - w / 2, y - 14, w, 26, 8)
  ctx.fill()
  ctx.strokeStyle = color
  ctx.lineWidth = 2.5
  rr(ctx, x - w / 2, y - 14, w, 26, 8)
  ctx.stroke()
  ctx.fillStyle = '#eaf0ff'
  let t = text
  while (ctx.measureText(t).width > 210 && t.length > 4) t = t.slice(0, -2)
  if (t !== text) t = t.slice(0, -1) + '…'
  ctx.fillText(t, x, y)
}

function drawFlag(ctx, x, y, t) {
  ctx.strokeStyle = '#d6dcec'
  ctx.lineWidth = 4
  ctx.beginPath()
  ctx.moveTo(x, y + 16)
  ctx.lineTo(x, y - 54)
  ctx.stroke()
  const fw = 34
  const fh = 24
  const wave = Math.sin(t * 4) * 3
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 4; c++) {
      ctx.fillStyle = (r + c) % 2 === 0 ? '#0e1630' : '#ffffff'
      ctx.fillRect(x + c * (fw / 4), y - 54 + r * (fh / 3) + (c * wave) / 4, fw / 4, fh / 3)
    }
  }
}

// ---------- CAR (top-down) ----------
export function drawCar(ctx, car, t) {
  ctx.save()
  ctx.translate(car.x, car.y)
  // shadow
  ctx.fillStyle = 'rgba(0,0,0,0.25)'
  ctx.beginPath()
  ctx.ellipse(4, 8, 30, 16, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.rotate(car.angle)

  const L = 56
  const W = 30
  // headlight glow
  const moving = Math.abs(car.speed) > 0.4
  if (moving) {
    const grad = ctx.createRadialGradient(L / 2 + 30, 0, 4, L / 2 + 30, 0, 70)
    grad.addColorStop(0, 'rgba(255,240,180,0.35)')
    grad.addColorStop(1, 'rgba(255,240,180,0)')
    ctx.fillStyle = grad
    ctx.beginPath()
    ctx.moveTo(L / 2, -W / 2)
    ctx.lineTo(L / 2 + 80, -W)
    ctx.lineTo(L / 2 + 80, W)
    ctx.lineTo(L / 2, W / 2)
    ctx.closePath()
    ctx.fill()
  }
  // wheels
  ctx.fillStyle = '#1b2233'
  rr(ctx, -L / 2 + 6, -W / 2 - 5, 15, 8, 3)
  ctx.fill()
  rr(ctx, -L / 2 + 6, W / 2 - 3, 15, 8, 3)
  ctx.fill()
  rr(ctx, L / 2 - 20, -W / 2 - 5, 15, 8, 3)
  ctx.fill()
  rr(ctx, L / 2 - 20, W / 2 - 3, 15, 8, 3)
  ctx.fill()
  // body
  ctx.fillStyle = '#ff5a4d'
  rr(ctx, -L / 2, -W / 2, L, W, 12)
  ctx.fill()
  ctx.strokeStyle = '#c8362b'
  ctx.lineWidth = 2
  rr(ctx, -L / 2, -W / 2, L, W, 12)
  ctx.stroke()
  // hood highlight
  ctx.fillStyle = '#ff7a6f'
  rr(ctx, -L / 2 + 4, -W / 2 + 3, L - 8, 7, 5)
  ctx.fill()
  // windshield + roof
  ctx.fillStyle = '#bfe6ff'
  rr(ctx, -2, -W / 2 + 4, 16, W - 8, 5)
  ctx.fill()
  ctx.fillStyle = '#d7f0ff'
  rr(ctx, 2, -W / 2 + 4, 6, W - 8, 3)
  ctx.fill()
  // roof
  ctx.fillStyle = '#e8483c'
  rr(ctx, -16, -W / 2 + 5, 18, W - 10, 6)
  ctx.fill()
  // headlights
  ctx.fillStyle = '#fff3b0'
  rr(ctx, L / 2 - 5, -W / 2 + 3, 4, 6, 2)
  ctx.fill()
  rr(ctx, L / 2 - 5, W / 2 - 9, 4, 6, 2)
  ctx.fill()
  // tail lights
  ctx.fillStyle = '#ff2d2d'
  rr(ctx, -L / 2 + 1, -W / 2 + 3, 3, 6, 2)
  ctx.fill()
  rr(ctx, -L / 2 + 1, W / 2 - 9, 3, 6, 2)
  ctx.fill()
  ctx.restore()
}

// ---------- PARTICLES + FLOATING TEXT ----------
export function drawParticle(ctx, p) {
  ctx.globalAlpha = Math.max(0, p.life / p.maxLife)
  if (p.text) {
    ctx.fillStyle = p.color
    ctx.font = 'bold 18px "Baloo 2", sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(p.text, p.x, p.y)
  } else {
    ctx.fillStyle = p.color
    ctx.beginPath()
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.globalAlpha = 1
}
