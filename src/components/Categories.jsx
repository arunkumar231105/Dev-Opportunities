import { useRef, useCallback } from 'react'
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion'
import {
  FiBriefcase, FiBookOpen, FiMonitor,
  FiCode, FiAward, FiTrendingUp,
} from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'

const WA_LINK = 'https://chat.whatsapp.com/EOyOJjj6otuDNnRsw89dbb'

const categories = [
  {
    icon: <FiBriefcase size={32} />,
    label: 'Jobs',
    count: 'Daily Listings',
    description: 'Full-time & part-time roles at startups and corporates',
    gradient: 'from-blue-500 to-blue-700',
    tag: 'Most Popular',
    tagColor: 'bg-blue-100 text-blue-700',
  },
  {
    icon: <FiBookOpen size={32} />,
    label: 'Internships',
    count: 'Paid & Unpaid',
    description: 'Build experience at top tech companies across Pakistan',
    gradient: 'from-purple-500 to-violet-700',
    tag: 'For Students',
    tagColor: 'bg-purple-100 text-purple-700',
  },
  {
    icon: <FiMonitor size={32} />,
    label: 'Freelancing',
    count: 'Remote Work',
    description: 'Fiverr, Upwork tips and global client opportunities',
    gradient: 'from-cyan-500 to-sky-600',
    tag: 'Work Remotely',
    tagColor: 'bg-cyan-100 text-cyan-700',
  },
  {
    icon: <FiCode size={32} />,
    label: 'Hackathons',
    count: 'Win Prizes',
    description: 'National & international competitions to showcase your skills',
    gradient: 'from-orange-400 to-rose-500',
    tag: 'Win Big',
    tagColor: 'bg-orange-100 text-orange-700',
  },
  {
    icon: <FiAward size={32} />,
    label: 'Scholarships',
    count: 'Funded Programs',
    description: 'DAAD, Chevening, HEC, and more scholarship opportunities',
    gradient: 'from-emerald-400 to-green-600',
    tag: 'Study Abroad',
    tagColor: 'bg-emerald-100 text-emerald-700',
  },
  {
    icon: <FiTrendingUp size={32} />,
    label: 'Tech Events',
    count: 'Conferences',
    description: 'Meetups, webinars, boot camps, and tech talks near you',
    gradient: 'from-pink-400 to-fuchsia-600',
    tag: 'Network',
    tagColor: 'bg-pink-100 text-pink-700',
  },
]

// Individual tilt card
function CategoryCard({ item, index, isInView }) {
  const cardRef = useRef(null)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springCfg = { stiffness: 200, damping: 22 }
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]),  springCfg)
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), springCfg)
  const glowX   = useTransform(mouseX, [-0.5, 0.5], ['0%',   '100%'])
  const glowY   = useTransform(mouseY, [-0.5, 0.5], ['0%',   '100%'])

  const handleMouseMove = useCallback((e) => {
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    mouseX.set((e.clientX - rect.left) / rect.width  - 0.5)
    mouseY.set((e.clientY - rect.top)  / rect.height - 0.5)
  }, [mouseX, mouseY])

  const handleMouseLeave = useCallback(() => {
    mouseX.set(0)
    mouseY.set(0)
  }, [mouseX, mouseY])

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 48, scale: 0.93 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d', perspective: 800 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group card-shine glass rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-blue-100/40 transition-shadow duration-300 border border-white/60 cursor-default"
    >
      {/* Gradient top bar */}
      <div className={`h-1 w-full bg-gradient-to-r ${item.gradient}`} />

      {/* Spotlight overlay on hover */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-300 rounded-2xl"
        style={{
          background: `radial-gradient(circle at ${glowX} ${glowY}, rgba(255,255,255,0.12) 0%, transparent 65%)`,
        }}
      />

      <div className="p-6 relative">
        {/* Icon + tag */}
        <div className="flex items-start justify-between mb-4">
          <motion.div
            className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center text-white shadow-lg`}
            style={{ translateZ: 20 }}
            whileHover={{ scale: 1.12, rotate: 6 }}
            transition={{ type: 'spring', stiffness: 280, damping: 18 }}
          >
            {item.icon}
          </motion.div>
          <motion.span
            className={`text-xs font-semibold px-3 py-1 rounded-full ${item.tagColor}`}
            whileHover={{ scale: 1.08 }}
          >
            {item.tag}
          </motion.span>
        </div>

        <h3 className="text-xl font-bold text-gray-800 mb-1 group-hover:text-blue-700 transition-colors">
          {item.label}
        </h3>
        <p className="text-xs font-semibold text-blue-500 mb-3 uppercase tracking-widest">
          {item.count}
        </p>
        <p className="text-gray-500 text-sm leading-relaxed">
          {item.description}
        </p>

        {/* Footer */}
        <div className="mt-5 pt-4 border-t border-gray-100/80 flex items-center justify-between">
          <span className="text-xs text-gray-400">Updated daily</span>
          <motion.div
            className={`w-2.5 h-2.5 rounded-full bg-gradient-to-br ${item.gradient}`}
            animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </div>
    </motion.div>
  )
}

export default function Categories() {
  const ref      = useRef(null)
  const isInView  = useInView(ref, { once: true, margin: '-70px' })

  return (
    <section id="categories" className="py-14 md:py-24 relative z-10" ref={ref}>
      {/* Section tint */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-50/50 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 relative">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-10 md:mb-16"
        >
          <motion.div
            className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 text-blue-600 text-sm font-semibold px-4 py-2 rounded-full mb-4"
            whileHover={{ scale: 1.05 }}
          >
            <FiBriefcase size={14} />
            Opportunity Categories
          </motion.div>
          <h2 className="section-title">
            All Opportunities{' '}
            <span className="gradient-text">In One Place</span>
          </h2>
          <p className="section-subtitle">
            We cover every type of opportunity so you never have to search anywhere else.
          </p>
        </motion.div>

        {/* 3-D tilt grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((item, i) => (
            <CategoryCard key={item.label} item={item} index={i} isInView={isInView} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.65, ease: 'easeOut' }}
          className="mt-14 text-center"
        >
          <p className="text-gray-500 mb-5">All categories shared daily in our WhatsApp group.</p>
          <motion.a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp inline-flex"
            whileHover={{ scale: 1.06, y: -3 }}
            whileTap={{ scale: 0.94 }}
          >
            <FaWhatsapp size={20} />
            Get All Updates Free
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
