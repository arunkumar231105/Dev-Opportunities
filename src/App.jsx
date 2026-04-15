import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

import LoadingScreen    from './components/LoadingScreen'
import Particles        from './components/Particles'
import ScrollProgressBar from './components/ScrollProgressBar'
import CursorGlow       from './components/CursorGlow'
import Navbar           from './components/Navbar'
import Hero             from './components/Hero'
import QRSection        from './components/QRSection'
import WhyJoin          from './components/WhyJoin'
import Categories       from './components/Categories'
import Testimonials     from './components/Testimonials'
import About            from './components/About'
import AboutDeveloper  from './components/AboutDeveloper'
import Footer           from './components/Footer'

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2400)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      {/* Scroll progress bar — always visible */}
      {!loading && <ScrollProgressBar />}

      {/* Cursor glow — desktop only */}
      {!loading && <CursorGlow />}

      {/* Loading gate */}
      <AnimatePresence mode="wait">
        {loading && <LoadingScreen key="loader" />}
      </AnimatePresence>

      {/* Main site */}
      <AnimatePresence>
        {!loading && (
          <motion.div
            key="site"
            className="relative min-h-screen animated-bg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            {/* Aurora mesh background */}
            <div className="aurora-mesh" />

            {/* Particle network */}
            <Particles />

            {/* Content */}
            <div className="relative z-10">
              <Navbar />
              <main>
                <Hero />
                <QRSection />
                <WhyJoin />
                <Categories />
                <Testimonials />
                <About />
                <AboutDeveloper />
              </main>
              <Footer />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
