import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { FiHeart, FiUsers, FiTarget, FiMessageSquare } from 'react-icons/fi'
import AnimatedCounter from './AnimatedCounter'
import MagneticWrapper from './MagneticWrapper'

const WA_LINK = 'https://chat.whatsapp.com/EOyOJjj6otuDNnRsw89dbb'

const values = [
  { icon: <FiHeart size={18} />,       label: 'Free forever',      color: 'text-pink-500 bg-pink-50'   },
  { icon: <FiUsers size={18} />,       label: 'Community first',   color: 'text-blue-500 bg-blue-50'   },
  { icon: <FiTarget size={18} />,      label: 'Quality > Quantity',color: 'text-green-500 bg-green-50' },
  { icon: <FiMessageSquare size={18}/>,label: 'Daily updates',     color: 'text-purple-500 bg-purple-50'},
]

const audienceTags = ['Students', 'Developers', 'Designers', 'Data Scientists', 'DevOps', 'Freshers']

export default function About() {
  const ref      = useRef(null)
  const isInView  = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="py-14 md:py-24 relative z-10" ref={ref}>
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-14">

          {/* Visual card */}
          <motion.div
            initial={{ opacity: 0, x: -50, scale: 0.95 }}
            animate={isInView ? { opacity: 1, x: 0, scale: 1 } : {}}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:w-2/5 flex-shrink-0"
          >
            <div className="relative">
              {/* Card glow */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-200/40 to-indigo-200/30 blur-2xl scale-105 pointer-events-none" />

              {/* Main card */}
              <motion.div
                className="relative glass rounded-3xl p-8 shadow-2xl border border-blue-100/40"
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 200, damping: 22 }}
              >
                {/* Pulsing logo */}
                <div className="relative mb-6 w-20 h-20 mx-auto">
                  {[1, 2].map((i) => (
                    <motion.div
                      key={i}
                      className="absolute inset-0 rounded-2xl bg-blue-400/20"
                      animate={{ scale: [1, 1.4 + i * 0.15], opacity: [0.4, 0] }}
                      transition={{ duration: 2.5, delay: i * 0.5, repeat: Infinity, ease: 'easeOut' }}
                    />
                  ))}
                  <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-2xl glow">
                    <motion.span
                      className="text-white font-black text-4xl"
                      animate={{ scale: [1, 1.06, 1] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      D
                    </motion.span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-center text-blue-900 mb-1">
                  Dev Opportunities Pakistan
                </h3>
                <p className="text-center text-blue-500 text-sm mb-6">🇵🇰 Pakistan's Tech Community</p>

                <div className="space-y-3">
                  {values.map(({ icon, label, color }, i) => (
                    <motion.div
                      key={label}
                      className="flex items-center gap-3"
                      initial={{ opacity: 0, x: -16 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.5 + i * 0.09, duration: 0.5 }}
                      whileHover={{ x: 4 }}
                    >
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${color}`}>
                        {icon}
                      </div>
                      <span className="text-gray-700 text-sm font-medium">{label}</span>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-6 pt-5 border-t border-blue-100 flex items-center justify-between text-sm text-gray-500">
                  <span>Est. 2023</span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    Active Daily
                  </span>
                </div>
              </motion.div>

              {/* Floating stat — members */}
              <motion.div
                className="absolute -top-5 -right-5 glass rounded-2xl px-4 py-3 shadow-xl border border-white/70"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                whileHover={{ scale: 1.08 }}
              >
                <p className="text-2xl font-black gradient-text leading-none">
                  <AnimatedCounter to={500} suffix="+" />
                </p>
                <p className="text-xs text-gray-500 mt-0.5">Members</p>
              </motion.div>

              {/* Floating stat — daily */}
              <motion.div
                className="absolute -bottom-5 -left-5 glass rounded-2xl px-4 py-3 shadow-xl border border-white/70"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                whileHover={{ scale: 1.08 }}
              >
                <p className="text-2xl font-black text-green-500 leading-none">Daily</p>
                <p className="text-xs text-gray-500 mt-0.5">Posts</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:w-3/5"
          >
            <motion.div
              className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 text-blue-600 text-sm font-semibold px-4 py-2 rounded-full mb-5"
              whileHover={{ scale: 1.05 }}
            >
              <FiHeart size={14} />
              About Us
            </motion.div>

            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-5 leading-tight">
              Built by Developers,{' '}
              <span className="gradient-text">For Developers</span>
            </h2>

            <div className="space-y-4 text-gray-500 leading-relaxed mb-8">
              {[
                <><strong className="text-gray-700">Dev Opportunities Pakistan</strong> is a free WhatsApp community dedicated to helping Pakistani students and developers discover the best tech opportunities every single day.</>,
                <>We started this group because we know how hard it is to find quality tech jobs, internships, and scholarships in Pakistan. Information is scattered across multiple platforms, and it's easy to miss out.</>,
                <>Our mission is simple: <strong className="text-blue-600">bring all opportunities to one place</strong> and share them with you daily — completely free of charge.</>,
                <>We cover <strong className="text-gray-700">jobs, internships, freelancing, hackathons, scholarships,</strong> and tech events — all carefully curated every day.</>,
              ].map((para, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.35 + i * 0.1, duration: 0.55 }}
                >
                  {para}
                </motion.p>
              ))}
            </div>

            {/* Staggered audience tags */}
            <div className="flex flex-wrap gap-2 sm:gap-3 mb-7 sm:mb-9">
              {audienceTags.map((tag, i) => (
                <motion.span
                  key={tag}
                  className="glass px-4 py-1.5 rounded-full text-sm font-medium text-blue-700 border border-blue-100 cursor-default"
                  initial={{ opacity: 0, scale: 0.75 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.7 + i * 0.07, type: 'spring', stiffness: 250, damping: 20 }}
                  whileHover={{ scale: 1.1, y: -2, backgroundColor: '#eff6ff' }}
                >
                  {tag}
                </motion.span>
              ))}
            </div>

            <MagneticWrapper strength={0.2}>
              <motion.a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp inline-flex"
                whileHover={{ scale: 1.06, y: -3 }}
                whileTap={{ scale: 0.94 }}
              >
                <FaWhatsapp size={20} />
                Be Part of the Community
              </motion.a>
            </MagneticWrapper>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
