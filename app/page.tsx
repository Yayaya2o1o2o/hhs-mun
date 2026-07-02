'use client'

import Link from 'next/link'
import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, useMotionValue, useTransform, useScroll, useSpring, AnimatePresence } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ChevronDown, FileText } from 'lucide-react'
import { COMMITTEES } from '../lib/committees'
import { useTypewriter } from '../hooks/useTypewriter'
import { PositionPaperButton } from '../components/PositionPaperButton'
import { PositionPaperCountdownPopup } from '../components/PositionPaperCountdownPopup'
import { AnimatedButtonText } from '../components/AnimatedButtonText'
import { CrispHero } from '../components/CrispHero'
import { CommitteeLogo } from '../components/CommitteeLogo'

// ── Reveal variants ──────────────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: (delay = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] },
  }),
}

const fadeBlur = {
  hidden: { opacity: 0, filter: 'blur(8px)' },
  visible: (delay = 0) => ({
    opacity: 1, filter: 'blur(0px)',
    transition: { duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] },
  }),
}

const slideRight = {
  hidden: { opacity: 0, x: -30 },
  visible: (delay = 0) => ({
    opacity: 1, x: 0,
    transition: { duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] },
  }),
}

const scaleIn = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: (delay = 0) => ({
    opacity: 1, scale: 1,
    transition: { duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] },
  }),
}

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

// ── Reveal wrapper components ─────────────────────────────────────────────────
function FadeUp({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      custom={delay}
    >
      {children}
    </motion.div>
  )
}

function FadeBlur({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      variants={fadeBlur}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      custom={delay}
    >
      {children}
    </motion.div>
  )
}

function SlideRight({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      variants={slideRight}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      custom={delay}
    >
      {children}
    </motion.div>
  )
}

function ScaleIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      variants={scaleIn}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      custom={delay}
    >
      {children}
    </motion.div>
  )
}

// ── Stat counter ──────────────────────────────────────────────────────────────
function StatCounter({ value, label }: { value: string; label: string }) {
  const [count, setCount] = useState(0)
  const [triggered, setTriggered] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const numericValue = parseInt(value.replace(/\D/g, '')) || 0
  const suffix = value.replace(/[0-9]/g, '')

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !triggered) {
          setTriggered(true)
          let start = 0
          const steps = 40
          const increment = numericValue / steps
          const timer = setInterval(() => {
            start += increment
            if (start >= numericValue) {
              setCount(numericValue)
              clearInterval(timer)
            } else {
              setCount(Math.floor(start))
            }
          }, 30)
        }
      },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [numericValue, triggered])

  return (
    <div ref={ref}>
      <span style={{ fontWeight: 700, fontSize: 18, color: '#FFFFFF' }}>
        {numericValue > 0 ? `${count}${suffix}` : value}
      </span>
    </div>
  )
}

