'use client'

import { ReactNode, useRef } from 'react'
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion'

interface GlassCardProps {
  children: ReactNode
  className?: string
  glow?: boolean
  hover3D?: boolean
  borderColor?: string
}

export default function GlassCard({
  children,
  className = '',
  glow = false,
  hover3D = false,
  borderColor = 'rgba(255,255,255,0.06)',
}: GlassCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current || !hover3D) return
    const rect = ref.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    mouseX.set(x * 10)
    mouseY.set(y * 10)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        hover3D
          ? {
              transformStyle: 'preserve-3d',
              transform: useMotionTemplate`perspective(1000px) rotateX(${mouseY}deg) rotateY(${mouseX}deg)`,
            }
          : undefined
      }
      className={`relative overflow-hidden rounded-2xl ${className}`}
    >
      <div
        className="absolute inset-0"
        style={{
          background: 'rgba(255, 255, 255, 0.03)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: `1px solid ${borderColor}`,
        }}
      />
      {glow && (
        <div
          className="absolute -inset-[1px] rounded-2xl opacity-50"
          style={{
            background: 'linear-gradient(135deg, rgba(212, 160, 23, 0.1), transparent, rgba(212, 160, 23, 0.05))',
            filter: 'blur(20px)',
          }}
        />
      )}
      <div className="relative z-10">{children}</div>
    </motion.div>
  )
}
