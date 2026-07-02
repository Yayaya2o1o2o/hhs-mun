'use client'

import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ArrowUpRight } from 'lucide-react'
import { COMMITTEES } from '../lib/committees'
import { AnimatedButtonText } from './AnimatedButtonText'

export const POSITION_PAPER_SUBJECT_TEMPLATE = 'Position Paper: Your Name(s) - Country Represented'

export function PositionPaperCommitteeList({
  onSubmit,
}: {
  onSubmit?: () => void
}) {
  return (
    <div style={{ padding: '24px 24px 28px' }}>
      <div
        style={{
          border: '1px solid rgba(13,17,23,0.08)',
          background: '#FFFFFF',
          padding: '16px 18px',
          marginBottom: 18,
        }}
      >
        <div
          style={{
            fontWeight: 700,
            fontSize: 10,
            letterSpacing: '0.14em',
            color: 'rgba(13,17,23,0.34)',
            textTransform: 'uppercase',
            marginBottom: 8,
          }}
        >
          Required Email Subject
        </div>
        <code style={{ fontWeight: 700, fontSize: 13, color: '#0D1117', display: 'block', marginBottom: 8 }}>
          {POSITION_PAPER_SUBJECT_TEMPLATE}
        </code>
        <p style={{ margin: 0, fontWeight: 500, fontSize: 12, lineHeight: 1.6, color: 'rgba(13,17,23,0.55)' }}>
          Replace <strong style={{ color: '#0D1117' }}>Your Name(s)</strong> with the delegate name or names and replace{' '}
          <strong style={{ color: '#0D1117' }}>Country Represented</strong> with your assigned country.
        </p>
      </div>

      <div style={{ display: 'grid', gap: 14 }}>
        {COMMITTEES.map((committee, index) => {
          const recipients = committee.chairs
            .map((chair) => chair.email)
            .filter((email): email is string => Boolean(email))

          const gmailUrl =
            recipients.length > 0
              ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                  recipients.join(',')
                )}&su=${encodeURIComponent(POSITION_PAPER_SUBJECT_TEMPLATE)}`
              : ''

          return (
            <motion.div
              key={committee.slug}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.34, delay: 0.14 + index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              style={{
                border: '1px solid rgba(13,17,23,0.08)',
                background: '#FFFFFF',
                padding: '18px 18px 16px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, alignItems: 'flex-start' }}>
                <div>
                  <div
                    style={{
                      fontWeight: 900,
                      fontSize: 11,
                      letterSpacing: '0.14em',
                      color: '#C41E1E',
                      textTransform: 'uppercase',
                      marginBottom: 10,
                    }}
                  >
                    {committee.short}
                  </div>
                  <div style={{ fontWeight: 800, fontSize: 22, lineHeight: 1.1, color: '#0D1117', marginBottom: 10 }}>
                    {committee.name}
                  </div>
                  <div style={{ display: 'grid', gap: 5 }}>
                    {committee.chairs.map((chair) => (
                      <div key={`${committee.slug}-${chair.name}`} style={{ fontWeight: 500, fontSize: 13, color: 'rgba(13,17,23,0.6)' }}>
                        {chair.name}
                        {chair.email ? ` · ${chair.email}` : ' · email contact coming soon'}
                      </div>
                    ))}
                  </div>
                </div>

                {recipients.length > 0 ? (
                  <button
                    type="button"
                    onClick={() => {
                      window.open(gmailUrl, '_blank', 'noopener,noreferrer')
                      onSubmit?.()
                    }}
                    style={{
                      appearance: 'none',
                      border: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 8,
                      padding: '11px 18px',
                      borderRadius: 100,
                      background: '#C41E1E',
                      color: '#FFFFFF',
                      fontWeight: 700,
                      fontSize: 12,
                      cursor: 'pointer',
                      flexShrink: 0,
                    }}
                  >
                    <AnimatedButtonText text="Submit" />
                    <ArrowUpRight size={13} />
                  </button>
                ) : (
                  <div
                    style={{
                      padding: '11px 14px',
                      borderRadius: 100,
                      background: 'rgba(13,17,23,0.05)',
                      color: 'rgba(13,17,23,0.4)',
                      fontWeight: 700,
                      fontSize: 11,
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em',
                      flexShrink: 0,
                    }}
                  >
                    Contact soon
                  </div>
                )}
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

export function PositionPaperButton({
  variant = 'light',
  mobile = false,
}: {
  variant?: 'light' | 'dark'
  mobile?: boolean
}) {
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  const buttonStyle =
    variant === 'dark'
      ? {
          background: '#FFFFFF',
          color: '#C41E1E',
          border: '1px solid rgba(255,255,255,0.2)',
        }
      : {
          background: 'transparent',
          color: '#0D1117',
          border: '1px solid rgba(13,17,23,0.12)',
        }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        style={{
          appearance: 'none',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          textDecoration: 'none',
          fontWeight: 700,
          fontSize: mobile ? 14 : 12,
          padding: mobile ? '12px 20px' : '9px 18px',
          borderRadius: 100,
          letterSpacing: '0.02em',
          cursor: 'pointer',
          ...buttonStyle,
        }}
      >
        <AnimatedButtonText text="Submit Position Paper" />
      </button>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                style={{
                  position: 'fixed',
                  inset: 0,
                  zIndex: 120,
                  background: 'rgba(13,17,23,0.54)',
                  backdropFilter: 'blur(10px)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 20,
                  overflowY: 'auto',
                }}
                onClick={() => setOpen(false)}
              >
                <motion.div
                  initial={{ opacity: 0, y: 28, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 20, scale: 0.98 }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    width: 'min(760px, 100%)',
                    maxHeight: 'calc(100vh - 80px)',
                    overflowY: 'auto',
                    background: '#F8F5EF',
                    border: '1px solid rgba(255,255,255,0.1)',
                    boxShadow: '0 30px 80px rgba(13,17,23,0.3)',
                    position: 'relative',
                    margin: 'auto',
                  }}
                  onClick={(event) => event.stopPropagation()}
                >
                  <div
                    style={{
                      padding: '28px 28px 20px',
                      background: '#0D1117',
                      position: 'relative',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        position: 'absolute',
                        right: '-10%',
                        top: '-20%',
                        width: 260,
                        height: 260,
                        background: 'radial-gradient(circle, rgba(196,30,30,0.22) 0%, transparent 70%)',
                        pointerEvents: 'none',
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      aria-label="Close position paper dialog"
                      style={{
                        position: 'absolute',
                        top: 18,
                        right: 18,
                        width: 36,
                        height: 36,
                        borderRadius: '50%',
                        border: '1px solid rgba(255,255,255,0.12)',
                        background: 'rgba(255,255,255,0.04)',
                        color: '#FFFFFF',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                      }}
                    >
                      <X size={16} />
                    </button>
                    <motion.span
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: 0.03 }}
                      style={{
                        fontWeight: 700,
                        fontSize: 11,
                        letterSpacing: '0.16em',
                        color: 'rgba(255,255,255,0.34)',
                        textTransform: 'uppercase',
                        display: 'block',
                        marginBottom: 14,
                      }}
                    >
                      Position Papers
                    </motion.span>
                    <motion.h2
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.42, delay: 0.08 }}
                      style={{
                        fontWeight: 900,
                        fontSize: 'clamp(30px, 5vw, 48px)',
                        lineHeight: 0.95,
                        letterSpacing: '-0.04em',
                        color: '#FFFFFF',
                        marginBottom: 14,
                        maxWidth: 520,
                      }}
                    >
                      Choose your committee.
                    </motion.h2>
                    <motion.p
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.42, delay: 0.12 }}
                      style={{
                        fontWeight: 400,
                        fontSize: 14,
                        lineHeight: 1.7,
                        color: 'rgba(255,255,255,0.55)',
                        maxWidth: 520,
                        margin: 0,
                      }}
                    >
                      Choose your committee and we&apos;ll open a Gmail draft with the correct chair emails and subject
                      line already filled in.
                    </motion.p>
                  </div>

                  <PositionPaperCommitteeList onSubmit={() => setOpen(false)} />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  )
}