// ── Nav ───────────────────────────────────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <>
      <motion.nav
        className="nav-shell"
        animate={{ height: scrolled ? 54 : 64 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'fixed', top: 16, left: 24, right: 24, zIndex: 50,
          padding: '0 22px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          background: scrolled ? 'rgba(248,245,239,0.72)' : 'rgba(248,245,239,0.58)',
          backdropFilter: scrolled ? 'blur(28px)' : 'blur(22px)',
          WebkitBackdropFilter: scrolled ? 'blur(28px)' : 'blur(22px)',
          border: '1px solid rgba(255,255,255,0.38)',
          borderRadius: 999,
          transition: 'background 0.3s, box-shadow 0.3s, border-color 0.3s',
          boxShadow: scrolled ? '0 16px 44px rgba(13,17,23,0.14)' : '0 12px 34px rgba(13,17,23,0.1)',
        }}
      >
        <Link href="/" style={{ textDecoration: 'none' }}>
          <motion.span
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
            style={{
              fontWeight: 900, fontSize: 17, letterSpacing: '-0.01em',
              color: '#0D1117', display: 'inline-block',
            }}
          >
            HHS <span style={{ color: '#C41E1E' }}>MUN</span>
          </motion.span>
        </Link>

        <div className="nav-desktop-links" style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
          {[
            { label: 'Committees', href: '/committees' },
            { label: 'Country Matrix', href: '/matrix' },
            { label: 'About', href: '/about' },
          ].map(l => (
            <Link key={l.href} href={l.href} style={{ textDecoration: 'none', position: 'relative' }}>
              <motion.span
                style={{
                  fontWeight: 500, fontSize: 13,
                  color: 'rgba(13,17,23,0.5)',
                  display: 'block',
                }}
                whileHover={{ color: '#0D1117' }}
                transition={{ duration: 0.15 }}
              >
                {l.label}
                <motion.span
                  style={{
                    position: 'absolute', bottom: -2, left: 0,
                    height: 1, background: '#0D1117',
                    originX: 0,
                  }}
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                />
              </motion.span>
            </Link>
          ))}
        </div>

        <div className="nav-register-btn" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <PositionPaperButton />
          <Link href="/register" style={{ textDecoration: 'none' }}>
            <motion.span
              whileHover={{ scale: 1.04, backgroundColor: '#7F1D1D' }}
              transition={{ duration: 0.2 }}
              style={{
                display: 'inline-block',
                fontWeight: 700, fontSize: 12,
                padding: '9px 22px', borderRadius: 100,
                background: '#C41E1E', color: '#FFFFFF',
                letterSpacing: '0.02em',
              }}
            >
              <AnimatedButtonText text="Register" />
            </motion.span>
          </Link>
        </div>

        {/* Hamburger — mobile only */}
        <button
          className="nav-hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          <motion.div
            animate={menuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.22 }}
            style={{ width: 22, height: 2, background: '#0D1117', borderRadius: 1, marginBottom: 5 }}
          />
          <motion.div
            animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.22 }}
            style={{ width: 22, height: 2, background: '#0D1117', borderRadius: 1, marginBottom: 5 }}
          />
          <motion.div
            animate={menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.22 }}
            style={{ width: 22, height: 2, background: '#0D1117', borderRadius: 1 }}
          />
        </button>
      </motion.nav>

      {/* Mobile dropdown menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="nav-mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'fixed', left: 0, right: 0, zIndex: 49,
              margin: '0 20px',
              top: scrolled ? 78 : 88,
              background: 'rgba(248,245,239,0.9)', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)',
              border: '1px solid rgba(255,255,255,0.42)',
              borderRadius: 28,
              boxShadow: '0 18px 48px rgba(13,17,23,0.14)',
              padding: '8px 20px 24px',
              flexDirection: 'column',
            }}
          >
            {[
              { label: 'Committees', href: '/committees' },
              { label: 'Country Matrix', href: '/matrix' },
              { label: 'About', href: '/about' },
            ].map(l => (
              <Link
                key={l.href} href={l.href}
                onClick={() => setMenuOpen(false)}
                style={{
                  textDecoration: 'none', fontWeight: 600, fontSize: 16,
                  color: '#0D1117', padding: '14px 0',
                  borderBottom: '1px solid rgba(13,17,23,0.05)',
                  display: 'block',
                }}
              >
                {l.label}
              </Link>
            ))}
            <div style={{ marginTop: 20, display: 'grid', gap: 12 }}>
              <PositionPaperButton mobile />
              <Link href="/register" onClick={() => setMenuOpen(false)} style={{ textDecoration: 'none' }}>
                <span style={{
                  display: 'inline-block',
                  fontWeight: 700, fontSize: 14,
                  padding: '12px 28px', borderRadius: 100,
                  background: '#C41E1E', color: '#FFFFFF',
                }}>
                  <AnimatedButtonText text="Register Now" />
                </span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

// ── Committee card ─────────────────────────────────────────────────────────────
function CommitteeCard({ c, index }: { c: typeof COMMITTEES[0]; index: number }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }, [])

  return (
    <ScaleIn delay={index * 0.07}>
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ scale: 1.02, y: -4 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'relative',
          border: '1px solid rgba(13,17,23,0.07)',
          background: '#FFFFFF',
          overflow: 'hidden',
          height: '100%',
          boxShadow: isHovered
            ? '0 20px 48px rgba(13,17,23,0.12), 0 4px 16px rgba(13,17,23,0.08)'
            : '0 2px 8px rgba(13,17,23,0.04)',
          transition: 'box-shadow 0.3s ease',
        }}
        className="committee-card"
      >
        {/* Inner glow that follows mouse */}
        {isHovered && (
          <div
            style={{
              position: 'absolute',
              width: 200,
              height: 200,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(196,30,30,0.06) 0%, transparent 70%)',
              pointerEvents: 'none',
              left: mousePos.x - 100,
              top: mousePos.y - 100,
              transition: 'none',
            }}
          />
        )}

        <div style={{ display: 'block', padding: '36px 32px 24px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 20 }}>
            <motion.div whileHover={{ scale: 1.06, rotate: -2 }} transition={{ duration: 0.22 }}>
              <Link
                href={`/committees/${c.slug}`}
                aria-label={`Open ${c.name}`}
                style={{
                  textDecoration: 'none',
                  display: 'inline-flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <CommitteeLogo short={c.short} size={78} />
                <span style={{
                  fontWeight: 800,
                  fontSize: 10,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: '#C41E1E',
                }}>
                  Open
                </span>
              </Link>
            </motion.div>
            <span style={{ fontWeight: 500, fontSize: 11, color: 'rgba(13,17,23,0.3)', paddingTop: 4 }}>{c.num}</span>
          </div>

          <Link href={`/committees/${c.slug}`} style={{ textDecoration: 'none', display: 'block' }}>
            <h3 style={{
              fontWeight: 800, fontSize: 22, color: '#0D1117',
              lineHeight: 1.2, marginBottom: 12,
            }}>
              {c.name}
            </h3>

            <p style={{
              fontWeight: 400, fontSize: 13, lineHeight: 1.6,
              color: 'rgba(13,17,23,0.5)', marginBottom: 24,
            }}>
              {c.topic.length > 90 ? c.topic.slice(0, 90) + '...' : c.topic}
            </p>

            <div style={{
              display: 'flex', alignItems: 'center', gap: 6,
              paddingTop: 16, paddingBottom: 16,
              borderTop: '1px solid rgba(13,17,23,0.07)',
              color: 'rgba(13,17,23,0.45)', fontSize: 12, fontWeight: 600,
            }}>
              <span>View Committee</span>
              <motion.span
                animate={isHovered ? { rotate: 45 } : { rotate: 0 }}
                transition={{ duration: 0.25 }}
                style={{ display: 'inline-flex' }}
              >
                <ArrowUpRight size={13} style={{ color: '#C41E1E' }} />
              </motion.span>
            </div>
          </Link>
        </div>

        {/* Background Guide button — separate from card link */}
        <div style={{ padding: '0 32px 28px' }}>
          <a
            href={c.pdf}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 7 }}
          >
            <motion.span
              whileHover={{ x: 2 }}
              transition={{ duration: 0.2 }}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 7,
                padding: '8px 16px', borderRadius: 100,
                background: 'rgba(196,30,30,0.07)',
                border: '1px solid rgba(196,30,30,0.15)',
                fontWeight: 700, fontSize: 11,
                color: '#C41E1E', letterSpacing: '0.04em',
                textTransform: 'uppercase',
              }}
            >
              <FileText size={11} />
              Background Guide
              <motion.span
                initial={{ x: 0 }}
                whileHover={{ x: 3 }}
                transition={{ duration: 0.2 }}
                style={{ display: 'inline-flex' }}
              >
                <ArrowUpRight size={11} />
              </motion.span>
            </motion.span>
          </a>
        </div>
      </motion.div>
    </ScaleIn>
  )
}

