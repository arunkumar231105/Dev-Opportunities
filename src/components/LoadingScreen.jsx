import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const STAGES = [
  { pct: 20,  label: 'Initializing...' },
  { pct: 50,  label: 'Loading community...' },
  { pct: 75,  label: 'Almost there...' },
  { pct: 100, label: 'Welcome!' },
]

export default function LoadingScreen() {
  const [stageIdx, setStageIdx] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const timings = [0, 400, 900, 1700]
    const timers = timings.map((t, i) =>
      setTimeout(() => {
        setStageIdx(i)
        setProgress(STAGES[i].pct)
      }, t),
    )
    return () => timers.forEach(clearTimeout)
  }, [])

  const stage = STAGES[stageIdx]

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 50%, #e0f2fe 100%)',
      }}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
    >
      {/* Ambient blobs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-blue-300/25 blur-3xl pointer-events-none"
        animate={{ scale: [1, 1.3, 1], x: [0, 30, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-cyan-300/20 blur-3xl pointer-events-none"
        animate={{ scale: [1, 1.2, 1], x: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />

      {/* Logo */}
      <motion.div
        className="relative mb-10"
        initial={{ scale: 0, rotate: -180, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 220, damping: 22, duration: 0.9 }}
      >
        {/* Pulse rings */}
        {[1, 2, 3].map((i) => (
          <motion.div
            key={i}
            className="absolute inset-0 rounded-2xl border-2 border-blue-400/30"
            animate={{ scale: [1, 1.5 + i * 0.2], opacity: [0.5, 0] }}
            transition={{
              duration: 2.2,
              delay: i * 0.35,
              repeat: Infinity,
              ease: 'easeOut',
            }}
          />
        ))}

        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-2xl glow">
          <motion.span
            className="text-white font-black text-3xl"
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            D
          </motion.span>
        </div>

        {/* Orbiting dot */}
        <motion.div
          className="absolute w-4 h-4 rounded-full bg-green-400 border-2 border-white shadow-md"
          style={{ top: -4, right: -4, originX: '-10px', originY: '14px' }}
          animate={{ rotate: 360 }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }}
        />
      </motion.div>

      {/* Title */}
      <motion.h1
        className="text-2xl font-black gradient-text mb-1"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.6 }}
      >
        Dev Opportunities Pakistan
      </motion.h1>

      {/* Stage label */}
      <motion.p
        key={stage.label}
        className="text-blue-400 text-sm mb-9 h-5"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35 }}
      >
        {stage.label}
      </motion.p>

      {/* Progress bar */}
      <div className="w-56 h-1.5 bg-blue-100 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{
            background: 'linear-gradient(90deg, #3b82f6, #06b6d4)',
            boxShadow: '0 0 8px rgba(59,130,246,0.6)',
          }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        />
      </div>

      {/* Percentage */}
      <motion.span
        className="text-xs text-blue-400 font-medium mt-2"
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        {progress}%
      </motion.span>
    </motion.div>
  )
}
