'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface LuxuryLoaderProps {
  onComplete: () => void
}

function GoldParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationId: number

    const particles: {
      x: number
      y: number
      size: number
      speedX: number
      speedY: number
      opacity: number
      life: number
      maxLife: number
    }[] = []

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    for (let i = 0; i < 120; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 3 + 1,
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: (Math.random() - 0.5) * 0.5 - 0.3,
        opacity: Math.random(),
        life: 0,
        maxLife: Math.random() * 200 + 100,
      })
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach((p) => {
        p.x += p.speedX
        p.y += p.speedY
        p.life++
        p.opacity = Math.max(0, 1 - p.life / p.maxLife)

        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2)
        gradient.addColorStop(0, `rgba(212, 160, 23, ${p.opacity * 0.8})`)
        gradient.addColorStop(0.5, `rgba(243, 217, 138, ${p.opacity * 0.4})`)
        gradient.addColorStop(1, 'rgba(212, 160, 23, 0)')

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size * 2, 0, Math.PI * 2)
        ctx.fillStyle = gradient
        ctx.fill()

        if (p.life >= p.maxLife) {
          p.life = 0
          p.x = Math.random() * canvas.width
          p.y = canvas.height + 10
          p.maxLife = Math.random() * 200 + 100
          p.opacity = 1
        }
      })

      animationId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-50 pointer-events-none"
      aria-hidden="true"
    />
  )
}

function AnimatedLogo() {
  return (
    <div className="relative flex flex-col items-center">
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 1.5, ease: [0.34, 1.56, 0.64, 1] }}
        className="relative mb-6"
      >
        <div className="text-6xl md:text-8xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-500 to-gold-300">
          NTV
        </div>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 1, delay: 1, ease: 'easeInOut' }}
          className="h-0.5 bg-gradient-to-r from-transparent via-gold-500 to-transparent mt-2"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="text-center"
      >
        <p className="text-xs md:text-sm tracking-[0.3em] uppercase text-gold-400/80 font-light">
          NoorTaaj Village
        </p>
        <p className="text-[10px] md:text-xs tracking-[0.2em] uppercase text-white/40 mt-1">
          Sweets & Snacks Restaurant
        </p>
      </motion.div>
    </div>
  )
}

function LoadingProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const duration = 3500
    const interval = 30
    const step = interval / duration
    let current = 0

    const timer = setInterval(() => {
      current += step
      if (current >= 1) {
        current = 1
        clearInterval(timer)
      }
      setProgress(current)
    }, interval)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
      <div className="w-32 md:w-48 h-[2px] bg-white/5 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500 rounded-full"
          style={{ width: `${progress * 100}%` }}
        />
      </div>
      <span className="text-xs tracking-widest text-gold-400/60 font-mono">
        {Math.round(progress * 100)}%
      </span>
    </div>
  )
}

export default function LuxuryLoader({ onComplete }: LuxuryLoaderProps) {
  const [exit, setExit] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setExit(true), 3500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
      onAnimationComplete={() => exit && onComplete()}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-charcoal-900"
    >
      <motion.div
        initial={{ scale: 1 }}
        animate={exit ? { scale: 1.05 } : {}}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
        className="absolute inset-0"
      >
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background: `
              radial-gradient(ellipse at 50% 0%, rgba(212, 160, 23, 0.15) 0%, transparent 70%),
              radial-gradient(ellipse at 80% 20%, rgba(243, 217, 138, 0.08) 0%, transparent 50%),
              radial-gradient(ellipse at 20% 80%, rgba(212, 160, 23, 0.05) 0%, transparent 50%)
            `,
          }}
        />
      </motion.div>

      <GoldParticles />
      <AnimatedLogo />
      <LoadingProgress />

      <AnimatePresence>
        {exit && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 bg-charcoal-900 pointer-events-none"
          />
        )}
      </AnimatePresence>
    </motion.div>
  )
}