const FAQS = [
  {
    eyebrow: 'Meals',
    question: 'Will lunch be provided?',
    answer:
      'Yes. Lunch will be provided during the conference, and it will be pizza with both vegetarian and non-vegetarian options available.',
  },
  {
    eyebrow: 'Position Papers',
    question: 'Do position papers need citations or sources?',
    answer:
      'No. Position papers for this conference do not need formal citations or source lists.',
  },
  {
    eyebrow: 'Arab League',
    question: 'How should Arab League delegations submit their position paper?',
    answer:
      'For Arab League only, one delegate may submit the position paper on behalf of the entire delegation.',
  },
  {
    eyebrow: 'Competition',
    question: 'Do we need to submit a position paper in order to compete?',
    answer:
      'No. A position paper is not required in order to compete, but it is very highly recommended.',
  },
  {
    eyebrow: 'Registration',
    question: 'Are refunds available after registration?',
    answer:
      'No. Registration fees are non-refundable.',
  },
]

const SCHEDULE = [
  {
    label: 'Opening Ceremony & Registration',
    time: '7:00 AM - 8:00 AM',
    title: 'Registration',
    description:
      'Officers from FISD MUN schools will register the number of competitors who arrive and distribute lanyards.',
  },
  {
    label: 'Opening Ceremony',
    time: '8:15 AM - 8:45 AM',
    title: 'Opening Ceremony',
    description:
      'The conference will open with a guest speaker addressing delegates before committee sessions begin.',
  },
  {
    label: 'Transition',
    time: '8:45 AM',
    title: 'Dismissal from Ceremony',
    description:
      'Chairs will direct delegates to their committee rooms.',
  },
  {
    label: 'Block 1',
    time: '9:00 AM - 11:50 AM',
    title: 'First Block of Conference',
    description:
      'Delegates will debate the first topic of their committee and work to pass resolutions.',
  },
  {
    label: 'Lunch Break',
    time: '12:00 PM - 1:00 PM',
    title: 'Lunch',
    description:
      'Competitors, volunteers, and the Secretariat will eat lunch in the cafeteria.',
  },
  {
    label: 'Block 2',
    time: '1:10 PM - 4:00 PM',
    title: 'Second Block of Conference',
    description:
      'Delegates will debate the second topic of their committee and work to pass resolutions.',
  },
  {
    label: 'Cookie Social',
    time: '4:00 PM - 4:30 PM',
    title: 'Cookie Social',
    description:
      'Delegates will be provided cookies while the Secretariat and volunteers prepare the cafeteria for the closing ceremony and awards.',
  },
  {
    label: 'Closing Ceremony',
    time: '4:30 PM - 4:45 PM',
    title: 'Closing Remarks',
    description:
      'The Secretariat will give closing remarks on how the conference went.',
  },
  {
    label: 'Awards',
    time: '4:45 PM - 5:00 PM',
    title: 'Awards',
    description:
      'Committee chairs will present awards to recipients.',
  },
  {
    label: 'Dismissal',
    time: '5:00 PM - 5:20 PM',
    title: 'Building Cleared',
    description:
      'Students may take pictures and wait for pickup before the building is fully cleared.',
  },
]

