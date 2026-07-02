'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import { COMMITTEES } from '../../lib/committees'
import { PositionPaperButton } from '../../components/PositionPaperButton'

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

export default function RegisterPage() {
  return (
    <div style={{ background: '#F8F5EF', minHeight: '100vh' }}>
      <nav
        className="nav-shell"
        style={{
          position: 'fixed',
          top: 16,
          left: 24,
          right: 24,
          zIndex: 50,
          padding: '0 22px',
          height: 64,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'rgba(248,245,239,0.58)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          border: '1px solid rgba(255,255,255,0.4)',
          borderRadius: 999,
          boxShadow: '0 14px 34px rgba(13,17,23,0.1)',
        }}
      >
        <Link
          href="/"
          style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600, fontSize: 12, color: 'rgba(13,17,23,0.45)' }}
        >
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
          <div style={{ width: 80 }} />
        </div>
      </nav>

      <section
        className="site-section"
        style={{ paddingTop: 120, paddingBottom: 80, paddingLeft: 48, paddingRight: 48, background: '#0D1117', position: 'relative', overflow: 'hidden' }}
      >
        <div
          style={{
            position: 'absolute',
            bottom: '-10%',
            right: '10%',
            width: 400,
            height: 300,
            background: 'radial-gradient(ellipse, rgba(196,30,30,0.12) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />
        <motion.div initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
          <span
            style={{
              fontWeight: 700,
              fontSize: 11,
              letterSpacing: '0.16em',
              color: 'rgba(255,255,255,0.3)',
              textTransform: 'uppercase',
              display: 'block',
              marginBottom: 20,
            }}
          >
            Registration
          </span>
          <h1 style={{ fontWeight: 900, fontSize: 'clamp(48px, 7vw, 88px)', lineHeight: 0.9, letterSpacing: '-0.04em', color: '#FFFFFF', marginBottom: 24 }}>
            Join
            <br />
            <span style={{ color: '#C41E1E' }}>FISDMUN II.</span>
          </h1>
          <p style={{ fontWeight: 400, fontSize: 16, color: 'rgba(255,255,255,0.4)', maxWidth: 620, lineHeight: 1.6 }}>
            April 11, 2026 · Heritage High School · 14040 Eldorado Pkwy, Frisco, TX 75035
          </p>
        </motion.div>
      </section>

      <section className="site-section" style={{ padding: '64px 48px', background: '#F8F5EF' }}>
        <div style={{ maxWidth: 860, margin: '0 auto' }}>
          <SlideRight>
            <span style={{ fontWeight: 700, fontSize: 11, letterSpacing: '0.16em', color: '#C41E1E', textTransform: 'uppercase', display: 'block', marginBottom: 12 }}>
              Registration Form
            </span>
          </SlideRight>
          <SlideRight delay={0.05}>
            <h2 style={{ fontWeight: 800, fontSize: 32, color: '#0D1117', letterSpacing: '-0.02em', lineHeight: 1.2, marginBottom: 32 }}>
              Sign up for FISDMUN II
            </h2>
          </SlideRight>
          <FadeUp delay={0.1}>
            <div
              style={{
                border: '1px solid rgba(13,17,23,0.08)',
                background: '#FFFFFF',
                overflow: 'hidden',
              }}
            >
              <iframe
                className="register-frame"
                src="https://docs.google.com/forms/d/e/1FAIpQLScex2Zw0ahx8KuVepr1imoCfncmp5HZsiO5pj5jTKIVpDNE1w/viewform?embedded=true"
                style={{ width: '100%', height: 900, border: 'none', display: 'block' }}
                title="FISDMUN II Registration Form"
                loading="lazy"
              >
                Loading form...
              </iframe>
            </div>
            <p style={{ marginTop: 12, fontWeight: 500, fontSize: 11, color: 'rgba(13,17,23,0.3)' }}>
              If the form does not load,{' '}
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLScex2Zw0ahx8KuVepr1imoCfncmp5HZsiO5pj5jTKIVpDNE1w/viewform"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#C41E1E', textDecoration: 'none' }}
              >
                open it directly →
              </a>
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="site-section" style={{ padding: '64px 48px', background: '#FFFFFF' }}>
        <div style={{ maxWidth: 860, margin: '0 auto' }}>
          <SlideRight>
            <span style={{ fontWeight: 700, fontSize: 11, letterSpacing: '0.16em', color: '#C41E1E', textTransform: 'uppercase', display: 'block', marginBottom: 12 }}>
              Position Papers
            </span>
          </SlideRight>
          <SlideRight delay={0.05}>
            <h2 style={{ fontWeight: 800, fontSize: 32, color: '#0D1117', letterSpacing: '-0.02em', lineHeight: 1.2, marginBottom: 18 }}>
              Submission Instructions
            </h2>
          </SlideRight>
          <FadeUp delay={0.1}>
            <p style={{ fontWeight: 400, fontSize: 15, color: 'rgba(13,17,23,0.65)', lineHeight: 1.75, marginBottom: 18 }}>
              Submit your position paper to any listed chair for your committee. Use the email subject format below so your submission can be sorted correctly.
            </p>
            <div
              style={{
                border: '1px solid rgba(13,17,23,0.08)',
                background: '#F8F5EF',
                padding: '18px 20px',
                marginBottom: 28,
              }}
            >
              <span
                style={{
                  fontWeight: 700,
                  fontSize: 10,
                  letterSpacing: '0.14em',
                  color: 'rgba(13,17,23,0.35)',
                  textTransform: 'uppercase',
                  display: 'block',
                  marginBottom: 10,
                }}
              >
                Required Subject Line
              </span>
              <code style={{ fontSize: 14, color: '#0D1117', fontWeight: 700 }}>
                Position Paper: (Your name(s)) : country that is being represented
              </code>
            </div>
            <div style={{ display: 'grid', gap: 18 }}>
              {COMMITTEES.map((committee) => (
                <div
                  key={committee.slug}
                  style={{
                    border: '1px solid rgba(13,17,23,0.08)',
                    padding: '20px 22px',
                    background: '#FFFFFF',
                  }}
                >
                  <div style={{ fontWeight: 800, fontSize: 18, color: '#0D1117', marginBottom: 12 }}>{committee.name}</div>
                  <div style={{ display: 'grid', gap: 8 }}>
                    {committee.chairs.map((chair) => (
                      <div key={`${committee.slug}-${chair.name}`} style={{ fontWeight: 500, fontSize: 14, color: 'rgba(13,17,23,0.7)' }}>
                        {chair.name}
                        {chair.email ? (
                          <>
                            {' '}
                            (
                            <a href={`mailto:${chair.email}`} style={{ color: '#C41E1E', textDecoration: 'none' }}>
                              {chair.email}
                            </a>
                            )
                          </>
                        ) : (
                          ' (email contact coming soon)'
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      <section className="site-section" style={{ padding: '64px 48px', background: '#0D1117', position: 'relative', overflow: 'hidden' }}>
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: '30%',
            width: 500,
            height: 300,
            background: 'radial-gradient(ellipse, rgba(196,30,30,0.1) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />
        <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative' }}>
          <SlideRight>
            <span style={{ fontWeight: 700, fontSize: 11, letterSpacing: '0.16em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', display: 'block', marginBottom: 40 }}>
              Conference Details
            </span>
          </SlideRight>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 2 }}>
            {[
              { k: 'Date', v: 'April 11, 2026' },
              { k: 'Host', v: 'Heritage High School' },
              { k: 'District', v: 'Frisco ISD' },
              { k: 'Location', v: '14040 Eldorado Pkwy, Frisco, TX 75035' },
              { k: 'Format', v: 'In-Person' },
              { k: 'Committees', v: '5 Committees' },
            ].map((item, i) => (
              <FadeUp key={item.k} delay={i * 0.04}>
                <div style={{ padding: '28px 24px', border: '1px solid rgba(255,255,255,0.06)' }}>
                  <span style={{ fontWeight: 600, fontSize: 10, letterSpacing: '0.12em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', display: 'block', marginBottom: 8 }}>
                    {item.k}
                  </span>
                  <span style={{ fontWeight: 700, fontSize: 16, color: '#FFFFFF' }}>{item.v}</span>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <footer
        className="site-section site-footer"
        style={{
          padding: '24px 48px',
          background: '#0D1117',
          borderTop: '1px solid rgba(255,255,255,0.05)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <span style={{ fontWeight: 900, fontSize: 15, color: 'rgba(255,255,255,0.4)' }}>
          HHS <span style={{ color: '#C41E1E' }}>MUN</span>
        </span>
        <span style={{ fontWeight: 400, fontSize: 11, color: 'rgba(255,255,255,0.2)' }}>© 2026 Heritage High School MUN</span>
      </footer>
    </div>
  )
}
