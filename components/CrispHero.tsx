'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { COMMITTEES } from '../lib/committees'
import { AnimatedButtonText } from './AnimatedButtonText'
import { CommitteeLogo } from './CommitteeLogo'

type CrispHeroProps = {
  displayed: string
  done: boolean
}

const HERO_MEDIA = [
  {
    eyebrow: 'General Assembly',
    accent: 'linear-gradient(135deg, rgba(196,30,30,0.95), rgba(125,18,18,0.6))',
  },
  {
    eyebrow: 'World Health Organization',
    accent: 'linear-gradient(135deg, rgba(255,255,255,0.2), rgba(196,30,30,0.5))',
  },
  {
    eyebrow: 'Arab League',
    accent: 'linear-gradient(135deg, rgba(196,30,30,0.85), rgba(13,17,23,0.75))',
  },
  {
    eyebrow: 'Security Council',
    accent: 'linear-gradient(135deg, rgba(255,255,255,0.08), rgba(196,30,30,0.7))',
  },
  {
    eyebrow: 'ECOSOC',
    accent: 'linear-gradient(135deg, rgba(196,30,30,0.75), rgba(255,255,255,0.12))',
  },
]

export function CrispHero({ displayed, done }: CrispHeroProps) {
  const [loading, setLoading] = useState(true)
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState(1)

  const slides = useMemo(
    () =>
      COMMITTEES.map((committee, index) => ({
        ...committee,
        eyebrow: HERO_MEDIA[index]?.eyebrow ?? committee.name,
        accent: HERO_MEDIA[index]?.accent ?? 'linear-gradient(135deg, rgba(196,30,30,0.9), rgba(13,17,23,0.7))',
      })),
    []
  )

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setLoading(false)
    }, 2600)

    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (loading) return

    const interval = window.setInterval(() => {
      setDirection(1)
      setActiveIndex((current) => (current + 1) % slides.length)
    }, 4200)

    return () => window.clearInterval(interval)
  }, [loading, slides.length])

  const activeSlide = slides[activeIndex]

  const goToSlide = (index: number) => {
    if (index === activeIndex) return
    setDirection(index > activeIndex ? 1 : -1)
    setActiveIndex(index)
  }

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 140,
              background: '#0D1117',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
            }}
          >
            <motion.div
              initial={{ scale: 0.72, borderRadius: 36 }}
              animate={{ scale: 1, borderRadius: 0 }}
              transition={{ duration: 2, ease: [0.625, 0.05, 0, 1] }}
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'radial-gradient(circle at 35% 35%, rgba(196,30,30,0.22), transparent 30%), radial-gradient(circle at 70% 60%, rgba(255,255,255,0.08), transparent 22%), #0D1117',
              }}
            />

            <div style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12, padding: 24 }}>
              {slides.map((slide, index) => (
                <motion.div
                  key={slide.slug}
                  initial={{ x: '140%' }}
                  animate={{ x: '-140%' }}
                  transition={{ duration: 2.35, delay: index * 0.06, ease: [0.625, 0.05, 0, 1] }}
                  style={{
                    background: slide.accent,
                    borderRadius: 28,
                    opacity: 0.9,
                  }}
                />
              ))}
            </div>

            <div style={{ position: 'relative', zIndex: 2, width: 'min(1080px, calc(100vw - 48px))', padding: '0 12px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: 28, alignItems: 'center' }} className="two-col">
                <div>
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.18 }}
                    style={{
                      fontWeight: 700,
                      fontSize: 11,
                      letterSpacing: '0.18em',
                      textTransform: 'uppercase',
                      color: 'rgba(255,255,255,0.36)',
                      marginBottom: 18,
                    }}
                  >
                    FISDMUN II
                  </motion.div>
                  <motion.h1
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4, delay: 0.28 }}
                    style={{
                      fontWeight: 900,
                      fontSize: 'clamp(42px, 8vw, 112px)',
                      lineHeight: 0.9,
                      letterSpacing: '-0.05em',
                      color: '#FFFFFF',
                      marginBottom: 18,
                    }}
                  >
                    {['Heritage', 'MUN', '2026'].map((word, index) => (
                      <span key={word} style={{ display: 'block', overflow: 'hidden' }}>
                        <motion.span
                          initial={{ y: '115%' }}
                          animate={{ y: '0%' }}
                          transition={{ duration: 1, delay: 0.45 + index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                          style={{ display: 'inline-block' }}
                        >
                          {word}
                        </motion.span>
                      </span>
                    ))}
                  </motion.h1>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.95 }}
                    style={{
                      fontWeight: 400,
                      fontSize: 15,
                      lineHeight: 1.7,
                      color: 'rgba(255,255,255,0.58)',
                      maxWidth: 520,
                    }}
                  >
                    Displacement in the 21st Century. Five committees, one conference, and a full-day diplomacy experience hosted at Heritage High School.
                  </motion.p>
                </div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.8, rotate: -6 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ duration: 1.4, delay: 0.45, ease: [0.625, 0.05, 0, 1] }}
                  style={{
                    minHeight: 420,
                    borderRadius: 34,
                    overflow: 'hidden',
                    background: activeSlide.accent,
                    boxShadow: '0 26px 80px rgba(0,0,0,0.35)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    position: 'relative',
                  }}
                >
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(13,17,23,0.05), rgba(13,17,23,0.46))' }} />
                  <div style={{ position: 'absolute', inset: 22, border: '1px solid rgba(255,255,255,0.12)', borderRadius: 24 }} />
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <section
        className="hero-section"
        style={{
          minHeight: '100vh',
          background:
            'radial-gradient(circle at 70% 22%, rgba(196,30,30,0.22), transparent 24%), radial-gradient(circle at 24% 18%, rgba(255,255,255,0.08), transparent 18%), #0D1117',
          display: 'flex',
          alignItems: 'stretch',
          justifyContent: 'center',
          padding: '92px 48px 56px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.045) 1px, transparent 1px)',
            backgroundSize: '26px 26px',
            maskImage: 'linear-gradient(180deg, rgba(0,0,0,0.95), rgba(0,0,0,0.45))',
            pointerEvents: 'none',
          }}
        />

        <div style={{ width: 'min(1220px, 100%)', display: 'grid', gridTemplateColumns: 'minmax(320px, 560px) 1fr', gap: 36, alignItems: 'end', position: 'relative' }} className="two-col">
          <div style={{ paddingBottom: 12, zIndex: 2 }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: loading ? 0 : 1, y: loading ? 20 : 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '5px 14px',
                borderRadius: 100,
                border: '1px solid rgba(255,255,255,0.1)',
                fontWeight: 600,
                fontSize: 11,
                letterSpacing: '0.12em',
                color: 'rgba(255,255,255,0.45)',
                textTransform: 'uppercase',
                marginBottom: 28,
              }}
            >
              <motion.span
                animate={{ opacity: [1, 0.4, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                style={{ width: 6, height: 6, borderRadius: '50%', background: '#C41E1E', display: 'inline-block' }}
              />
              Heritage High School
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: loading ? 0 : 1, y: loading ? 32 : 0 }}
              transition={{ duration: 0.8, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontWeight: 900,
                fontSize: 'clamp(54px, 8vw, 112px)',
                lineHeight: 0.9,
                letterSpacing: '-0.05em',
                color: '#FFFFFF',
                marginBottom: 24,
              }}
            >
              {displayed}
              <span className={`typewriter-cursor${done ? ' done' : ''}`} style={{ color: '#C41E1E' }} />
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: loading ? 0 : 1, y: loading ? 24 : 0 }}
              transition={{ duration: 0.8, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontWeight: 400,
                fontSize: 16,
                lineHeight: 1.7,
                color: 'rgba(255,255,255,0.5)',
                maxWidth: 560,
                marginBottom: 34,
              }}
            >
              Displacement in the 21st Century: Rethinking Global Responsibility for Refugees and Immigrants. Five committees. One conference. Hosted by Heritage High School.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: loading ? 0 : 1, y: loading ? 18 : 0 }}
              transition={{ duration: 0.75, delay: 0.46 }}
              className="hero-buttons"
              style={{ display: 'flex', gap: 12, alignItems: 'center' }}
            >
              <Link href="/committees" style={{ textDecoration: 'none' }}>
                <motion.span
                  whileHover={{ scale: 1.04, backgroundColor: '#7F1D1D' }}
                  transition={{ duration: 0.2 }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '13px 28px',
                    borderRadius: 100,
                    background: '#C41E1E',
                    color: '#FFFFFF',
                    fontWeight: 700,
                    fontSize: 13,
                  }}
                >
                  <AnimatedButtonText text="View Committees" /> <ArrowRight size={14} />
                </motion.span>
              </Link>
              <Link
                href="/register"
                style={{
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '13px 24px',
                  borderRadius: 100,
                  border: '1px solid rgba(255,255,255,0.15)',
                  color: 'rgba(255,255,255,0.7)',
                  fontWeight: 500,
                  fontSize: 13,
                  background: 'rgba(255,255,255,0.03)',
                }}
              >
                <AnimatedButtonText text="Register Now" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: loading ? 0 : 1, y: loading ? 18 : 0 }}
              transition={{ duration: 0.8, delay: 0.56 }}
              style={{ display: 'flex', gap: 12, marginTop: 18, flexWrap: 'wrap' }}
            >
              {slides.map((slide, index) => (
                <button
                  key={slide.slug}
                  type="button"
                  onClick={() => goToSlide(index)}
                  style={{
                    appearance: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '10px 12px',
                    borderRadius: 999,
                    border: activeIndex === index ? '1px solid rgba(255,255,255,0.18)' : '1px solid rgba(255,255,255,0.08)',
                    background: activeIndex === index ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.03)',
                    color: '#FFFFFF',
                    cursor: 'pointer',
                  }}
                >
                  <CommitteeLogo short={slide.short} size={34} dark />
                  <span style={{ fontWeight: 700, fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: activeIndex === index ? '#FFFFFF' : 'rgba(255,255,255,0.58)' }}>
                    {slide.short}
                  </span>
                </button>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 28 }}
            animate={{ opacity: loading ? 0 : 1, x: loading ? 28 : 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            style={{ position: 'relative', minHeight: 640 }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: 36,
                background: 'linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))',
                border: '1px solid rgba(255,255,255,0.08)',
                backdropFilter: 'blur(12px)',
              }}
            />

            <div style={{ position: 'relative', padding: 18, height: '100%', display: 'grid', gridTemplateRows: '1fr auto', gap: 18 }}>
              <div style={{ position: 'relative', overflow: 'hidden', borderRadius: 28, minHeight: 520 }}>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeSlide.slug}
                    initial={{ x: `${direction * 100}%`, opacity: 0.6 }}
                    animate={{ x: '0%', opacity: 1 }}
                    exit={{ x: `${direction * -100}%`, opacity: 0.6 }}
                    transition={{ duration: 1.15, ease: [0.625, 0.05, 0, 1] }}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      overflow: 'hidden',
                      background: activeSlide.accent,
                    }}
                  >
                    <motion.div
                      initial={{ scale: 1.16 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0.92 }}
                      transition={{ duration: 1.15, ease: [0.625, 0.05, 0, 1] }}
                      style={{ position: 'absolute', inset: 0 }}
                    >
                      <div
                        style={{
                          position: 'absolute',
                          inset: 0,
                          background:
                            'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.22), transparent 20%), radial-gradient(circle at 78% 32%, rgba(13,17,23,0.45), transparent 22%), linear-gradient(180deg, rgba(13,17,23,0.02), rgba(13,17,23,0.42))',
                        }}
                      />
                      <div style={{ position: 'absolute', top: 20, left: 20, right: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <CommitteeLogo short={activeSlide.short} size={54} dark />
                        <span style={{ fontWeight: 700, fontSize: 10, letterSpacing: '0.12em', color: 'rgba(255,255,255,0.38)', textTransform: 'uppercase' }}>
                          {String(activeIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
                        </span>
                      </div>
                      <div style={{ position: 'absolute', left: 24, right: 24, bottom: 24 }}>
                        <div style={{ fontWeight: 700, fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.46)', marginBottom: 12 }}>
                          {activeSlide.eyebrow}
                        </div>
                        <div style={{ fontWeight: 900, fontSize: 'clamp(28px, 4vw, 48px)', lineHeight: 0.96, letterSpacing: '-0.04em', color: '#FFFFFF', marginBottom: 12 }}>
                          {activeSlide.name}
                        </div>
                        <div style={{ fontWeight: 400, fontSize: 14, lineHeight: 1.65, color: 'rgba(255,255,255,0.68)', maxWidth: 520 }}>
                          {activeSlide.topic}
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: 10 }}>
                {slides.map((slide, index) => (
                  <button
                    key={slide.slug}
                    type="button"
                    onClick={() => goToSlide(index)}
                    style={{
                      appearance: 'none',
                      border: activeIndex === index ? '1px solid rgba(255,255,255,0.2)' : '1px solid rgba(255,255,255,0.08)',
                      padding: 10,
                      borderRadius: 18,
                      background: activeIndex === index ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.03)',
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                  >
                    <div
                      style={{
                        height: 68,
                        borderRadius: 12,
                        background: slide.accent,
                        marginBottom: 10,
                        display: 'grid',
                        placeItems: 'center',
                      }}
                    >
                      <CommitteeLogo short={slide.short} size={34} dark />
                    </div>
                    <div style={{ fontWeight: 800, fontSize: 10, letterSpacing: '0.14em', color: activeIndex === index ? '#FFFFFF' : 'rgba(255,255,255,0.45)', textTransform: 'uppercase' }}>
                      {slide.short}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
