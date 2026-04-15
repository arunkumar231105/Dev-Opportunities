import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { FiSmartphone, FiZap } from 'react-icons/fi'
import { QRCodeSVG } from 'qrcode.react'
import MagneticWrapper from './MagneticWrapper'

const WA_LINK = 'https://chat.whatsapp.com/EOyOJjj6otuDNnRsw89dbb'

const steps = [
  { icon: <FiSmartphone size={18} />, text: 'Open WhatsApp on your phone' },
  { icon: <FiZap size={18} />,        text: 'Tap Camera or QR Scanner'    },
  { icon: <FaWhatsapp size={18} />,   text: 'Point at the QR code & join!'},
]

export default function QRSection() {
  const ref      = useRef(null)
  const isInView  = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="qr-section" className="py-14 md:py-24 relative z-10" ref={ref}>
      <div className="max-w-5xl mx-auto px-4">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-8 md:mb-14"
        >
          <h2 className="section-title">
            <span className="gradient-text">Scan to Join</span> Instantly
          </h2>
          <p className="section-subtitle">
            No invite needed — scan the QR code below with your WhatsApp camera and you're in!
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-12">

          {/* QR card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.82, rotateY: -15 }}
            animate={isInView ? { opacity: 1, scale: 1, rotateY: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15, type: 'spring', stiffness: 90, damping: 18 }}
            className="relative group"
            whileHover={{ scale: 1.03, rotateZ: 0.8 }}
          >
            {/* Outer glow ring */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-green-300/45 to-blue-300/35 blur-2xl group-hover:blur-xl scale-110 transition-all duration-500" />

            <div className="relative glass rounded-3xl p-6 shadow-2xl border border-white/60">
              {/* Header row */}
              <div className="flex items-center gap-3 mb-5 pb-4 border-b border-gray-100">
                <motion.div
                  className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center shadow-md"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                >
                  <FaWhatsapp size={22} className="text-white" />
                </motion.div>
                <div>
                  <p className="font-bold text-gray-800 text-sm">Dev Opportunities Pakistan</p>
                  <p className="text-xs text-gray-400">WhatsApp Group</p>
                </div>
                <span className="ml-auto flex items-center gap-1.5 text-xs text-green-500 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  Active
                </span>
              </div>

              {/* QR code + scanner overlay */}
              <div className="relative flex items-center justify-center p-4 bg-white rounded-2xl shadow-inner overflow-hidden">
                {/* Pulse rings behind QR */}
                {[1, 2, 3].map((i) => (
                  <motion.div
                    key={i}
                    className="absolute inset-4 rounded-xl border-2 border-green-400/20 pointer-events-none"
                    animate={{ scale: [1, 1.12 + i * 0.06], opacity: [0.45, 0] }}
                    transition={{ duration: 2.2, delay: i * 0.4, repeat: Infinity, ease: 'easeOut' }}
                  />
                ))}

                <QRCodeSVG
                  value={WA_LINK}
                  size={200}
                  bgColor="#ffffff"
                  fgColor="#1a1a2e"
                  level="H"
                />

                {/* Animated scanner line */}
                <motion.div
                  className="absolute left-4 right-4 h-[2px] pointer-events-none"
                  style={{
                    background: 'linear-gradient(90deg, transparent 0%, rgba(37,211,102,0.9) 50%, transparent 100%)',
                    boxShadow: '0 0 8px rgba(37,211,102,0.6)',
                  }}
                  animate={{ top: ['12%', '88%', '12%'] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                />

                {/* Corner brackets */}
                {[
                  { pos: 'top-0 left-0',    cls: 'border-t-2 border-l-2 rounded-tl-md' },
                  { pos: 'top-0 right-0',   cls: 'border-t-2 border-r-2 rounded-tr-md' },
                  { pos: 'bottom-0 left-0', cls: 'border-b-2 border-l-2 rounded-bl-md' },
                  { pos: 'bottom-0 right-0',cls: 'border-b-2 border-r-2 rounded-br-md' },
                ].map(({ pos, cls }) => (
                  <div key={pos} className={`absolute ${pos} w-5 h-5 border-green-500 ${cls}`} />
                ))}
              </div>

              <p className="text-center text-gray-500 text-sm mt-4 font-medium">
                Point your camera here
              </p>
            </div>
          </motion.div>

          {/* Steps */}
          <motion.div
            initial={{ opacity: 0, x: 44 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-sm w-full"
          >
            <h3 className="text-2xl font-bold text-blue-900 mb-2">Join in 3 Simple Steps</h3>
            <p className="text-gray-500 mb-8">It only takes 10 seconds to become a member of our growing community.</p>

            <div className="space-y-4 mb-10">
              {steps.map(({ icon, text }, i) => (
                <motion.div
                  key={i}
                  className="flex items-center gap-4 glass p-4 rounded-2xl border border-white/70 shadow-sm cursor-default"
                  initial={{ opacity: 0, x: 24 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.45 + i * 0.12, type: 'spring', stiffness: 220, damping: 22 }}
                  whileHover={{ x: 6, scale: 1.02 }}
                >
                  <motion.div
                    className="w-9 h-9 rounded-xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white flex-shrink-0 shadow-md"
                    whileHover={{ rotate: 12, scale: 1.12 }}
                    transition={{ type: 'spring', stiffness: 280 }}
                  >
                    {icon}
                  </motion.div>
                  <p className="text-gray-700 font-medium text-sm">{text}</p>
                  <span className="ml-auto text-xs font-black text-blue-500 bg-blue-50 w-6 h-6 rounded-full flex items-center justify-center">
                    {i + 1}
                  </span>
                </motion.div>
              ))}
            </div>

            <MagneticWrapper strength={0.2}>
              <motion.a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp w-full justify-center glow-green"
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaWhatsapp size={22} />
                Join via Link Instead
              </motion.a>
            </MagneticWrapper>

            <p className="text-center text-xs text-gray-400 mt-4">
              Free forever · No spam · Leave anytime
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
