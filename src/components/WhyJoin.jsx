import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  FiBell, FiBriefcase, FiGlobe, FiAward, FiUsers, FiZap,
} from 'react-icons/fi'

const features = [
  {
    icon: <FiBell size={26} />,
    title: 'Daily Updates',
    description: 'Get fresh opportunities every single day — never miss a chance again.',
    color: 'from-blue-400 to-blue-600',
    shadow: 'group-hover:shadow-blue-200/60',
    border: 'hover:border-blue-200',
    number: '01',
  },
  {
    icon: <FiBriefcase size={26} />,
    title: 'Jobs & Internships',
    description: "Curated full-time jobs and internships from Pakistan's top tech companies.",
    color: 'from-purple-400 to-purple-600',
    shadow: 'group-hover:shadow-purple-200/60',
    border: 'hover:border-purple-200',
    number: '02',
  },
  {
    icon: <FiGlobe size={26} />,
    title: 'Remote Opportunities',
    description: 'Work from anywhere — global remote jobs tailored for Pakistani developers.',
    color: 'from-sky-400 to-cyan-500',
    shadow: 'group-hover:shadow-cyan-200/60',
    border: 'hover:border-cyan-200',
    number: '03',
  },
  {
    icon: <FiAward size={26} />,
    title: 'Scholarships',
    description: 'Local and international scholarships to help you level up your education.',
    color: 'from-amber-400 to-orange-500',
    shadow: 'group-hover:shadow-orange-200/60',
    border: 'hover:border-orange-200',
    number: '04',
  },
  {
    icon: <FiUsers size={26} />,
    title: 'Community Network',
    description: 'Connect with hundreds of developers, students, and mentors across Pakistan.',
    color: 'from-green-400 to-emerald-500',
    shadow: 'group-hover:shadow-green-200/60',
    border: 'hover:border-green-200',
    number: '05',
  },
  {
    icon: <FiZap size={26} />,
    title: 'Hackathons & Events',
    description: 'Stay ahead with hackathon announcements, tech events, and competitions.',
    color: 'from-pink-400 to-rose-500',
    shadow: 'group-hover:shadow-pink-200/60',
    border: 'hover:border-pink-200',
    number: '06',
  },
]

// Alternating entry directions
const cardVariant = (i) => ({
  hidden:  { opacity: 0, y: 50, scale: 0.94 },
  visible: {
    opacity: 1, y: 0, scale: 1,
    transition: {
      delay: i * 0.09,
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
})

export default function WhyJoin() {
  const ref     = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-70px' })

  return (
    <section id="why-join" className="py-14 md:py-24 relative z-10" ref={ref}>
      <div className="max-w-6xl mx-auto px-4">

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
            <FiZap size={14} />
            Why Join Us?
          </motion.div>
          <h2 className="section-title">
            Everything You Need to{' '}
            <span className="gradient-text">Grow Your Career</span>
          </h2>
          <p className="section-subtitle">
            From fresh graduates to senior developers — we have something valuable for everyone.
          </p>
        </motion.div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(({ icon, title, description, color, shadow, border, number }, i) => (
            <motion.div
              key={title}
              variants={cardVariant(i)}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              whileHover={{ y: -10, scale: 1.025 }}
              className={`card-shine group glass rounded-2xl p-6 shadow-sm hover:shadow-xl ${shadow} transition-all duration-300 border border-white/60 ${border} cursor-default`}
            >
              {/* Number badge */}
              <div className="flex items-start justify-between mb-5">
                <motion.div
                  className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center text-white shadow-lg`}
                  whileHover={{ scale: 1.15, rotate: 8 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                >
                  {icon}
                </motion.div>
                <span className="text-2xl font-black text-gray-100 group-hover:text-blue-100 transition-colors select-none">
                  {number}
                </span>
              </div>

              <h3 className="font-bold text-gray-800 text-lg mb-2 group-hover:text-blue-700 transition-colors duration-200">
                {title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {description}
              </p>

              {/* Animated arrow on hover */}
              <motion.div
                className="mt-5 flex items-center gap-1.5 text-blue-500 text-xs font-semibold"
                initial={{ opacity: 0, x: -8 }}
                whileHover={{ opacity: 1, x: 0 }}
                // Use group hover via CSS opacity is unreliable with framer; use style trick
              >
                <div className="h-px flex-1 bg-gradient-to-r from-transparent to-blue-200" />
                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-1">
                  Learn more
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
