import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiExternalLink, FiCode } from 'react-icons/fi'
import {
  SiApachespark, SiApachekafka,
  SiPython, SiDocker, SiPostgresql,
  SiTerraform, SiDbt, SiApacheairflow,
} from 'react-icons/si'
import { FiCloud, FiDatabase, FiCpu, FiServer } from 'react-icons/fi'

// ── Real social links ──────────────────────────────────────────────────────
const socials = [
  {
    Icon: FiGithub,
    label: 'GitHub',
    href: 'https://github.com/arunkumar231105',
    hoverClass: 'hover:border-gray-300 hover:bg-gray-50 hover:text-gray-800',
    hoverShadow: 'hover:shadow-gray-200',
  },
  {
    Icon: FiLinkedin,
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/arun-kumar-b578a128b',
    hoverClass: 'hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700',
    hoverShadow: 'hover:shadow-blue-100',
  },
]

// ── Skill groups: Cloud · Data · Engineering ───────────────────────────────
const skillGroups = [
  {
    category: 'Cloud',
    CategoryIcon: FiCloud,
    gradient: 'from-orange-400 to-amber-500',
    glow: 'shadow-orange-200',
    skills: [
      { Icon: FiCloud,      label: 'AWS',       color: '#FF9900' },
      { Icon: SiTerraform,  label: 'Terraform', color: '#7B42BC' },
    ],
  },
  {
    category: 'Data',
    CategoryIcon: FiDatabase,
    gradient: 'from-blue-500 to-cyan-500',
    glow: 'shadow-blue-200',
    skills: [
      { Icon: SiApachespark, label: 'Spark', color: '#E25A1C' },
      { Icon: SiApachekafka, label: 'Kafka', color: '#231F20' },
      { Icon: SiDbt,         label: 'dbt',   color: '#FF694B' },
    ],
  },
  {
    category: 'Engineering',
    CategoryIcon: FiCpu,
    gradient: 'from-purple-500 to-indigo-600',
    glow: 'shadow-purple-200',
    skills: [
      { Icon: SiPython,    label: 'Python', color: '#3776AB' },
      { Icon: SiDocker,    label: 'Docker', color: '#2496ED' },
      { Icon: SiPostgresql,label: 'SQL',   color: '#4169E1' },
    ],
  },
]

// ── Framer variants ────────────────────────────────────────────────────────
const fromLeft = {
  hidden:  { opacity: 0, x: -56, scale: 0.95 },
  visible: {
    opacity: 1, x: 0, scale: 1,
    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
  },
}
const fromRight = (delay = 0) => ({
  hidden:  { opacity: 0, x: 48 },
  visible: {
    opacity: 1, x: 0,
    transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] },
  },
})

// ── Graceful image with "AK" fallback ────────────────────────────────────
function DevPhoto() {
  const [err, setErr] = useState(false)
  if (!err) {
    return (
      <img
        src="/arun-kumar.jpeg"
        alt="Arun Kumar"
        onError={() => setErr(true)}
        className="w-full h-full object-cover object-top rounded-full select-none"
        draggable={false}
      />
    )
  }
  return (
    <div className="w-full h-full rounded-full bg-gradient-to-br from-blue-500 via-indigo-600 to-blue-800 flex items-center justify-center">
      <span className="text-white font-black text-6xl tracking-tight select-none">AK</span>
    </div>
  )
}

