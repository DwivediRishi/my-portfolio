import { useState, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import StartScreen from './components/StartScreen.jsx'
import Game from './game/Game.jsx'
import { initAudio } from './game/audio.js'

export default function App() {
  const [phase, setPhase] = useState('menu') // 'menu' | 'play'
  const [runId, setRunId] = useState(0)

  const start = useCallback(() => {
    initAudio() // unlock audio on the user gesture
    setRunId((r) => r + 1)
    setPhase('play')
  }, [])
  const exit = useCallback(() => setPhase('menu'), [])

  return (
    <div className="h-full w-full overflow-hidden">
      <AnimatePresence mode="wait">
        {phase === 'menu' ? (
          <motion.div
            key="menu"
            className="h-full w-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <StartScreen onStart={start} />
          </motion.div>
        ) : (
          <motion.div
            key={`play-${runId}`}
            className="h-full w-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Game onExit={exit} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
