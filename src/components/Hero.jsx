import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import {
  SiReact, SiPython, SiJavascript, SiNodedotjs,
  SiFlutter, SiMongodb, SiDocker, SiGithub,
  SiTailwindcss, SiFirebase, SiLinux, SiNextdotjs,
} from 'react-icons/si'
import MagneticWrapper  from './MagneticWrapper'
import AnimatedCounter  from './AnimatedCounter'

const WA_LINK = 'https://chat.whatsapp.com/EOyOJjj6otuDNnRsw89dbb'

const floatingIcons = [
  { Icon: SiReact,       color: '#61DAFB', size: 28, top: '14%', left: '4%',  delay: 0,   dur: 7  },
  { Icon: SiPython,      color: '#3776AB', size: 24, top: '24%', left: '89%', delay: 1,   dur: 8  },
  { Icon: SiJavascript,  color: '#F7DF1E', size: 22, top: '61%', left: '3%',  delay: 2,   dur: 9  },
  { Icon: SiNodedotjs,   color: '#339933', size: 26, top: '76%', left: '91%', delay: 0.5, dur: 7  },
  { Icon: SiFlutter,     color: '#02569B', size: 22, top: '40%', left: '93%', delay: 1.5, dur: 10 },
  { Icon: SiMongodb,     color: '#47A248', size: 20, top: '9%',  left: '77%', delay: 2.5, dur: 8  },
  { Icon: SiDocker,      color: '#2496ED', size: 24, top: '81%', left: '7%',  delay: 3,   dur: 9  },
  { Icon: SiGithub,      color: '#181717', size: 22, top: '7%',  left: '21%', delay: 1,   dur: 11 },
  { Icon: SiTailwindcss, color: '#06B6D4', size: 20, top: '88%', left: '64%', delay: 2,   dur: 8  },
  { Icon: SiFirebase,    color: '#FFCA28', size: 22, top: '51%', left: '5%',  delay: 0.8, dur: 10 },
  { Icon: SiLinux,       color: '#FCC624', size: 20, top: '19%', left: '54%', delay: 3.5, dur: 9  },
  { Icon: SiNextdotjs,   color: '#111',    size: 22, top: '68%', left: '76%', delay: 1.8, dur: 7  },
]