// ── Main section ──────────────────────────────────────────────────────────
export default function AboutDeveloper() {
  const ref      = useRef(null)
  const isInView  = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="developer" className="py-14 md:py-24 relative z-10 overflow-hidden" ref={ref}>

      {/* Soft diagonal section background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(135deg, rgba(219,234,254,0.50) 0%, rgba(224,242,254,0.32) 55%, rgba(240,253,244,0.28) 100%)',
        }}
      />

      {/* Ambient blobs */}
      <motion.div
        className="absolute -top-16 right-0 w-80 h-80 rounded-full bg-blue-200/25 blur-3xl pointer-events-none"
        animate={{ scale: [1, 1.22, 1], x: [0, 18, 0] }}
        transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-0 -left-16 w-72 h-72 rounded-full bg-indigo-200/22 blur-3xl pointer-events-none"
        animate={{ scale: [1, 1.16, 1], y: [0, -18, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />

      <div className="max-w-5xl mx-auto px-4 relative">

        {/* Section label */}
        <motion.div
          className="flex justify-center mb-8 md:mb-14"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 text-blue-600 text-sm font-semibold px-5 py-2 rounded-full"
            whileHover={{ scale: 1.05 }}
          >
            <FiCode size={14} />
            The Person Behind It
          </motion.div>
        </motion.div>

        {/* Glass card wrapper */}
        <div className="glass rounded-3xl shadow-2xl border border-white/60 overflow-visible">
          <div className="flex flex-col lg:flex-row">

            {/* ── LEFT — Photo ───────────────────────────────────────────── */}
            <motion.div
              variants={fromLeft}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              className="lg:w-[42%] relative flex flex-col items-center justify-center p-8 lg:p-12 rounded-t-3xl lg:rounded-t-none lg:rounded-tl-3xl lg:rounded-bl-3xl overflow-hidden"
              style={{
                background:
                  'linear-gradient(148deg, rgba(219,234,254,0.65) 0%, rgba(199,210,254,0.38) 100%)',
              }}
            >
              {/* Slow-spinning decorative orbit rings */}
              {[180, 240].map((size, i) => (
                <motion.div
                  key={size}
                  className="absolute rounded-full border border-blue-200/35 pointer-events-none"
                  style={{ width: size, height: size }}
                  animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
                  transition={{ duration: 22 + i * 8, repeat: Infinity, ease: 'linear' }}
                />
              ))}

              {/* Photo with animated glow border + float */}
              <motion.div
                className="relative z-10"
                animate={{ y: [0, -14, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                whileHover={{ scale: 1.05 }}
              >
                {/* Rotating conic-gradient border ring */}
                <div className="relative w-40 h-40 sm:w-48 sm:h-48 lg:w-56 lg:h-56">
                  {/* Outer soft glow */}
                  <motion.div
                    className="absolute -inset-4 rounded-full blur-2xl pointer-events-none"
                    style={{ background: 'conic-gradient(from 0deg, #3b82f6, #6366f1, #06b6d4, #10b981, #3b82f6)' }}
                    animate={{ rotate: 360, opacity: [0.35, 0.55, 0.35] }}
                    transition={{ rotate: { duration: 4, repeat: Infinity, ease: 'linear' }, opacity: { duration: 3, repeat: Infinity } }}
                  />

                  {/* Spinning hard border */}
                  <motion.div
                    className="absolute -inset-[3px] rounded-full pointer-events-none"
                    style={{ background: 'conic-gradient(from 0deg, #3b82f6 0%, #06b6d4 30%, #6366f1 60%, #10b981 80%, #3b82f6 100%)' }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
                  />

                  {/* White spacer ring */}
                  <div className="absolute inset-[3px] rounded-full bg-white/80" />

                  {/* Photo itself */}
                  <div className="absolute inset-[6px] rounded-full overflow-hidden shadow-inner">
                    <DevPhoto />
                  </div>
                </div>

                {/* Role badge floating below photo */}
                <motion.div
                  className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap glass px-4 py-1.5 rounded-full shadow-lg border border-blue-100/80 text-xs font-bold text-blue-700 flex items-center gap-1.5 z-20"
                  initial={{ opacity: 0, y: 12 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.6, type: 'spring', stiffness: 240 }}
                  whileHover={{ scale: 1.08 }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  Cloud Data Engineer
                </motion.div>
              </motion.div>

              {/* Social icons */}
              <motion.div
                className="relative z-10 flex items-center gap-3 mt-12"
                initial={{ opacity: 0, y: 16 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.7 }}
              >
                {socials.map(({ Icon, label, href, hoverClass, hoverShadow }, i) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={label}
                    className={`w-11 h-11 rounded-xl glass border border-white/70 flex items-center justify-center text-gray-500 shadow-sm transition-all duration-250 ${hoverClass} ${hoverShadow}`}
                    whileHover={{ scale: 1.18, y: -4 }}
                    whileTap={{ scale: 0.9 }}
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.75 + i * 0.09, type: 'spring', stiffness: 280 }}
                  >
                    <Icon size={18} />
                  </motion.a>
                ))}
              </motion.div>

              {/* Country */}
              <motion.p
                className="relative z-10 text-xs text-gray-400 mt-3 font-medium"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.85 }}
              >
                🇵🇰 Pakistan
              </motion.p>
            </motion.div>

            {/* ── RIGHT — Content ────────────────────────────────────────── */}
            <div className="lg:w-[58%] p-6 sm:p-8 lg:p-12 flex flex-col justify-center">

              {/* "About the Developer" heading */}
              <motion.h2
                variants={fromRight(0)}
                initial="hidden"
                animate={isInView ? 'visible' : 'hidden'}
                className="text-2xl md:text-4xl font-black text-blue-900 mb-2 leading-tight"
              >
                About the{' '}
                <span className="gradient-text">Developer</span>
              </motion.h2>

              {/* Name with gradient + animated underline */}
              <motion.div
                variants={fromRight(0.08)}
                initial="hidden"
                animate={isInView ? 'visible' : 'hidden'}
                className="mb-5 sm:mb-7"
              >
                <p className="text-xl font-black gradient-text inline-block">
                  Arun Kumar
                </p>
                {/* Animated underline */}
                <motion.div
                  className="h-[3px] rounded-full mt-0.5"
                  style={{
                    background: 'linear-gradient(90deg, #2563eb, #06b6d4, #10b981)',
                    maxWidth: '160px',
                  }}
                  initial={{ scaleX: 0, originX: 0 }}
                  animate={isInView ? { scaleX: 1 } : {}}
                  transition={{ delay: 0.45, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                />
              </motion.div>

              {/* Vision quote */}
              <motion.div
                variants={fromRight(0.16)}
                initial="hidden"
                animate={isInView ? 'visible' : 'hidden'}
                className="mb-6 sm:mb-9"
              >
                <div className="relative pl-4 border-l-4 border-blue-400/70 rounded-sm">
                  <p className="text-gray-600 text-[15px] leading-[1.9] italic">
                    "My goal is to make tech opportunities easily accessible to everyone in
                    Pakistan. Through this platform, I aim to connect students and developers
                    with the right opportunities to grow and succeed."
                  </p>
                </div>
              </motion.div>

              {/* Skill groups */}
              <motion.div
                variants={fromRight(0.22)}
                initial="hidden"
                animate={isInView ? 'visible' : 'hidden'}
                className="mb-7 sm:mb-10 space-y-3 sm:space-y-4"
              >
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                  Tech Stack
                </p>

                {skillGroups.map(({ category, CategoryIcon, gradient, glow, skills }, gi) => (
                  <motion.div
                    key={category}
                    className="flex items-center gap-3 flex-wrap"
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.45 + gi * 0.1, duration: 0.5 }}
                  >
                    {/* Category badge */}
                    <div className={`flex items-center gap-1.5 bg-gradient-to-r ${gradient} text-white text-xs font-bold px-3 py-1.5 rounded-xl shadow-md ${glow} shadow-md w-28 flex-shrink-0`}>
                      <CategoryIcon size={12} />
                      {category}
                    </div>

                    {/* Skill chips */}
                    {skills.map(({ Icon, label, color }, si) => (
                      <motion.div
                        key={label}
                        className="flex items-center gap-1.5 glass border border-white/70 text-xs font-semibold text-gray-700 px-2.5 py-1.5 rounded-xl shadow-sm cursor-default"
                        initial={{ opacity: 0, scale: 0.7 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ delay: 0.5 + gi * 0.1 + si * 0.06, type: 'spring', stiffness: 260, damping: 20 }}
                        whileHover={{ scale: 1.1, y: -2 }}
                      >
                        <Icon size={13} color={color} />
                        {label}
                      </motion.div>
                    ))}
                  </motion.div>
                ))}
              </motion.div>

              {/* CTA buttons */}
              <motion.div
                variants={fromRight(0.30)}
                initial="hidden"
                animate={isInView ? 'visible' : 'hidden'}
                className="flex flex-col sm:flex-row flex-wrap gap-3"
              >
                <motion.a
                  href="https://www.linkedin.com/in/arun-kumar-b578a128b"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-full text-sm font-bold shadow-lg"
                  whileHover={{ scale: 1.06, y: -3, boxShadow: '0 14px 36px rgba(37,99,235,0.42)' }}
                  whileTap={{ scale: 0.94 }}
                >
                  <FiLinkedin size={15} />
                  Connect on LinkedIn
                  <FiExternalLink size={12} className="opacity-70" />
                </motion.a>

                <motion.a
                  href="https://github.com/arunkumar231105"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 glass border border-blue-100 text-blue-700 px-6 py-3 rounded-full text-sm font-bold"
                  whileHover={{ scale: 1.06, y: -3 }}
                  whileTap={{ scale: 0.94 }}
                >
                  <FiGithub size={15} />
                  GitHub Profile
                </motion.a>
              </motion.div>
            </div>

          </div>
        </div>

      </div>
    </section>
  )
}
