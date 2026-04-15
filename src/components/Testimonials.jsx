import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { FiChevronLeft, FiChevronRight, FiStar } from 'react-icons/fi'
import { FaQuoteLeft } from 'react-icons/fa'

const AUTO_INTERVAL = 5200

const testimonials = [
  {
    name: 'Ahmed Hassan',
    role: 'Software Engineer',
    company: 'Techlogix',
    city: 'Lahore',
    avatar: 'AH',
    avatarBg: 'from-blue-400 to-blue-600',
    rating: 5,
    text: "This group changed my life! I found my first job through a post shared here. Within 2 months of joining, I had 3 interview calls and landed a great offer. Highly recommended for every CS student in Pakistan!",
  },
  {
    name: 'Fatima Malik',
    role: 'Frontend Developer',
    company: 'Systems Limited',
    city: 'Karachi',
    avatar: 'FM',
    avatarBg: 'from-purple-400 to-purple-600',
    rating: 5,
    text: "I got a scholarship notification for a funded online program through this group. Before joining, I had no idea such opportunities existed. The daily updates are super consistent and genuinely useful — not spam at all!",
  },
  {
    name: 'Usman Tariq',
    role: 'Full Stack Developer',
    company: 'Freelancer',
    city: 'Islamabad',
    avatar: 'UT',
    avatarBg: 'from-green-400 to-emerald-600',
    rating: 5,
    text: "As a freelancer, the remote job listings here have been incredibly helpful. I've found 2 long-term clients through leads shared in this group. The hackathon announcements are also on point — I won my first competition thanks to this community!",
  },
  {
    name: 'Sara Khan',
    role: 'CS Student',
    company: 'FAST-NUCES',
    city: 'Peshawar',
    avatar: 'SK',
    avatarBg: 'from-pink-400 to-rose-600',
    rating: 5,
    text: "As a final year student, I was struggling to find internships. This group posts internship listings daily and I got my summer internship at a startup within weeks. Amazing community, very supportive admin!",
  },
]

