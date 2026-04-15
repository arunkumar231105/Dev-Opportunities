import { useScroll, motion, useSpring } from 'framer-motion'

export default function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] z-[200] origin-left"
      style={{
        scaleX,
        background: 'linear-gradient(90deg, #2563eb 0%, #3b82f6 35%, #06b6d4 70%, #10b981 100%)',
        boxShadow: '0 0 12px rgba(59, 130, 246, 0.7), 0 0 4px rgba(6, 182, 212, 0.5)',
      }}
    />
  )
}
