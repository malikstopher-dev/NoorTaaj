'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useSpring } from 'framer-motion'

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false)
  const [isHovering, setIsHovering] = useState(false)
  const [isClicking, setIsClicking] = useState(false)

  const cursorX = useSpring(0, { stiffness: 500, damping: 28, mass: 0.5 })
  const cursorY = useSpring(0, { stiffness: 500, damping: 28, mass: 0.5 })
  const cursorX2 = useSpring(0, { stiffness: 200, damping: 40, mass: 0.8 })
  const cursorY2 = useSpring(0, { stiffness: 200, damping: 40, mass: 0.8 })

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0
    if (isTouchDevice) return

    setIsVisible(true)

    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      cursorX2.set(e.clientX)
      cursorY2.set(e.clientY)
    }

    const down = () => setIsClicking(true)
    const up = () => setIsClicking(false)

    const handleHoverStart = () => setIsHovering(true)
    const handleHoverEnd = () => setIsHovering(false)

    window.addEventListener('mousemove', move)
    window.addEventListener('mousedown', down)
    window.addEventListener('mouseup', up)

    document.querySelectorAll('a, button, [role="button"], input, select, textarea').forEach((el) => {
      el.addEventListener('mouseenter', handleHoverStart)
      el.addEventListener('mouseleave', handleHoverEnd)
    })

    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mousedown', down)
      window.removeEventListener('mouseup', up)
      document.querySelectorAll('a, button, [role="button"], input, select, textarea').forEach((el) => {
        el.removeEventListener('mouseenter', handleHoverStart)
        el.removeEventListener('mouseleave', handleHoverEnd)
      })
    }
  }, [cursorX, cursorY, cursorX2, cursorY2])

  if (!isVisible) return null

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-4 h-4 pointer-events-none z-[9999] mix-blend-difference"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      >
        <motion.div
          animate={{
            scale: isClicking ? 0.8 : isHovering ? 2.5 : 1,
            backgroundColor: isHovering ? 'rgba(212, 160, 23, 1)' : 'rgba(255, 255, 255, 1)',
          }}
          transition={{ duration: 0.2 }}
          className="w-full h-full rounded-full"
        />
      </motion.div>

      <motion.div
        className="fixed top-0 left-0 w-8 h-8 pointer-events-none z-[9998]"
        style={{
          x: cursorX2,
          y: cursorY2,
          translateX: '-50%',
          translateY: '-50%',
        }}
      >
        <motion.div
          animate={{
            scale: isClicking ? 0.6 : isHovering ? 1.5 : 1,
            borderColor: isHovering ? 'rgba(212, 160, 23, 0.5)' : 'rgba(255, 255, 255, 0.2)',
          }}
          transition={{ duration: 0.3 }}
          className="w-full h-full rounded-full border border-white/20"
        />
      </motion.div>
    </>
  )
}