const slideVariants = {
  enter: (dir) => ({
    x: dir > 0 ? '60%' : '-60%',
    opacity: 0,
    scale: 0.92,
    filter: 'blur(4px)',
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    filter: 'blur(0px)',
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
  exit: (dir) => ({
    x: dir > 0 ? '-60%' : '60%',
    opacity: 0,
    scale: 0.92,
    filter: 'blur(4px)',
    transition: { duration: 0.4, ease: [0.4, 0, 1, 1] },
  }),
}

export default function Testimonials() {
  const [current,   setCurrent]   = useState(0)
  const [direction, setDirection] = useState(1)
  const [paused,    setPaused]    = useState(false)
  const ref       = useRef(null)
  const isInView  = useInView(ref, { once: true, margin: '-80px' })

  const go = (idx) => {
    setDirection(idx > current ? 1 : -1)
    setCurrent(idx)
  }
  const prev = () => { setDirection(-1); setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length) }
  const next = () => { setDirection(1);  setCurrent((c) => (c + 1) % testimonials.length) }

  // Auto-advance
  useEffect(() => {
    if (paused) return
    const t = setInterval(() => { setDirection(1); setCurrent((c) => (c + 1) % testimonials.length) }, AUTO_INTERVAL)
    return () => clearInterval(t)
  }, [paused])

  const t = testimonials[current]

  return (
    <section
      id="testimonials"
      className="py-14 md:py-24 relative z-10 overflow-hidden"
      ref={ref}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Dark gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 pointer-events-none" />

      {/* Dot grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.08]"
        style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.6) 1px, transparent 0)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Ambient glows */}
      <motion.div
        className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-blue-400/25 blur-3xl pointer-events-none"
        animate={{ scale: [1, 1.25, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-indigo-400/25 blur-3xl pointer-events-none"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.45, 0.3] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-8 md:mb-14"
        >
          <motion.div
            className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white/90 text-sm font-semibold px-4 py-2 rounded-full mb-4"
            whileHover={{ scale: 1.05 }}
          >
            <FiStar size={14} />
            Community Voices
          </motion.div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Stories from Our{' '}
            <span className="text-yellow-300">Community</span>
          </h2>
          <p className="text-blue-200 text-base sm:text-lg max-w-xl mx-auto">
            Real success stories from developers and students who found their opportunities here.
          </p>
        </motion.div>

        {/* Slider */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="relative"
        >
          <div className="overflow-hidden rounded-3xl">
            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={current}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="glass-dark rounded-3xl p-8 md:p-10"
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.15}
                onDragEnd={(_, { offset }) => {
                  if (offset.x < -60) next()
                  else if (offset.x > 60) prev()
                }}
              >
                {/* Quote icon */}
                <motion.div
                  initial={{ scale: 0, rotate: -20 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.15, type: 'spring', stiffness: 200 }}
                >
                  <FaQuoteLeft className="text-blue-300/35 mb-5" size={44} />
                </motion.div>

                {/* Stars */}
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0, rotate: -30 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ delay: 0.2 + i * 0.06, type: 'spring', stiffness: 300 }}
                    >
                      <FiStar size={17} className="fill-yellow-400 text-yellow-400" />
                    </motion.div>
                  ))}
                </div>

                {/* Text */}
                <p className="text-white/90 text-base sm:text-lg leading-relaxed mb-6 sm:mb-8 font-medium select-none">
                  &ldquo;{t.text}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <motion.div
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${t.avatarBg} flex items-center justify-center text-white font-bold text-sm shadow-lg`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    {t.avatar}
                  </motion.div>
                  <div>
                    <p className="font-bold text-white">{t.name}</p>
                    <p className="text-blue-200 text-sm">{t.role} · {t.company}</p>
                    <p className="text-blue-300 text-xs mt-0.5">{t.city}</p>
                  </div>
                  <div className="ml-auto">
                    <span className="text-xs text-white/50 bg-white/10 px-3 py-1 rounded-full">
                      Verified Member
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Nav arrows */}
          {[-1, 1].map((dir) => (
            <motion.button
              key={dir}
              onClick={dir === -1 ? prev : next}
              className={`absolute ${dir === -1 ? 'left-1 sm:-left-5' : 'right-1 sm:-right-5'} top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full glass-dark text-white flex items-center justify-center hover:bg-white/20 transition-colors shadow-lg border border-white/20 z-10`}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
            >
              {dir === -1 ? <FiChevronLeft size={20} /> : <FiChevronRight size={20} />}
            </motion.button>
          ))}
        </motion.div>

        {/* Auto-advance progress bar */}
        <div className="h-0.5 bg-white/15 rounded-full overflow-hidden mt-7 mx-auto max-w-xs">
          <motion.div
            key={`progress-${current}`}
            className="h-full bg-white/70 rounded-full origin-left"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: paused ? undefined : 1 }}
            transition={{ duration: AUTO_INTERVAL / 1000, ease: 'linear' }}
          />
        </div>

        {/* Dots */}
        <div className="flex items-center justify-center gap-2 mt-5">
          {testimonials.map((_, i) => (
            <motion.button
              key={i}
              onClick={() => go(i)}
              className={`rounded-full transition-all duration-300 ${
                i === current ? 'bg-white' : 'bg-white/30 hover:bg-white/55'
              }`}
              animate={{ width: i === current ? 28 : 10, height: 10 }}
              transition={{ type: 'spring', stiffness: 400, damping: 28 }}
            />
          ))}
        </div>

        {/* Thumbnail row */}
        <div className="hidden md:flex items-center justify-center gap-3 mt-6">
          {testimonials.map((test, i) => (
            <motion.button
              key={i}
              onClick={() => go(i)}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl transition-all duration-300 ${
                i === current
                  ? 'bg-white/20 border border-white/30'
                  : 'bg-white/5 border border-white/10 hover:bg-white/12'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
            >
              <div className={`w-7 h-7 rounded-lg bg-gradient-to-br ${test.avatarBg} flex items-center justify-center text-white font-bold text-xs`}>
                {test.avatar}
              </div>
              <span className="text-white/70 text-xs font-medium">{test.name.split(' ')[0]}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  )
}
