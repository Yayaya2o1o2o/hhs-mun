'use client'

import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function Cursor() {
  const [mounted, setMounted] = useState(false)
  const [isDesktop, setIsDesktop] = useState(false)
  const [hovering, setHovering] = useState(false)

  // Raw mouse position — updated immediately
  const mx = useMotionValue(-200)
  const my = useMotionValue(-200)

  // Dot: very fast spring — feels instant
  const dx = useSpring(mx, { stiffness: 900, damping: 40, mass: 0.1 })
  const dy = useSpring(my, { stiffness: 900, damping: 40, mass: 0.1 })

  // Ring: slower spring — creates the lag trail effect
  const rx = useSpring(mx, { stiffness: 280, damping: 30, mass: 0.4 })
  const ry = useSpring(my, { stiffness: 280, damping: 30, mass: 0.4 })

  useEffect(() => {
    setMounted(true)
    // Only show on true pointer devices (desktop), not touch
    setIsDesktop(window.matchMedia('(pointer: fine)').matches)
  }, [])

  useEffect(() => {
    if (!isDesktop) return

    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX)
      my.set(e.clientY)
    }

    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement
      const isInteractive =
        t.closest('a') ||
        t.closest('button') ||
        t.closest('[role="button"]') ||
        t.closest('[data-cursor="pointer"]') ||
        t.closest('.committee-card')
      setHovering(!!isInteractive)
    }

    // passive: true is critical for performance — no jank
    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseover', onOver, { passive: true })

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
    }
  }, [isDesktop, mx, my])

  if (!mounted || !isDesktop) return null

  return (
    <>
      {/* Dot — follows mouse almost instantly */}
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 7,
          height: 7,
          borderRadius: '50%',
          background: '#C41E1E',
          pointerEvents: 'none',
          zIndex: 99999,
          // x/y in framer-motion style = translateX/translateY
          x: dx,
          y: dy,
          // offset by half the dot size to center it on cursor
          marginLeft: -3.5,
          marginTop: -3.5,
          opacity: hovering ? 0.35 : 1,
          scale: hovering ? 1.5 : 1,
        }}
        transition={{ opacity: { duration: 0.15 }, scale: { duration: 0.2, ease: [0.16, 1, 0.3, 1] } }}
      />

      {/* Ring — lags behind with spring */}
      <motion.div
        animate={{
          width: hovering ? 50 : 32,
          height: hovering ? 50 : 32,
          marginLeft: hovering ? -25 : -16,
          marginTop: hovering ? -25 : -16,
          opacity: hovering ? 0.9 : 0.6,
        }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          borderRadius: '50%',
          border: '1.5px solid #C41E1E',
          pointerEvents: 'none',
          zIndex: 99998,
          x: rx,
          y: ry,
          marginLeft: -16,
          marginTop: -16,
        }}
      />
    </>
  )
}