function FAQItem({
  item,
  index,
  open,
  onToggle,
}: {
  item: (typeof FAQS)[0]
  index: number
  open: boolean
  onToggle: () => void
}) {
  return (
    <FadeUp delay={index * 0.06}>
      <motion.button
        type="button"
        onClick={onToggle}
        whileHover={{ y: -2 }}
        transition={{ duration: 0.22 }}
        style={{
          width: '100%',
          textAlign: 'left',
          border: '1px solid rgba(13,17,23,0.08)',
          background: open ? '#0D1117' : '#FFFFFF',
          color: open ? '#FFFFFF' : '#0D1117',
          padding: '22px 24px',
          cursor: 'pointer',
          boxShadow: open ? '0 18px 42px rgba(13,17,23,0.18)' : '0 8px 20px rgba(13,17,23,0.05)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 20 }}>
          <div>
            <span
              style={{
                display: 'inline-block',
                marginBottom: 10,
                fontWeight: 800,
                fontSize: 10,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: open ? 'rgba(255,255,255,0.42)' : '#C41E1E',
              }}
            >
              {item.eyebrow}
            </span>
            <div style={{ fontWeight: 800, fontSize: 22, lineHeight: 1.15, letterSpacing: '-0.02em' }}>
              {item.question}
            </div>
          </div>
          <motion.span
            animate={{ rotate: open ? 180 : 0, backgroundColor: open ? '#C41E1E' : 'rgba(196,30,30,0.08)' }}
            transition={{ duration: 0.25 }}
            style={{
              width: 42,
              height: 42,
              borderRadius: '50%',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              color: open ? '#FFFFFF' : '#C41E1E',
            }}
          >
            <ChevronDown size={18} />
          </motion.span>
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              style={{ overflow: 'hidden' }}
            >
              <div
                style={{
                  marginTop: 18,
                  paddingTop: 18,
                  borderTop: '1px solid rgba(255,255,255,0.1)',
                  fontWeight: 400,
                  fontSize: 15,
                  lineHeight: 1.75,
                  color: 'rgba(255,255,255,0.72)',
                  maxWidth: 760,
                }}
              >
                {item.answer}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </FadeUp>
  )
}

// ── Main page ──────────────────────────────────────────────────────────────────
function FAQFloatButton() {
  const scrollToFaqs = () => {
    document.getElementById('faqs')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <motion.button
      type="button"
      onClick={scrollToFaqs}
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
      style={{
        position: 'fixed',
        right: 20,
        bottom: 24,
        zIndex: 45,
        appearance: 'none',
        border: '1px solid rgba(255,255,255,0.36)',
        background: 'rgba(13,17,23,0.88)',
        color: '#FFFFFF',
        borderRadius: 999,
        padding: '12px 16px',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        fontWeight: 800,
        fontSize: 12,
        letterSpacing: '0.06em',
        textTransform: 'uppercase',
        boxShadow: '0 16px 36px rgba(13,17,23,0.22)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        cursor: 'pointer',
      }}
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      FAQs
      <motion.span animate={{ y: [0, 2, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}>
        <ChevronDown size={14} />
      </motion.span>
    </motion.button>
  )
}

export default function Home() {
  const { displayed, done } = useTypewriter('FISDMUN II.', 55, 600)
  const [openFaq, setOpenFaq] = useState(0)

  // Cursor parallax for hero bg
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const bgX = useTransform(mouseX, [0, 1], [-15, 15])
  const bgY = useTransform(mouseY, [0, 1], [-15, 15])
  const bgXSpring = useSpring(bgX, { stiffness: 50, damping: 20 })
  const bgYSpring = useSpring(bgY, { stiffness: 50, damping: 20 })

  // Scroll-linked hero fade
  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])
  const heroScale = useTransform(scrollYProgress, [0, 0.6], [1, 0.97])

  // Parallax scroll for dark section glow
  const { scrollY } = useScroll()
  const glowY = useTransform(scrollY, [0, 2000], [0, 200])

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
    mouseX.set((e.clientX - rect.left) / rect.width)
    mouseY.set((e.clientY - rect.top) / rect.height)
  }

  return (
    <div style={{ background: '#F8F5EF' }}>
      <PositionPaperCountdownPopup />
      <FAQFloatButton />
      <Nav />

      {/* ── HERO ────────────────────────────────────────────────────────────── */}
      <CrispHero displayed={displayed} done={done} />

      {false && <motion.section
        ref={heroRef}
        className="hero-section"
        onMouseMove={handleMouseMove}
        style={{
          minHeight: '100vh', background: '#0D1117',
          display: 'flex', flexDirection: 'column',
          alignItems: 'flex-start', justifyContent: 'flex-end',
          padding: '0 48px 72px',
          position: 'relative', overflow: 'hidden',
          opacity: heroOpacity,
          scale: heroScale,
        }}
      >
        {/* Dot grid texture */}
        <motion.div
          style={{
            position: 'absolute', inset: 0,
            backgroundImage: 'radial-gradient(rgba(196,30,30,0.07) 1px, transparent 1px)',
            backgroundSize: '32px 32px', pointerEvents: 'none',
            x: bgXSpring, y: bgYSpring,
          }}
        />

        {/* Crimson ambient glow — pulses */}
        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.12, 0.2, 0.12] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute', bottom: '15%', left: '35%',
            width: 900, height: 550,
            background: 'radial-gradient(ellipse, rgba(196,30,30,0.18) 0%, transparent 65%)',
            pointerEvents: 'none',
          }}
        />

        {/* Floating ambient circles */}
        <motion.div
          animate={{ y: [0, -22, 0], rotate: [0, 8, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute', top: '15%', right: '12%',
            width: 280, height: 280, borderRadius: '50%',
            border: '1px solid rgba(196,30,30,0.08)',
            background: 'rgba(196,30,30,0.04)',
            pointerEvents: 'none',
          }}
        />
        <motion.div
          animate={{ y: [0, 16, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          style={{
            position: 'absolute', top: '35%', right: '28%',
            width: 120, height: 120, borderRadius: '50%',
            border: '1px solid rgba(255,255,255,0.04)',
            pointerEvents: 'none',
          }}
        />
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          style={{
            position: 'absolute', bottom: '25%', left: '8%',
            width: 60, height: 60, borderRadius: '50%',
            background: 'rgba(196,30,30,0.05)',
            pointerEvents: 'none',
          }}
        />

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '5px 14px', borderRadius: 100,
            border: '1px solid rgba(255,255,255,0.1)',
            fontWeight: 600, fontSize: 11, letterSpacing: '0.12em',
            color: 'rgba(255,255,255,0.45)', textTransform: 'uppercase',
            marginBottom: 40,
          }}
        >
          <motion.span
            animate={{ opacity: [1, 0.4, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{ width: 6, height: 6, borderRadius: '50%', background: '#C41E1E', display: 'inline-block' }}
          />
          Heritage High School
        </motion.div>

        {/* Typewriter headline */}
        <h1
          style={{
            fontWeight: 900,
            fontSize: 'clamp(64px, 10vw, 140px)',
            lineHeight: 0.9, letterSpacing: '-0.04em',
            color: '#FFFFFF', marginBottom: 32, maxWidth: 1100,
          }}
        >
          {displayed}
          <span
            className={`typewriter-cursor${done ? ' done' : ''}`}
            style={{ color: '#C41E1E' }}
          />
        </h1>

        {/* Subtext — fades in after typing starts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          style={{ maxWidth: 600, marginBottom: 48 }}
        >
          <p style={{
            fontWeight: 400, fontSize: 16, lineHeight: 1.65,
            color: 'rgba(255,255,255,0.4)',
          }}>
            Displacement in the 21st Century: Rethinking Global Responsibility for Refugees and Immigrants. Five committees. One conference. Hosted by Heritage High School.
          </p>
        </motion.div>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="hero-buttons"
          style={{ display: 'flex', gap: 12, alignItems: 'center' }}
        >
          <Link href="/committees" style={{ textDecoration: 'none' }}>
            <motion.span
              whileHover={{ scale: 1.04, backgroundColor: '#7F1D1D' }}
              transition={{ duration: 0.2 }}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                padding: '13px 28px', borderRadius: 100,
                background: '#C41E1E', color: '#FFFFFF',
                fontWeight: 700, fontSize: 13,
              }}
            >
              <AnimatedButtonText text="View Committees" /> <ArrowRight size={14} />
            </motion.span>
          </Link>
          <Link href="/register" style={{
            textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '13px 24px', borderRadius: 100,
            border: '1px solid rgba(255,255,255,0.15)',
            color: 'rgba(255,255,255,0.6)', fontWeight: 500, fontSize: 13,
          }}>
            <AnimatedButtonText text="Register Now" />
          </Link>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="scroll-indicator"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{
            position: 'absolute', bottom: 32, right: 48,
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
          }}
        >
          <div style={{ width: 1, height: 40, background: 'linear-gradient(180deg, rgba(196,30,30,0.8), transparent)' }} />
          <span style={{
            fontWeight: 600, fontSize: 9, letterSpacing: '0.2em',
            color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase',
            writingMode: 'vertical-rl',
          }}>Scroll</span>
        </motion.div>
      </motion.section>}

      {/* ── THEME BAND ─────────────────────────────────────────────────────── */}
      <section className="site-section" style={{ background: '#C41E1E', padding: '28px 48px', overflow: 'hidden' }}>
        <SlideRight>
          <p style={{
            fontWeight: 700, fontSize: 'clamp(14px, 2vw, 20px)',
            color: 'rgba(255,255,255,0.9)', letterSpacing: '-0.01em',
            maxWidth: 900,
          }}>
            "Displacement in the 21st Century: Rethinking Global Responsibility for Refugees and Immigrants"
          </p>
        </SlideRight>
      </section>

      {/* ── COMMITTEES ─────────────────────────────────────────────────────── */}
      <section className="site-section" style={{ padding: '64px 48px', background: '#F8F5EF' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 48, flexWrap: 'wrap', gap: 20 }}>
            <div>
              <SlideRight>
                <span style={{
                  fontWeight: 700, fontSize: 11, letterSpacing: '0.16em',
                  color: '#C41E1E', textTransform: 'uppercase', display: 'block', marginBottom: 12,
                }}>
                  Committees
                </span>
              </SlideRight>
              <SlideRight delay={0.05}>
                <h2 style={{
                  fontWeight: 900, fontSize: 'clamp(36px, 5vw, 60px)',
                  lineHeight: 0.95, letterSpacing: '-0.03em', color: '#0D1117',
                }}>
                  Five topics.<br />
                  <span style={{ color: 'rgba(13,17,23,0.22)' }}>One conversation.</span>
                </h2>
              </SlideRight>
            </div>
            <FadeBlur delay={0.1}>
              <Link href="/committees" style={{
                textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 6,
                fontWeight: 600, fontSize: 12, color: 'rgba(13,17,23,0.4)',
              }}>
                View all <ArrowUpRight size={13} />
              </Link>
            </FadeBlur>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="committee-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: 2,
            }}
          >
            {COMMITTEES.map((c, i) => (
              <CommitteeCard key={c.slug} c={c} index={i} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── INFO STRIP ─────────────────────────────────────────────────────── */}
      <section className="site-section" style={{ background: '#0D1117', padding: '64px 48px', position: 'relative', overflow: 'hidden' }}>
        {/* Radial glow that shifts on scroll */}
        <motion.div
          style={{
            position: 'absolute', top: -100, left: '20%',
            width: 600, height: 400,
            background: 'radial-gradient(ellipse, rgba(196,30,30,0.1) 0%, transparent 70%)',
            pointerEvents: 'none',
            y: glowY,
          }}
        />
        <div className="info-strip" style={{
          maxWidth: 1100, margin: '0 auto',
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 48,
          position: 'relative',
        }}>
          {[
            { label: 'Conference Date', val: 'April 11, 2026', numeric: '' },
            { label: 'Host School', val: 'Heritage High School', numeric: '' },
            { label: 'District', val: 'Frisco ISD', numeric: '' },
            { label: 'Format', val: 'In-Person', numeric: '' },
            { label: 'Committees', val: '5', numeric: '5' },
            { label: 'Theme', val: 'Displacement & Refugees', numeric: '' },
          ].map((item, i) => (
            <FadeUp key={item.label} delay={i * 0.05}>
              <div>
                <span style={{
                  fontWeight: 600, fontSize: 10, letterSpacing: '0.14em',
                  color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase',
                  display: 'block', marginBottom: 8,
                }}>
                  {item.label}
                </span>
                {item.numeric ? (
                  <StatCounter value={item.val} label={item.label} />
                ) : (
                  <span style={{ fontWeight: 700, fontSize: 18, color: '#FFFFFF' }}>{item.val}</span>
                )}
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ── COUNTRY MATRIX ─────────────────────────────────────────────────── */}
      <section className="site-section" style={{ padding: '64px 48px', background: '#F8F5EF' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 48, flexWrap: 'wrap', gap: 20 }}>
            <div>
              <SlideRight>
                <span style={{
                  fontWeight: 700, fontSize: 11, letterSpacing: '0.16em',
                  color: '#C41E1E', textTransform: 'uppercase', display: 'block', marginBottom: 12,
                }}>Country Matrix</span>
              </SlideRight>
              <SlideRight delay={0.05}>
                <h2 style={{
                  fontWeight: 900, fontSize: 'clamp(34px, 4.5vw, 52px)',
                  lineHeight: 0.95, letterSpacing: '-0.03em', color: '#0D1117',
                }}>
                  Delegate<br /><span style={{ color: 'rgba(13,17,23,0.22)' }}>Assignments.</span>
                </h2>
              </SlideRight>
            </div>
            <FadeBlur delay={0.1}>
              <Link href="/matrix" style={{
                textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 6,
                fontWeight: 600, fontSize: 12, color: 'rgba(13,17,23,0.4)',
              }}>
                Full matrix <ArrowUpRight size={13} />
              </Link>
            </FadeBlur>
          </div>
          <FadeUp delay={0.1}>
            <div style={{
              border: '1px solid rgba(13,17,23,0.08)', borderRadius: 4,
              overflow: 'hidden', background: '#FFFFFF', height: 420,
            }}>
              <iframe
                src="https://docs.google.com/spreadsheets/d/1gZxOGHmVPeCJI1n5uKv2ZJ49LD1Bd3cZbWfxRDxBtng/htmlview?widget=true"
                style={{ width: '100%', height: '100%', border: 'none' }}
                title="FISDMUN II Country Matrix Preview"
              />
            </div>
            <div style={{ marginTop: 12, textAlign: 'right' }}>
              <Link href="/matrix" style={{
                textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 6,
                fontWeight: 600, fontSize: 12, color: '#C41E1E',
              }}>
                Open full matrix <ArrowUpRight size={12} />
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────────────────────────── */}
      <section className="site-section" style={{ padding: '78px 48px', background: '#0D1117', position: 'relative', overflow: 'hidden' }}>
        <motion.div
          animate={{ x: [0, -20, 0], y: [0, 18, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            top: -80,
            left: '6%',
            width: 420,
            height: 420,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(196,30,30,0.14) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />
        <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative' }}>
          <div className="two-col" style={{ display: 'grid', gridTemplateColumns: 'minmax(280px, 360px) 1fr', gap: 40, alignItems: 'start' }}>
            <div>
              <SlideRight>
                <span style={{
                  fontWeight: 700,
                  fontSize: 11,
                  letterSpacing: '0.16em',
                  color: 'rgba(255,255,255,0.34)',
                  textTransform: 'uppercase',
                  display: 'block',
                  marginBottom: 14,
                }}>
                  Schedule
                </span>
              </SlideRight>
              <SlideRight delay={0.05}>
                <h2 style={{
                  fontWeight: 900,
                  fontSize: 'clamp(38px, 5vw, 64px)',
                  lineHeight: 0.92,
                  letterSpacing: '-0.04em',
                  color: '#FFFFFF',
                  marginBottom: 18,
                }}>
                  Conference
                  <br />
                  <span style={{ color: '#C41E1E' }}>Schedule.</span>
                </h2>
              </SlideRight>
              <FadeBlur delay={0.1}>
                <p style={{
                  fontWeight: 400,
                  fontSize: 15,
                  lineHeight: 1.75,
                  color: 'rgba(255,255,255,0.56)',
                  maxWidth: 320,
                  marginBottom: 24,
                }}>
                  Total estimated conference time: 10 hours. From registration through awards, this is the full day flow delegates should expect.
                </p>
              </FadeBlur>
              <FadeUp delay={0.16}>
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  padding: '10px 16px',
                  borderRadius: 999,
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  color: '#FFFFFF',
                  fontWeight: 700,
                  fontSize: 12,
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                }}>
                  Conference Day Timeline
                </div>
              </FadeUp>
            </div>

            <div style={{ display: 'grid', gap: 14 }}>
              {SCHEDULE.map((item, index) => (
                <FadeUp key={`${item.time}-${item.title}`} delay={index * 0.04}>
                  <motion.div
                    whileHover={{ x: 6 }}
                    transition={{ duration: 0.22 }}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '150px 1fr',
                      gap: 18,
                      padding: '20px 20px 20px 0',
                      borderTop: index === 0 ? '1px solid rgba(255,255,255,0.08)' : 'none',
                      borderBottom: '1px solid rgba(255,255,255,0.08)',
                    }}
                  >
                    <div style={{ paddingLeft: 18, borderLeft: '2px solid rgba(196,30,30,0.9)' }}>
                      <div style={{ fontWeight: 800, fontSize: 12, color: '#FFFFFF', lineHeight: 1.45 }}>{item.time}</div>
                      <div style={{ fontWeight: 700, fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.32)', marginTop: 7 }}>
                        {item.label}
                      </div>
                    </div>
                    <div>
                      <div style={{ fontWeight: 800, fontSize: 22, lineHeight: 1.1, letterSpacing: '-0.02em', color: '#FFFFFF', marginBottom: 8 }}>
                        {item.title}
                      </div>
                      <div style={{ fontWeight: 400, fontSize: 14, lineHeight: 1.75, color: 'rgba(255,255,255,0.6)', maxWidth: 700 }}>
                        {item.description}
                      </div>
                    </div>
                  </motion.div>
                </FadeUp>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="site-section" style={{ padding: '96px 48px', background: '#C41E1E', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        {/* Glow pulse */}
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.15, 0.28, 0.15] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute', inset: 0,
            background: 'radial-gradient(ellipse at 50% 50%, rgba(255,255,255,0.2) 0%, transparent 65%)',
            pointerEvents: 'none',
          }}
        />
        <div style={{ position: 'relative' }}>
          <FadeUp>
            <h2 style={{
              fontWeight: 900, fontSize: 'clamp(44px, 7vw, 88px)',
              lineHeight: 0.9, letterSpacing: '-0.04em',
              color: '#FFFFFF', marginBottom: 24,
            }}>
              Ready to<br />compete?
            </h2>
          </FadeUp>
          <FadeBlur delay={0.1}>
            <p style={{
              fontWeight: 400, fontSize: 16, color: 'rgba(255,255,255,0.7)',
              maxWidth: 360, margin: '0 auto 40px',
            }}>
              Represent your country. Debate global issues. Make your mark at FISDMUN II.
            </p>
          </FadeBlur>
          <FadeUp delay={0.2}>
            <Link href="/register" style={{ textDecoration: 'none' }}>
              <motion.span
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 10,
                  padding: '15px 36px', borderRadius: 100,
                  background: '#FFFFFF', color: '#C41E1E',
                  fontWeight: 800, fontSize: 14,
                }}
              >
                <AnimatedButtonText text="Register Now" /> <ArrowRight size={15} />
              </motion.span>
            </Link>
          </FadeUp>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────────────────────────── */}
      <section id="faqs" className="site-section" style={{ padding: '72px 48px', background: '#F4EFE6', position: 'relative', overflow: 'hidden' }}>
        <motion.div
          animate={{ x: [0, 18, 0], y: [0, -10, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            top: 40,
            right: '8%',
            width: 360,
            height: 360,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(196,30,30,0.12) 0%, transparent 68%)',
            pointerEvents: 'none',
          }}
        />
        <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative' }}>
          <div className="two-col" style={{ display: 'grid', gridTemplateColumns: 'minmax(280px, 380px) 1fr', gap: 36, alignItems: 'start' }}>
            <div>
              <SlideRight>
                <span
                  style={{
                    fontWeight: 700,
                    fontSize: 11,
                    letterSpacing: '0.16em',
                    color: '#C41E1E',
                    textTransform: 'uppercase',
                    display: 'block',
                    marginBottom: 14,
                  }}
                >
                  FAQ
                </span>
              </SlideRight>
              <SlideRight delay={0.05}>
                <h2
                  style={{
                    fontWeight: 900,
                    fontSize: 'clamp(36px, 5vw, 62px)',
                    lineHeight: 0.92,
                    letterSpacing: '-0.04em',
                    color: '#0D1117',
                    marginBottom: 18,
                  }}
                >
                  The details
                  <br />
                  delegates ask
                  <span style={{ color: '#C41E1E' }}> first.</span>
                </h2>
              </SlideRight>
              <FadeBlur delay={0.12}>
                <p
                  style={{
                    fontWeight: 400,
                    fontSize: 15,
                    lineHeight: 1.75,
                    color: 'rgba(13,17,23,0.58)',
                    maxWidth: 340,
                    marginBottom: 26,
                  }}
                >
                  Quick answers on meals, position papers, and what delegates actually need to submit before conference day.
                </p>
              </FadeBlur>
              <FadeUp delay={0.18}>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '10px 16px',
                    borderRadius: 999,
                    background: '#0D1117',
                    color: '#FFFFFF',
                    fontWeight: 700,
                    fontSize: 12,
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                  }}
                >
                  Conference Essentials
                </div>
              </FadeUp>
            </div>

            <div style={{ display: 'grid', gap: 14 }}>
              {FAQS.map((item, index) => (
                <FAQItem
                  key={item.question}
                  item={item}
                  index={index}
                  open={openFaq === index}
                  onToggle={() => setOpenFaq(openFaq === index ? -1 : index)}
                />
              ))}

              <FadeUp delay={0.24}>
                <div
                  style={{
                    border: '1px solid rgba(13,17,23,0.08)',
                    background: '#FFFFFF',
                    padding: '20px 22px',
                  }}
                >
                  <div
                    style={{
                      fontWeight: 800,
                      fontSize: 12,
                      letterSpacing: '0.12em',
                      color: '#C41E1E',
                      textTransform: 'uppercase',
                      marginBottom: 10,
                    }}
                  >
                    Need another answer?
                  </div>
                  <p
                    style={{
                      margin: '0 0 14px',
                      fontWeight: 500,
                      fontSize: 14,
                      lineHeight: 1.7,
                      color: 'rgba(13,17,23,0.62)',
                    }}
                  >
                    If your question is not covered above, reach out to the HHS Secretariat and they&apos;ll point you in the right direction.
                  </p>
                </div>
              </FadeUp>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-section site-footer" style={{
        padding: '28px 48px', background: '#0D1117',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexWrap: 'wrap', gap: 12,
      }}>
        <span style={{ fontWeight: 900, fontSize: 15, color: 'rgba(255,255,255,0.4)' }}>
          HHS <span style={{ color: '#C41E1E' }}>MUN</span>
        </span>
        <span style={{ fontWeight: 400, fontSize: 11, color: 'rgba(255,255,255,0.2)', letterSpacing: '0.06em' }}>
          © 2026 Heritage High School MUN · Frisco ISD
        </span>
        <div style={{ display: 'flex', gap: 24 }}>
          {[
            { label: 'Committees', href: '/committees' },
            { label: 'Matrix', href: '/matrix' },
            { label: 'Register', href: '/register' },
          ].map(l => (
            <Link key={l.href} href={l.href} style={{ textDecoration: 'none', position: 'relative' }}>
              <motion.span
                whileHover={{ color: 'rgba(255,255,255,0.55)' }}
                style={{
                  fontWeight: 500, fontSize: 11,
                  color: 'rgba(255,255,255,0.25)', letterSpacing: '0.05em',
                  display: 'block',
                }}
              >
                {l.label}
                <motion.span
                  style={{
                    position: 'absolute', bottom: -1, left: 0,
                    height: 1, background: 'rgba(255,255,255,0.3)',
                    originX: 0,
                  }}
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.25 }}
                />
              </motion.span>
            </Link>
          ))}
        </div>
      </footer>
    </div>
  )
}
