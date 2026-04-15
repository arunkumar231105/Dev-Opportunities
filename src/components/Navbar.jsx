import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMenu, FiX } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'

const navLinks = [
  { label: 'Home',         href: '#hero'         },
  { label: 'Why Join',     href: '#why-join'      },
  { label: 'Categories',   href: '#categories'    },
  { label: 'Testimonials', href: '#testimonials'  },
  { label: 'About',        href: '#about'         },
  { label: 'Developer',    href: '#developer'     },
]

const WA_LINK = 'https://chat.whatsapp.com/EOyOJjj6otuDNnRsw89dbb'

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false)
  const [menuOpen,  setMenuOpen]  = useState(false)
  const [active,    setActive]    = useState('hero')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24)
      const ids = navLinks.map((l) => l.href.replace('#', ''))
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i])
        if (el && window.scrollY >= el.offsetTop - 110) {
          setActive(ids[i])
          break
        }
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const go = (href) => {
    setMenuOpen(false)
    const el = document.getElementById(href.replace('#', ''))
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'glass shadow-lg shadow-blue-100/40 py-3' : 'bg-transparent py-5'
        }`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">

          {/* Logo */}
          <motion.button
            onClick={() => go('#hero')}
            className="flex items-center gap-3 group"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <motion.div
              className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-md"
              whileHover={{ rotate: [0, -8, 8, 0], transition: { duration: 0.5 } }}
            >
              <span className="text-white font-black text-base">D</span>
            </motion.div>
            <div className="hidden sm:block">
              <p className="font-bold text-blue-900 text-sm leading-tight">Dev Opportunities</p>
              <p className="text-blue-500 text-xs font-medium leading-tight">Pakistan</p>
            </div>
          </motion.button>

          {/* Desktop nav — layoutId animated pill indicator */}
          <div className="hidden md:flex items-center gap-0.5 relative">
            {navLinks.map((link) => {
              const isActive = active === link.href.replace('#', '')
              return (
                <button
                  key={link.href}
                  onClick={() => go(link.href)}
                  className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 z-10 ${
                    isActive ? 'text-blue-600' : 'text-gray-600 hover:text-blue-600'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-blue-50 rounded-lg -z-10"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  {link.label}
                </button>
              )
            })}
          </div>

          {/* CTA */}
          <div className="hidden md:flex">
            <motion.a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp !py-2.5 !px-5 !text-sm"
              whileHover={{ scale: 1.06, y: -1 }}
              whileTap={{ scale: 0.94 }}
            >
              <FaWhatsapp size={16} />
              Join Now
            </motion.a>
          </div>

          {/* Hamburger */}
          <motion.button
            className="md:hidden p-2 rounded-lg text-blue-700 hover:bg-blue-50 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            whileTap={{ scale: 0.9 }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={menuOpen ? 'x' : 'menu'}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0,   opacity: 1 }}
                exit={{ rotate: 90,     opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
              </motion.div>
            </AnimatePresence>
          </motion.button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div
              className="absolute inset-0 bg-black/25 backdrop-blur-sm"
              onClick={() => setMenuOpen(false)}
            />

            <motion.div
              className="absolute top-0 right-0 w-72 max-w-[90vw] h-full glass shadow-2xl flex flex-col"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            >
              <div className="flex items-center justify-between p-5 border-b border-blue-100/60">
                <span className="font-bold text-blue-900">Menu</span>
                <motion.button
                  onClick={() => setMenuOpen(false)}
                  className="p-2 rounded-lg hover:bg-blue-50 text-blue-700"
                  whileTap={{ scale: 0.9 }}
                >
                  <FiX size={20} />
                </motion.button>
              </div>

              <div className="flex flex-col p-4 gap-1 flex-1">
                {navLinks.map((link, i) => (
                  <motion.button
                    key={link.href}
                    onClick={() => go(link.href)}
                    className={`text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      active === link.href.replace('#', '')
                        ? 'text-blue-600 bg-blue-50'
                        : 'text-gray-700 hover:text-blue-600 hover:bg-blue-50/70'
                    }`}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06, type: 'spring', stiffness: 300, damping: 28 }}
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    {link.label}
                  </motion.button>
                ))}
              </div>

              <motion.div
                className="p-4 border-t border-blue-100/60"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <a
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp w-full justify-center"
                  onClick={() => setMenuOpen(false)}
                >
                  <FaWhatsapp size={18} />
                  Join WhatsApp Group
                </a>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
