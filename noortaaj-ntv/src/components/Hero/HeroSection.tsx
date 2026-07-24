'use client'

import { useRef, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Hero3D from './Hero3D'
import MagneticButton from '@/components/UI/MagneticButton'

export default function HeroSection() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2
      const y = (e.clientY / window.innerHeight - 0.5) * 2
      setMousePos({ x, y })
    }
    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative w-full h-screen min-h-[700px] flex items-center justify-center overflow-hidden bg-charcoal-900"
    >
      <Hero3D />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse at 50% 0%, rgba(212, 160, 23, 0.08) 0%, transparent 60%),
            radial-gradient(ellipse at 80% 50%, rgba(212, 160, 23, 0.03) 0%, transparent 50%),
            radial-gradient(ellipse at 20% 80%, rgba(212, 160, 23, 0.02) 0%, transparent 50%)
          `,
        }}
      />

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1], delay: 0.5 }}
        >
          <motion.p
            className="text-xs md:text-sm tracking-[0.3em] uppercase text-gold-400/80 mb-6 font-light"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            NoorTaaj Village
          </motion.p>

          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-serif font-bold leading-[0.9] mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9 }}
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gold-200 to-white">
              Sweets & Snacks
            </span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 via-gold-300 to-gold-500">
              Kinshasa
            </span>
          </motion.h1>

          <motion.p
            className="text-base md:text-lg text-white/40 max-w-2xl mx-auto font-light leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            Where tradition meets elegance. Experience the finest Indian sweets,
            European pastries, and Congolese cuisine in an unparalleled luxury setting.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5 }}
          >
            <MagneticButton
              href="#reservations"
              className="group relative px-8 py-3.5 bg-gold-500/90 hover:bg-gold-500 text-charcoal-900 text-sm tracking-wider font-medium rounded-full overflow-hidden transition-all"
            >
              <span className="relative z-10">Reserve a Table</span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            </MagneticButton>

            <MagneticButton
              href="#menu"
              className="px-8 py-3.5 text-sm tracking-wider font-light text-white/60 hover:text-gold-400 border border-white/10 hover:border-gold-500/30 rounded-full transition-all"
            >
              Explore Menu
            </MagneticButton>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
      >
        <span className="text-[10px] tracking-[0.3em] uppercase text-white/20 font-light">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-[1px] h-8 bg-gradient-to-b from-gold-500/50 to-transparent"
        />
      </motion.div>
    </section>
  )
}
