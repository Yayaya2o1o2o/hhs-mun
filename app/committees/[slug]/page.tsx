'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowUpRight, FileText, ExternalLink } from 'lucide-react'
import { COMMITTEES } from '../../../lib/committees'
import { notFound } from 'next/navigation'
import { PositionPaperButton } from '../../../components/PositionPaperButton'
import { AnimatedButtonText } from '../../../components/AnimatedButtonText'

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

function FadeBlur({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

export default function CommitteePage({ params }: { params: { slug: string } }) {
  const { slug } = params
  const committee = COMMITTEES.find(c => c.slug === slug)
  if (!committee) notFound()

  const next = COMMITTEES[(COMMITTEES.indexOf(committee) + 1) % COMMITTEES.length]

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
        <Link href="/committees" style={{
          textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8,
          fontWeight: 600, fontSize: 12, color: 'rgba(13,17,23,0.45)',
        }}>
          <ArrowLeft size={13} /> All Committees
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
          <Link href="/register" style={{
            textDecoration: 'none', fontWeight: 700, fontSize: 12,
            padding: '9px 22px', borderRadius: 100,
            background: '#C41E1E', color: '#FFFFFF',
          }}><AnimatedButtonText text="Register" /></Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="site-section" style={{
        paddingTop: 120, paddingBottom: 72, paddingLeft: 48, paddingRight: 48,
        background: '#0D1117', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', bottom: '-10%', right: '5%',
          width: 500, height: 350,
          background: 'radial-gradient(ellipse, rgba(196,30,30,0.12) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ position: 'relative' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
            <span style={{ fontWeight: 900, fontSize: 11, letterSpacing: '0.16em', color: '#C41E1E', textTransform: 'uppercase' }}>{committee.short}</span>
            <span style={{ fontWeight: 500, fontSize: 11, color: 'rgba(255,255,255,0.2)' }}>·</span>
            <span style={{ fontWeight: 500, fontSize: 11, color: 'rgba(255,255,255,0.3)' }}>{committee.num} of 05</span>
          </div>
          <h1 style={{
            fontWeight: 900, fontSize: 'clamp(38px, 5vw, 68px)',
            lineHeight: 1.0, letterSpacing: '-0.03em',
            color: '#FFFFFF', marginBottom: 24, maxWidth: 800,
          }}>
            {committee.name}
          </h1>
          <p style={{
            fontWeight: 500, fontSize: 'clamp(14px, 2vw, 18px)',
            lineHeight: 1.55, color: 'rgba(255,255,255,0.5)',
            maxWidth: 700, marginBottom: 36,
          }}>
            {committee.topic}
          </p>
        </motion.div>
      </section>

      {/* Committee Overview */}
      <section className="site-section" style={{ padding: '64px 48px', background: '#F8F5EF' }}>
        <div className="two-col" style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'start' }}>
          <div>
            <SlideRight>
              <span style={{ fontWeight: 700, fontSize: 11, letterSpacing: '0.16em', color: '#C41E1E', textTransform: 'uppercase', display: 'block', marginBottom: 20 }}>Overview</span>
            </SlideRight>
            <SlideRight delay={0.05}>
              <h2 style={{ fontWeight: 800, fontSize: 32, color: '#0D1117', lineHeight: 1.2, letterSpacing: '-0.02em', marginBottom: 20 }}>
                Committee Background
              </h2>
            </SlideRight>
            <FadeBlur delay={0.1}>
              <p style={{ fontWeight: 400, fontSize: 15, lineHeight: 1.75, color: 'rgba(13,17,23,0.6)' }}>
                {committee.overview}
              </p>
            </FadeBlur>
          </div>
          <FadeUp delay={0.1}>
            <div style={{ background: '#FFFFFF', border: '1px solid rgba(13,17,23,0.07)', padding: '32px' }}>
              <span style={{ fontWeight: 700, fontSize: 10, letterSpacing: '0.14em', color: 'rgba(13,17,23,0.3)', textTransform: 'uppercase', display: 'block', marginBottom: 20 }}>Quick Info</span>
              {[
                { k: 'Full Name', v: committee.name },
                { k: 'Abbreviation', v: committee.short },
                { k: 'Conference', v: 'FISDMUN II' },
              ].map(row => (
                <div key={row.k} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid rgba(13,17,23,0.06)' }}>
                  <span style={{ fontWeight: 600, fontSize: 12, color: 'rgba(13,17,23,0.4)' }}>{row.k}</span>
                  <span style={{ fontWeight: 700, fontSize: 12, color: '#0D1117', textAlign: 'right', maxWidth: 180 }}>{row.v}</span>
                </div>
              ))}
              <div style={{ paddingTop: 18 }}>
                <span style={{ fontWeight: 700, fontSize: 10, letterSpacing: '0.14em', color: 'rgba(13,17,23,0.3)', textTransform: 'uppercase', display: 'block', marginBottom: 14 }}>
                  Chairs & Position Paper Submission
                </span>
                <div style={{ display: 'grid', gap: 12 }}>
                  {committee.chairs.map(chair => (
                    <div key={`${committee.slug}-${chair.name}`} style={{ paddingBottom: 12, borderBottom: '1px solid rgba(13,17,23,0.06)' }}>
                      <div style={{ fontWeight: 700, fontSize: 13, color: '#0D1117', marginBottom: chair.email ? 6 : 0 }}>
                        {chair.name}
                      </div>
                      {chair.email ? (
                        <a
                          href={`mailto:${chair.email}`}
                          style={{ fontWeight: 600, fontSize: 12, color: '#C41E1E', textDecoration: 'none', wordBreak: 'break-word' }}
                        >
                          {chair.email}
                        </a>
                      ) : (
                        <div style={{ fontWeight: 500, fontSize: 12, color: 'rgba(13,17,23,0.45)' }}>
                          Email contact coming soon
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <p style={{ marginTop: 14, marginBottom: 0, fontWeight: 500, fontSize: 12, lineHeight: 1.6, color: 'rgba(13,17,23,0.55)' }}>
                  Position papers may be submitted to any listed chair for this committee.
                </p>
              </div>
              <div style={{ marginTop: 24 }}>
                <a href={committee.pdf} target="_blank" rel="noopener noreferrer" style={{
                  textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8,
                  padding: '11px 20px', borderRadius: 100,
                  background: '#C41E1E', color: '#FFFFFF',
                  fontWeight: 700, fontSize: 12,
                }}>
                  <FileText size={13} /> Download Background Guide
                </a>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Background Guide Embed */}
      <section className="site-section" style={{ padding: '0 48px 64px', background: '#F8F5EF' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
            <div>
              <SlideRight>
                <span style={{ fontWeight: 700, fontSize: 11, letterSpacing: '0.16em', color: '#C41E1E', textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>Background Guide</span>
              </SlideRight>
              <SlideRight delay={0.05}>
                <h2 style={{ fontWeight: 800, fontSize: 28, color: '#0D1117', letterSpacing: '-0.02em' }}>Study Material</h2>
              </SlideRight>
            </div>
            <a href={committee.pdf} target="_blank" rel="noopener noreferrer" style={{
              textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 6,
              fontWeight: 600, fontSize: 12, color: 'rgba(13,17,23,0.4)',
            }}>
              Open in new tab <ExternalLink size={12} />
            </a>
          </div>
          <FadeUp delay={0.1}>
            <div style={{
              border: '1px solid rgba(13,17,23,0.08)',
              background: '#FFFFFF',
              overflow: 'hidden',
              height: 820,
            }}>
              <iframe
                className="bg-guide-frame"
                src={`${committee.pdf}#toolbar=0&view=FitH`}
                style={{ width: '100%', height: '100%', border: 'none', display: 'block' }}
                title={`${committee.name} Background Guide`}
              />
            </div>
            <p style={{ marginTop: 12, fontWeight: 500, fontSize: 11, color: 'rgba(13,17,23,0.3)' }}>
              If the PDF does not load, <a href={committee.pdf} target="_blank" style={{ color: '#C41E1E' }}>click here to open it directly</a>.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Country Matrix */}
      <section className="site-section" style={{ padding: '64px 48px', background: '#0D1117', position: 'relative', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', top: 0, right: '15%',
          width: 400, height: 300,
          background: 'radial-gradient(ellipse, rgba(196,30,30,0.1) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative' }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 32, flexWrap: 'wrap', gap: 16 }}>
            <div>
              <SlideRight>
                <span style={{ fontWeight: 700, fontSize: 11, letterSpacing: '0.16em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', display: 'block', marginBottom: 12 }}>Delegate Assignments</span>
              </SlideRight>
              <SlideRight delay={0.05}>
                <h2 style={{ fontWeight: 800, fontSize: 32, color: '#FFFFFF', letterSpacing: '-0.02em' }}>Country Matrix</h2>
              </SlideRight>
            </div>
            <a href="https://docs.google.com/spreadsheets/d/1gZxOGHmVPeCJI1n5uKv2ZJ49LD1Bd3cZbWfxRDxBtng/edit?gid=1873020670#gid=1873020670"
              target="_blank" rel="noopener noreferrer"
              style={{
                textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 6,
                fontWeight: 600, fontSize: 12, color: 'rgba(255,255,255,0.35)',
              }}>
              Open Google Sheet <ExternalLink size={12} />
            </a>
          </div>
          <FadeUp delay={0.1}>
            <div style={{ border: '1px solid rgba(255,255,255,0.08)', overflow: 'hidden', height: 520 }}>
              <iframe
                className="matrix-embed-frame"
                src="https://docs.google.com/spreadsheets/d/1gZxOGHmVPeCJI1n5uKv2ZJ49LD1Bd3cZbWfxRDxBtng/htmlview?widget=true"
                style={{ width: '100%', height: '100%', border: 'none', background: '#FFFFFF' }}
                title="Country Matrix"
              />
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Next Committee */}
      <section style={{ background: '#F8F5EF', borderTop: '1px solid rgba(13,17,23,0.07)' }}>
        <Link href={`/committees/${next.slug}`} style={{ textDecoration: 'none', display: 'block' }}>
          <motion.div
            whileHover={{ paddingLeft: 68 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="next-committee-strip"
            style={{ padding: '48px 48px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
          >
            <div>
              <span style={{ fontWeight: 600, fontSize: 10, letterSpacing: '0.14em', color: 'rgba(13,17,23,0.3)', textTransform: 'uppercase', display: 'block', marginBottom: 8 }}>Next Committee</span>
              <span style={{ fontWeight: 800, fontSize: 28, color: '#0D1117', letterSpacing: '-0.02em' }}>{next.name}</span>
            </div>
            <motion.span
              whileHover={{ rotate: 45 }}
              transition={{ duration: 0.25 }}
              style={{ display: 'inline-flex' }}
            >
              <ArrowUpRight size={28} style={{ color: '#C41E1E' }} />
            </motion.span>
          </motion.div>
        </Link>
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
