'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowUpRight, ArrowLeft, FileText } from 'lucide-react'
import { COMMITTEES } from '../../lib/committees'
import { PositionPaperButton } from '../../components/PositionPaperButton'
import { AnimatedButtonText } from '../../components/AnimatedButtonText'
import { CommitteeLogo } from '../../components/CommitteeLogo'

const scaleIn = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: (delay = 0) => ({
    opacity: 1, scale: 1,
    transition: { duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] },
  }),
}

function SlideRight({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

function FadeUp({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

export default function CommitteesPage() {
  return (
    <div style={{ background: '#F8F5EF', minHeight: '100vh' }}>

      {/* Nav */}
      <nav className="nav-shell" style={{
        position: 'fixed', top: 16, left: 24, right: 24, zIndex: 50,
        padding: '0 22px', height: 64,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: 'rgba(248,245,239,0.58)', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)',
        border: '1px solid rgba(255,255,255,0.4)',
        borderRadius: 999,
        boxShadow: '0 14px 34px rgba(13,17,23,0.1)',
      }}>
        <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600, fontSize: 12, color: 'rgba(13,17,23,0.45)' }}>
          <ArrowLeft size={13} /> Home
        </Link>
        <Link href="/" style={{ textDecoration: 'none' }}>
          <motion.span
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
            style={{ fontWeight: 900, fontSize: 17, letterSpacing: '-0.01em', color: '#0D1117', display: 'inline-block' }}
          >
            HHS <span style={{ color: '#C41E1E' }}>MUN</span>
          </motion.span>
        </Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <PositionPaperButton />
          <Link href="/register" style={{
            textDecoration: 'none', fontWeight: 700, fontSize: 12,
            padding: '9px 22px', borderRadius: 100,
            background: '#C41E1E', color: '#FFFFFF',
          }}><AnimatedButtonText text="Register" /></Link>
        </div>
      </nav>

      {/* Header */}
      <section className="site-section" style={{ paddingTop: 120, paddingBottom: 64, paddingLeft: 48, paddingRight: 48, background: '#0D1117', position: 'relative', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', bottom: '-20%', right: '5%',
          width: 400, height: 300,
          background: 'radial-gradient(ellipse, rgba(196,30,30,0.12) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <motion.div initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
          <span style={{ fontWeight: 700, fontSize: 11, letterSpacing: '0.16em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', display: 'block', marginBottom: 20 }}>Committees</span>
          <h1 style={{ fontWeight: 900, fontSize: 'clamp(48px, 7vw, 88px)', lineHeight: 0.9, letterSpacing: '-0.04em', color: '#FFFFFF', marginBottom: 20 }}>
            Five bodies.<br /><span style={{ color: '#C41E1E' }}>One mission.</span>
          </h1>
          <p style={{ fontWeight: 400, fontSize: 16, color: 'rgba(255,255,255,0.4)', maxWidth: 500, lineHeight: 1.6 }}>
            Each committee addresses a distinct dimension of displacement. Click any committee to view its background guide and country assignments.
          </p>
        </motion.div>
      </section>

      {/* Committee List */}
      <section className="site-section" style={{ padding: '0 48px 64px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          {COMMITTEES.map((c, i) => (
            <FadeUp key={c.slug} delay={i * 0.06}>
              <div className="committee-list-item" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(13,17,23,0.08)', gap: 32 }}>
                <Link href={`/committees/${c.slug}`} style={{ textDecoration: 'none', flex: 1, display: 'block' }}>
                  <motion.div
                    whileHover={{ paddingLeft: 56 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                      display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
                      padding: '40px 0', paddingLeft: 0,
                      cursor: 'pointer', gap: 32,
                    }}
                  >
                    <div style={{ flex: 1, display: 'flex', alignItems: 'flex-start', gap: 20 }}>
                      <motion.div
                        whileHover={{ scale: 1.06, rotate: -2 }}
                        transition={{ duration: 0.22 }}
                        style={{ flexShrink: 0, paddingTop: 4 }}
                      >
                        <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                          <CommitteeLogo short={c.short} size={74} />
                          <span style={{
                            fontWeight: 800,
                            fontSize: 10,
                            letterSpacing: '0.14em',
                            textTransform: 'uppercase',
                            color: '#C41E1E',
                          }}>
                            Open
                          </span>
                        </div>
                      </motion.div>
                      <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 12 }}>
                        <span style={{ fontWeight: 900, fontSize: 12, letterSpacing: '0.14em', color: '#C41E1E', textTransform: 'uppercase' }}>{c.short}</span>
                        <span style={{ fontWeight: 500, fontSize: 11, color: 'rgba(13,17,23,0.3)' }}>{c.num}</span>
                      </div>
                      <h3 style={{ fontWeight: 800, fontSize: 28, color: '#0D1117', lineHeight: 1.15, marginBottom: 12 }}>{c.name}</h3>
                      <p style={{ fontWeight: 400, fontSize: 14, lineHeight: 1.65, color: 'rgba(13,17,23,0.5)', maxWidth: 680 }}>{c.topic}</p>
                    </div>
                    </div>
                    <div style={{ flexShrink: 0, paddingTop: 8 }}>
                      <motion.div
                        whileHover={{ borderColor: '#C41E1E', color: '#C41E1E' }}
                        transition={{ duration: 0.2 }}
                        style={{
                          width: 40, height: 40, borderRadius: '50%',
                          border: '1px solid rgba(13,17,23,0.1)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          color: 'rgba(13,17,23,0.4)',
                        }}
                      >
                        <ArrowUpRight size={16} />
                      </motion.div>
                    </div>
                  </motion.div>
                </Link>

                {/* Background guide button */}
                <div className="committee-bg-btn" style={{ flexShrink: 0 }}>
                  <a
                    href={c.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ textDecoration: 'none' }}
                  >
                    <motion.span
                      whileHover={{ backgroundColor: 'rgba(196,30,30,0.12)', x: 2 }}
                      transition={{ duration: 0.2 }}
                      style={{
                        display: 'inline-flex', alignItems: 'center', gap: 6,
                        padding: '8px 14px', borderRadius: 100,
                        background: 'rgba(196,30,30,0.07)',
                        border: '1px solid rgba(196,30,30,0.15)',
                        fontWeight: 700, fontSize: 11,
                        color: '#C41E1E', letterSpacing: '0.04em',
                        textTransform: 'uppercase',
                      }}
                    >
                      <FileText size={11} />
                      BG Guide
                    </motion.span>
                  </a>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="site-section site-footer" style={{ padding: '24px 48px', background: '#0D1117', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <span style={{ fontWeight: 900, fontSize: 15, color: 'rgba(255,255,255,0.4)' }}>
          HHS <span style={{ color: '#C41E1E' }}>MUN</span>
        </span>
        <span style={{ fontWeight: 400, fontSize: 11, color: 'rgba(255,255,255,0.2)' }}>© 2026 Heritage High School MUN</span>
      </footer>
    </div>
  )
}
