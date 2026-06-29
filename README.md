# 🚗 Rishi's Journey — An Interactive Portfolio Game

A playable, top-down driving game that **is** the portfolio of **Rishi Dwivedi · AI Automation Consultant**.

Drive a car through a hand-drawn village. Every checkpoint has a character who tells one chapter of Rishi's story — college, certifications, jobs, projects and skills. Roll up to them and the full information unfolds in a dialog. Collect ★ coins along the road and at each person, and fill the journey bar to **100%**.

## 🎮 How to play

| Action | Keys |
| --- | --- |
| Drive | `W A S D` or Arrow keys |
| Talk to a person | `E` / `Space` (or just stop next to them) |
| Close a dialog | `Esc` / `E` |
| Sound, Quest Log, Menu | top-right buttons |

On phones/tablets, an on-screen **D-pad + TALK button** appear automatically.

## ✨ Features

- **Real 2D driving** — arcade car physics with momentum, steering, headlights and a camera that follows you across a 4200×2200 open village.
- **9 story checkpoints** — Home → University → Certifications → Chitlangia → Techorva → Tayana (current) → Projects → Skills → Contact, laid out in chronological order along the road.
- **NPC dialogues** — each character speaks with a typewriter effect, then shows a rich, themed info card (stats, bullets, tags, project cards, skill groups, live contact buttons).
- **Coin / points system** — sprinkled ★ coins on the road (+10) plus a big reward for meeting each person; an animated HUD counter and a journey progress bar.
- **Quest Log** — a checklist of all chapters with ✓ as you discover them.
- **Live minimap** — see the whole village, every checkpoint, and your car in real time.
- **Procedurally drawn world** — grass, winding roads, ponds, houses, trees, flowers, a checkered finish flag — all rendered on `<canvas>`, **no image assets**.
- **Sound** — procedural Web Audio coin pickups, chimes and a victory fanfare (mutable).
- **Victory screen** — confetti, your final coin score and a "Hire Rishi" call-to-action when you complete 100%.

## 🧱 Tech stack

- **React 18 + Vite 5** — app shell & UI overlays
- **HTML5 Canvas** — the game world & render loop (`requestAnimationFrame`)
- **Framer Motion** — menus, dialogs & HUD animation
- **Tailwind CSS 3** — styling
- **Web Audio API** — procedural sound effects

No game engine, no 3D library, no sprite assets — it's a lightweight ~100 KB gzip bundle.

## 🚀 Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview the build
```

## 🗂️ Project structure

```
src/
├─ App.jsx                       # menu ↔ game
├─ data/journey.js              # ALL content — stations, dialogue & details
├─ game/
│  ├─ Game.jsx                  # canvas, game loop, physics, input, state
│  ├─ world.js                  # builds the road, scatters coins & decorations
│  ├─ draw.js                   # all canvas drawing (car, NPCs, village…)
│  └─ audio.js                  # procedural sound effects
└─ components/
   ├─ StartScreen.jsx           # title / play menu
   ├─ HUD.jsx                   # coins, progress, quest log, buttons
   ├─ DialogCard.jsx            # NPC dialogue + chapter details
   ├─ MiniMap.jsx               # live village map
   ├─ TouchControls.jsx         # mobile D-pad + interact
   └─ CompletionScreen.jsx      # victory + confetti
```

## ✏️ Customising

All of Rishi's content lives in [`src/data/journey.js`](src/data/journey.js) — each station's position, NPC, dialogue lines and detail blocks. Edit those objects to change the story; the world, road, minimap and quest log all update automatically.

---

Built with React + HTML5 Canvas. Drive safe. 🏁
