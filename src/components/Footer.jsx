import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { FiHeart } from 'react-icons/fi'

const WA_LINK = 'https://chat.whatsapp.com/EOyOJjj6otuDNnRsw89dbb'

const footerLinks = [
  { label: 'Home',         href: '#hero'         },
  { label: 'Why Join',     href: '#why-join'      },
  { label: 'Categories',   href: '#categories'    },
  { label: 'Testimonials', href: '#testimonials'  },
  { label: 'About',        href: '#about'         },
  { label: 'Developer',    href: '#developer'     },
]

export default function Footer() {
  const ref     = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })

  const go = (href) => {
    const el = document.getElementById(href.replace('#', ''))
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <footer className="relative z-10 bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white" ref={ref}>
      {/* Wave top */}
      <div className="absolute -top-px left-0 right-0 overflow-hidden leading-none">
        <svg viewBox="0 0 1440 52" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path
            d="M0 52L60 46C120 40 240 28 360 22C480 16 600 16 720 19C840 22 960 28 1080 31C1200 34 1320 34 1380 34L1440 34V52H0Z"
            fill="#1e3a8a"
          />
        </svg>
      </div>

      <div className="max-w-6xl mx-auto px-4 pt-10 md:pt-16 pb-6 md:pb-8">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8 md:gap-10 mb-8 md:mb-12">

          {/* Brand */}
          <motion.div
            className="text-center md:text-left"
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="flex items-center gap-3 justify-center md:justify-start mb-4"
              whileHover={{ x: 3 }}
            >
              <motion.div
                className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center shadow-lg"
                whileHover={{ rotate: [0, -8, 8, 0], transition: { duration: 0.5 } }}
              >
                <span className="text-white font-black text-xl">D</span>
              </motion.div>
              <div>
                <p className="font-bold text-white leading-tight">Dev Opportunities</p>
                <p className="text-blue-300 text-xs">Pakistan</p>
              </div>
            </motion.div>
            <p className="text-blue-200 text-sm max-w-xs leading-relaxed">
              Daily tech opportunities for students &amp; developers across Pakistan. 🇵🇰
            </p>
          </motion.div>

          {/* Nav links */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-blue-300 text-xs uppercase tracking-widest font-semibold mb-4">Navigation</p>
            <div className="flex flex-wrap justify-center gap-x-5 gap-y-2">
              {footerLinks.map(({ label, href }, i) => (
                <motion.button
                  key={label}
                  onClick={() => go(href)}
                  className="text-blue-200 hover:text-white text-sm transition-colors duration-200 relative"
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2 + i * 0.06 }}
                  whileHover={{ y: -2 }}
                >
                  {label}
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-blue-300 text-xs uppercase tracking-widest font-semibold mb-4">Join Community</p>
            <motion.a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-full font-semibold text-sm shadow-lg overflow-hidden relative"
              whileHover={{ scale: 1.06, y: -2, boxShadow: '0 12px 36px rgba(37,211,102,0.4)' }}
              whileTap={{ scale: 0.95 }}
            >
              <FaWhatsapp size={18} />
              Join WhatsApp Group
            </motion.a>
            <p className="text-blue-400 text-xs mt-2">Free · No spam · Leave anytime</p>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <motion.div
          className="border-t border-blue-700/40 pt-6"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-blue-400">
            <p>© {new Date().getFullYear()} Dev Opportunities Pakistan. All rights reserved.</p>
            <p className="flex items-center gap-1.5">
              Made with
              <motion.span
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <FiHeart size={13} className="text-pink-400 fill-pink-400" />
              </motion.span>
              for Pakistan's tech community
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
