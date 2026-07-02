'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeft, ExternalLink } from 'lucide-react'
import { PositionPaperButton } from '../../components/PositionPaperButton'
import { AnimatedButtonText } from '../../components/AnimatedButtonText'

export default function MatrixPage() {
  return (
    <div style={{ background: '#0D1117', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>

      {/* Nav */}
      <nav className="nav-shell" style={{
        position: 'fixed', top: 16, left: 24, right: 24, zIndex: 50,
        padding: '0 22px', height: 64,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: 'rgba(13,17,23,0.5)', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)',
        border: '1px solid rgba(255,255,255,0.14)',
        borderRadius: 999,
        boxShadow: '0 14px 34px rgba(0,0,0,0.24)',
      }}>
        <Link href="/" style={{
          textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8,
          fontWeight: 600, fontSize: 12, color: 'rgba(255,255,255,0.35)',
        }}>
          <ArrowLeft size={13} /> Home
        </Link>
        <Link href="/" style={{ textDecoration: 'none' }}>
          <motion.span
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
            style={{ fontWeight: 900, fontSize: 17, color: '#FFFFFF', display: 'inline-block' }}
          >
            HHS <span style={{ color: '#C41E1E' }}>MUN</span>
          </motion.span>
        </Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <PositionPaperButton variant="dark" />
          <Link href="/register" style={{
            textDecoration: 'none', fontWeight: 700, fontSize: 12,
            padding: '9px 22px', borderRadius: 100,
            background: '#C41E1E', color: '#FFFFFF',
          }}><AnimatedButtonText text="Register" /></Link>
        </div>
      </nav>

      {/* Header */}
      <div className="site-section" style={{ paddingTop: 96, paddingLeft: 48, paddingRight: 48, paddingBottom: 32 }}>
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
          <span style={{ fontWeight: 700, fontSize: 11, letterSpacing: '0.16em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', display: 'block', marginBottom: 16 }}>Delegate Assignments</span>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
            <h1 style={{ fontWeight: 900, fontSize: 'clamp(40px, 6vw, 72px)', lineHeight: 0.9, letterSpacing: '-0.04em', color: '#FFFFFF' }}>
              Country<br /><span style={{ color: '#C41E1E' }}>Matrix.</span>
            </h1>
            <a href="https://docs.google.com/spreadsheets/d/1gZxOGHmVPeCJI1n5uKv2ZJ49LD1Bd3cZbWfxRDxBtng/edit?gid=1873020670#gid=1873020670"
              target="_blank" rel="noopener noreferrer"
              style={{
                textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8,
                padding: '10px 20px', borderRadius: 100,
                border: '1px solid rgba(255,255,255,0.12)',
                fontWeight: 600, fontSize: 12, color: 'rgba(255,255,255,0.5)',
              }}>
              Open in Google Sheets <ExternalLink size={12} />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Full embed — widget=true shows all tabs */}
      <div className="site-section" style={{ flex: 1, padding: '0 48px 48px' }}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          style={{ border: '1px solid rgba(255,255,255,0.08)', height: 'calc(100vh - 260px)', minHeight: 600, overflow: 'hidden' }}
        >
          <iframe
            src="https://docs.google.com/spreadsheets/d/1gZxOGHmVPeCJI1n5uKv2ZJ49LD1Bd3cZbWfxRDxBtng/htmlview?widget=true"
            style={{ width: '100%', height: '100%', border: 'none', display: 'block', background: '#FFFFFF' }}
            title="FISDMUN II Country Matrix"
          />
        </motion.div>
        <div style={{ marginTop: 12, display: 'flex', justifyContent: 'flex-end' }}>
          <a href="https://docs.google.com/spreadsheets/d/1gZxOGHmVPeCJI1n5uKv2ZJ49LD1Bd3cZbWfxRDxBtng/edit?gid=1873020670#gid=1873020670"
            target="_blank" rel="noopener noreferrer"
            style={{ fontWeight: 600, fontSize: 11, color: '#C41E1E', textDecoration: 'none' }}>
            View full spreadsheet →
          </a>
        </div>
      </div>
    </div>
  )
}