// Title word-reveal variant
const wordVariant = {
  hidden:  { y: '115%', opacity: 0 },
  visible: (i) => ({
    y: 0,
    opacity: 1,
    transition: {
      delay: 0.25 + i * 0.10,
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
}

const fadeUp = {
  hidden:  { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.6 + i * 0.12, duration: 0.65, ease: 'easeOut' },
  }),
}

const stats = [
  { value: 500,   suffix: '+', label: 'Members' },
  { value: 365,   suffix: '',  label: 'Days/Year' },
  { value: 5,     suffix: '+', label: 'Categories' },
  { value: 100,   suffix: '%', label: 'Free' },
]

const title1Words = ['Dev', 'Opportunities']
const title2Words = ['Pakistan']

export default function Hero() {
  const sectionRef = useRef(null)
  const { scrollY } = useScroll()

  // Parallax fade as user scrolls away from hero
  const opacity = useTransform(scrollY, [0, 380], [1, 0])
  const y       = useTransform(scrollY, [0, 380], [0, -60])

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Layered animated blobs */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-blue-400/20 blur-3xl"
          animate={{ scale: [1, 1.25, 1], x: [0, 40, 0], y: [0, -25, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -bottom-40 -right-40 w-[600px] h-[600px] rounded-full bg-sky-300/20 blur-3xl"
          animate={{ scale: [1, 1.18, 1], x: [0, -25, 0], y: [0, 25, 0] }}
          transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-indigo-200/15 blur-3xl"
          animate={{ rotate: [0, 360], scale: [1, 1.08, 1] }}
          transition={{ rotate: { duration: 35, repeat: Infinity, ease: 'linear' }, scale: { duration: 8, repeat: Infinity, ease: 'easeInOut' } }}
        />
        <motion.div
          className="absolute top-1/3 right-1/4 w-64 h-64 rounded-full bg-cyan-300/15 blur-2xl"
          animate={{ scale: [1, 1.3, 1], y: [0, -30, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        />
      </div>

      {/* Floating tech icon badges — hidden on small screens to avoid clutter */}
      {floatingIcons.map(({ Icon, color, size, top, left, delay, dur }, i) => (
        <motion.div
          key={i}
          className="absolute z-10 pointer-events-none hidden sm:block"
          style={{ top, left }}
          initial={{ opacity: 0, scale: 0, y: 30 }}
          animate={{ opacity: [0, 0.65, 0.65, 0], scale: 1, y: [30, 0, -20, 0] }}
          transition={{
            opacity:   { times: [0, 0.15, 0.85, 1], duration: dur, delay, repeat: Infinity, ease: 'easeInOut' },
            scale:     { duration: 0.5, delay },
            y:         { duration: dur, delay, repeat: Infinity, ease: 'easeInOut' },
          }}
          whileHover={{ scale: 1.2, opacity: 1 }}
        >
          <div
            className="p-2 rounded-xl glass shadow-lg transition-shadow duration-300 hover:shadow-xl"
            style={{ borderColor: `${color}35` }}
          >
            <Icon size={size} color={color} />
          </div>
        </motion.div>
      ))}

      {/* Hero content — parallax container */}
      <motion.div
        className="relative z-20 text-center px-4 max-w-4xl mx-auto"
        style={{ opacity, y }}
      >
        {/* Live badge */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
          className="flex justify-center mb-7"
        >
          <motion.div
            className="inline-flex items-center gap-2.5 glass px-5 py-2 rounded-full shadow-md border border-green-200/50"
            whileHover={{ scale: 1.05 }}
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
            </span>
            <span className="text-sm font-semibold text-gray-700">
              Active Community · Daily Updates
            </span>
          </motion.div>
        </motion.div>

        {/* Title line 1 — word-by-word reveal */}
        <div className="mb-1">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black leading-[1.08]">
            {title1Words.map((word, i) => (
              <span key={word} className="word-mask mr-3 inline-block">
                <motion.span
                  className="inline-block gradient-text"
                  variants={wordVariant}
                  initial="hidden"
                  animate="visible"
                  custom={i}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>
        </div>

        {/* Title line 2 */}
        <div className="mb-7">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black leading-[1.08]">
            {title2Words.map((word, i) => (
              <span key={word} className="word-mask inline-block">
                <motion.span
                  className="inline-block text-blue-900"
                  variants={wordVariant}
                  initial="hidden"
                  animate="visible"
                  custom={title1Words.length + i}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>
        </div>

        {/* Subtitle */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1}
          className="text-base sm:text-xl md:text-2xl text-gray-500 mb-3 font-medium max-w-2xl mx-auto text-balance"
        >
          Daily Tech Opportunities for
          <span className="text-blue-600 font-semibold"> Students </span>&amp;
          <span className="text-blue-600 font-semibold"> Developers</span>
        </motion.p>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={2}
          className="text-sm sm:text-base text-gray-400 mb-8 sm:mb-11 max-w-xl mx-auto px-2"
        >
          Jobs, internships, scholarships, hackathons &amp; remote opportunities — all shared daily in one WhatsApp group.
        </motion.p>

        {/* CTA Buttons — wrapped in MagneticWrapper */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={3}
          className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 w-full sm:w-auto"
        >
          <MagneticWrapper strength={0.22}>
            <motion.a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp text-base glow-green ripple-container justify-center"
              whileHover={{ scale: 1.06, y: -3 }}
              whileTap={{ scale: 0.94 }}
            >
              <FaWhatsapp size={22} />
              Join WhatsApp Group
            </motion.a>
          </MagneticWrapper>

          <MagneticWrapper strength={0.22}>
            <motion.button
              onClick={() => document.getElementById('qr-section')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-7 py-[14px] rounded-full font-semibold text-blue-600 glass border border-blue-200 hover:border-blue-400 hover:shadow-lg hover:shadow-blue-100/50 transition-all duration-300 text-base text-center justify-center"
              whileHover={{ scale: 1.04, y: -3 }}
              whileTap={{ scale: 0.96 }}
            >
              Scan QR Code
            </motion.button>
          </MagneticWrapper>
        </motion.div>

        {/* Stats — animated counters */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={4}
          className="mt-12 sm:mt-16 flex flex-wrap items-center justify-center gap-6 sm:gap-10"
        >
          {stats.map(({ value, suffix, label }, i) => (
            <motion.div
              key={label}
              className="text-center group"
              whileHover={{ scale: 1.08 }}
            >
              <p className="text-3xl font-black gradient-text">
                <AnimatedCounter to={value} suffix={suffix} duration={1600 + i * 200} />
              </p>
              <p className="text-sm text-gray-400 font-medium mt-0.5">{label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="mt-14 flex justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
        >
          <motion.div
            className="w-6 h-10 rounded-full border-2 border-blue-300/60 flex items-start justify-center p-1.5 cursor-pointer hover:border-blue-400 transition-colors"
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ scale: 1.15 }}
            onClick={() => document.getElementById('qr-section')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <motion.div
              className="w-1.5 h-1.5 rounded-full bg-blue-400"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.6, repeat: Infinity }}
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}
