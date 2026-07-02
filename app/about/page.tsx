'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { PositionPaperButton } from '../../components/PositionPaperButton'
import { AnimatedButtonText } from '../../components/AnimatedButtonText'

function FadeUp({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

function SlideRight({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

export default function AboutPage() {
  return (
    <div style={{ background: '#F8F5EF', minHeight: '100vh' }}>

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
            style={{ fontWeight: 900, fontSize: 17, color: '#0D1117', display: 'inline-block' }}
          >
            HHS <span style={{ color: '#C41E1E' }}>MUN</span>
          </motion.span>
        </Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <PositionPaperButton />
          <Link href="/register" style={{ textDecoration: 'none', fontWeight: 700, fontSize: 12, padding: '9px 22px', borderRadius: 100, background: '#C41E1E', color: '#FFFFFF' }}>
            <AnimatedButtonText text="Register" />
          </Link>
        </div>
      </nav>

      <section className="site-section" style={{ paddingTop: 120, paddingBottom: 80, paddingLeft: 48, paddingRight: 48, background: '#0D1117', position: 'relative', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', bottom: '-10%', right: '10%',
          width: 400, height: 300,
          background: 'radial-gradient(ellipse, rgba(196,30,30,0.12) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <motion.div initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
          <span style={{ fontWeight: 700, fontSize: 11, letterSpacing: '0.16em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', display: 'block', marginBottom: 20 }}>About</span>
          <h1 style={{ fontWeight: 900, fontSize: 'clamp(48px, 7vw, 88px)', lineHeight: 0.9, letterSpacing: '-0.04em', color: '#FFFFFF', marginBottom: 24 }}>
            Heritage<br /><span style={{ color: '#C41E1E' }}>HHS MUN.</span>
          </h1>
        </motion.div>
      </section>

      <section className="site-section" style={{ padding: '64px 48px', background: '#F8F5EF' }}>
        <div className="two-col" style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80 }}>
          <div>
            <SlideRight>
              <h2 style={{ fontWeight: 800, fontSize: 32, color: '#0D1117', lineHeight: 1.2, letterSpacing: '-0.02em', marginBottom: 20 }}>About the Conference</h2>
            </SlideRight>
            <FadeUp delay={0.05}>
              <p style={{ fontWeight: 400, fontSize: 15, lineHeight: 1.8, color: 'rgba(13,17,23,0.6)', marginBottom: 16 }}>
                Heritage High School&apos;s Model United Nations Club is proud to host FISDMUN II — a Model United Nations competition for Frisco ISD high school students. This event brings together teams from across our district to engage in simulated UN sessions, tackle global issues, and work toward solutions for the world&apos;s most pressing challenges.
              </p>
              <p style={{ fontWeight: 400, fontSize: 15, lineHeight: 1.8, color: 'rgba(13,17,23,0.6)' }}>
                The conference is organized in coordination with Model UN Clubs from across Frisco ISD, creating a collaborative and engaging experience for all participants. Our theme — <em style={{ fontStyle: 'italic', color: '#0D1117' }}>Displacement in the 21st Century</em> — unites five committees around one of the defining humanitarian challenges of our era.
              </p>
            </FadeUp>
          </div>
          <div>
            <SlideRight delay={0.05}>
              <h2 style={{ fontWeight: 800, fontSize: 32, color: '#0D1117', lineHeight: 1.2, letterSpacing: '-0.02em', marginBottom: 20 }}>About HHS MUN</h2>
            </SlideRight>
            <FadeUp delay={0.1}>
              <p style={{ fontWeight: 400, fontSize: 15, lineHeight: 1.8, color: 'rgba(13,17,23,0.6)', marginBottom: 16 }}>
                The Heritage High School Model United Nations Club is a student-led organization dedicated to developing leadership, public speaking, research, and diplomacy skills. Members learn parliamentary procedure, debate global issues, and represent countries from around the world.
              </p>
              <p style={{ fontWeight: 400, fontSize: 15, lineHeight: 1.8, color: 'rgba(13,17,23,0.6)' }}>
                Heritage MUN competes in conferences throughout Texas and beyond, consistently producing award-winning delegates who go on to lead in politics, law, international relations, and public service.
              </p>
            </FadeUp>
          </div>
        </div>
      </section>

      <section className="site-section" style={{ padding: '64px 48px', background: '#0D1117', position: 'relative', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', top: 0, right: '20%',
          width: 400, height: 300,
          background: 'radial-gradient(ellipse, rgba(196,30,30,0.1) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative' }}>
          <SlideRight>
            <span style={{ fontWeight: 700, fontSize: 11, letterSpacing: '0.16em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', display: 'block', marginBottom: 48 }}>Conference Details</span>
          </SlideRight>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 2 }}>
            {[
              { k: 'Host', v: 'Heritage High School' },
              { k: 'District', v: 'Frisco ISD' },
              { k: 'Location', v: '14040 Eldorado Pkwy, Frisco, TX 75035' },
              { k: 'Format', v: 'In-Person' },
              { k: 'Committees', v: '5 Committees' },
              { k: 'Theme', v: 'Displacement in the 21st Century' },
            ].map((item, i) => (
              <FadeUp key={item.k} delay={i * 0.04}>
                <div style={{ padding: '28px 24px', border: '1px solid rgba(255,255,255,0.06)' }}>
                  <span style={{ fontWeight: 600, fontSize: 10, letterSpacing: '0.12em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', display: 'block', marginBottom: 8 }}>{item.k}</span>
                  <span style={{ fontWeight: 700, fontSize: 16, color: '#FFFFFF' }}>{item.v}</span>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section" style={{ padding: '96px 48px', background: '#C41E1E', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <motion.div
          animate={{ scale: [1, 1.12, 1], opacity: [0.15, 0.25, 0.15] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute', inset: 0,
            background: 'radial-gradient(ellipse at 50% 50%, rgba(255,255,255,0.2) 0%, transparent 65%)',
            pointerEvents: 'none',
          }}
        />
        <div style={{ position: 'relative' }}>
          <FadeUp>
            <h2 style={{ fontWeight: 900, fontSize: 'clamp(40px, 6vw, 72px)', lineHeight: 0.9, letterSpacing: '-0.04em', color: '#FFFFFF', marginBottom: 20 }}>
              Join FISDMUN II.
            </h2>
            <Link href="/register" style={{
              textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 10,
              padding: '14px 32px', borderRadius: 100,
              background: '#FFFFFF', color: '#C41E1E',
              fontWeight: 800, fontSize: 14, marginTop: 20,
            }}>
              <AnimatedButtonText text="Register Now" /> <ArrowRight size={15} />
            </Link>
          </FadeUp>
        </div>
      </section>

      <footer className="site-section site-footer" style={{ padding: '24px 48px', background: '#0D1117', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <span style={{ fontWeight: 900, fontSize: 15, color: 'rgba(255,255,255,0.4)' }}>
          HHS <span style={{ color: '#C41E1E' }}>MUN</span>
        </span>
        <span style={{ fontWeight: 400, fontSize: 11, color: 'rgba(255,255,255,0.2)' }}>© 2026 Heritage High School MUN</span>
      </footer>
    </div>
  )
}
