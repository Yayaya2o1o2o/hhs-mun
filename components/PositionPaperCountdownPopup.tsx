'use client'

import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Clock3, Sparkles, X } from 'lucide-react'
import { PositionPaperCommitteeList } from './PositionPaperButton'

type TimeLeft = {
  total: number
  hours: number
  minutes: number
  seconds: number
}

const POPUP_DELAY_MS = 3000
const CHICAGO_TIMEZONE = 'America/Chicago'

function getChicagoDateParts(date: Date) {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: CHICAGO_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })

  const parts = formatter.formatToParts(date)
  const year = Number(parts.find((part) => part.type === 'year')?.value)
  const month = Number(parts.find((part) => part.type === 'month')?.value)
  const day = Number(parts.find((part) => part.type === 'day')?.value)

  return { year, month, day }
}

function getTimeZoneOffsetString(date: Date) {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: CHICAGO_TIMEZONE,
    timeZoneName: 'shortOffset',
    hour: '2-digit',
  })

  const offset = formatter
    .formatToParts(date)
    .find((part) => part.type === 'timeZoneName')
    ?.value.replace('GMT', '')

  if (!offset || offset === '') return '-00:00'

  const match = offset.match(/^([+-]?)(\d{1,2})(?::(\d{2}))?$/)
  if (!match) return '-00:00'

  const sign = match[1] === '-' ? '-' : '+'
  const hours = match[2].padStart(2, '0')
  const minutes = match[3] ?? '00'
  return `${sign}${hours}:${minutes}`
}

function getChicagoDeadline() {
  const referenceDate = new Date('2026-04-10T00:00:00Z')
  const chicagoOffset = getTimeZoneOffsetString(referenceDate)
  return new Date(`2026-04-10T00:00:00${chicagoOffset}`)
}

function getDismissalKey(target: Date) {
  return `hhs-mun-position-paper-popup-${target.toISOString()}`
}

function getTimeLeft(target: Date): TimeLeft {
  const total = target.getTime() - Date.now()

  if (total <= 0) {
    return { total: 0, hours: 0, minutes: 0, seconds: 0 }
  }

  return {
    total,
    hours: Math.floor(total / (1000 * 60 * 60)),
    minutes: Math.floor((total / (1000 * 60)) % 60),
    seconds: Math.floor((total / 1000) % 60),
  }
}

function TimeUnit({ label, value }: { label: string; value: number }) {
  return (
    <div
      style={{
        minWidth: 88,
        padding: '14px 12px',
        borderRadius: 20,
        background: 'rgba(255,255,255,0.08)',
        border: '1px solid rgba(255,255,255,0.12)',
        textAlign: 'center',
      }}
    >
      <div
        style={{
          fontWeight: 900,
          fontSize: 30,
          lineHeight: 1,
          color: '#FFFFFF',
          letterSpacing: '-0.05em',
          marginBottom: 6,
        }}
      >
        {String(value).padStart(2, '0')}
      </div>
      <div
        style={{
          fontWeight: 700,
          fontSize: 10,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.5)',
        }}
      >
        {label}
      </div>
    </div>
  )
}

export function PositionPaperCountdownPopup() {
  const target = useMemo(() => getChicagoDeadline(), [])
  const dismissalKey = useMemo(() => getDismissalKey(target), [target])
  const [mounted, setMounted] = useState(false)
  const [open, setOpen] = useState(false)
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(target))

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return
    if (window.localStorage.getItem(dismissalKey) === 'dismissed') return

    const openTimer = window.setTimeout(() => {
      setOpen(true)
    }, POPUP_DELAY_MS)

    return () => window.clearTimeout(openTimer)
  }, [dismissalKey, mounted])

  useEffect(() => {
    if (!mounted) return

    const interval = window.setInterval(() => {
      setTimeLeft(getTimeLeft(target))
    }, 1000)

    return () => window.clearInterval(interval)
  }, [mounted, target])

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  const dismiss = () => {
    if (mounted) {
      window.localStorage.setItem(dismissalKey, 'dismissed')
    }
    setOpen(false)
  }

  const jumpToFaqs = () => {
    document.getElementById('faqs')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    dismiss()
  }

  if (!mounted || timeLeft.total <= 0) return null

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={dismiss}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 110,
            background: 'rgba(13,17,23,0.58)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 36, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            style={{
              position: 'relative',
              width: 'min(840px, 100%)',
              maxHeight: 'calc(100vh - 48px)',
              overflowY: 'auto',
              borderRadius: 34,
              overflowX: 'hidden',
              background:
                'radial-gradient(circle at top right, rgba(196,30,30,0.34), transparent 34%), linear-gradient(180deg, #111827 0%, #0D1117 100%)',
              border: '1px solid rgba(255,255,255,0.08)',
              boxShadow: '0 30px 90px rgba(0,0,0,0.45)',
            }}
          >
            <motion.div
              animate={{ rotate: [0, 8, 0], scale: [1, 1.08, 1] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                position: 'absolute',
                top: -48,
                right: -28,
                width: 180,
                height: 180,
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(255,255,255,0.16) 0%, transparent 70%)',
                pointerEvents: 'none',
              }}
            />

            <button
              type="button"
              aria-label="Close countdown popup"
              onClick={dismiss}
              style={{
                position: 'absolute',
                top: 18,
                right: 18,
                zIndex: 2,
                width: 40,
                height: 40,
                borderRadius: '50%',
                border: '1px solid rgba(255,255,255,0.12)',
                background: 'rgba(255,255,255,0.05)',
                color: '#FFFFFF',
                display: 'grid',
                placeItems: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={16} />
            </button>

            <div style={{ padding: '28px 26px 10px', position: 'relative' }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '7px 12px',
                  borderRadius: 999,
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  marginBottom: 18,
                }}
              >
                <Sparkles size={14} style={{ color: '#FCA5A5' }} />
                <span
                  style={{
                    fontWeight: 700,
                    fontSize: 10,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: 'rgba(255,255,255,0.58)',
                  }}
                >
                  Position Paper Reminder
                </span>
              </div>

              <h2
                style={{
                  fontWeight: 900,
                  fontSize: 'clamp(32px, 6vw, 52px)',
                  lineHeight: 0.92,
                  letterSpacing: '-0.05em',
                  color: '#FFFFFF',
                  maxWidth: 540,
                  marginBottom: 14,
                }}
              >
                Did you submit your position paper?
              </h2>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                  gap: 10,
                  marginBottom: 20,
                }}
              >
                <TimeUnit label="Hours" value={timeLeft.hours} />
                <TimeUnit label="Minutes" value={timeLeft.minutes} />
                <TimeUnit label="Seconds" value={timeLeft.seconds} />
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  flexWrap: 'wrap',
                  marginBottom: 22,
                }}
              >
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '10px 14px',
                    borderRadius: 16,
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  <Clock3 size={16} style={{ color: '#FCA5A5' }} />
                  <span
                    style={{
                      fontWeight: 600,
                      fontSize: 12,
                      lineHeight: 1.5,
                      color: 'rgba(255,255,255,0.7)',
                    }}
                  >
                    Final cutoff: April 10, 2026, 12:00 AM Central
                  </span>
                </div>

                <button
                  type="button"
                  onClick={jumpToFaqs}
                  style={{
                    appearance: 'none',
                    border: '1px solid rgba(255,255,255,0.12)',
                    background: 'rgba(255,255,255,0.03)',
                    color: 'rgba(255,255,255,0.78)',
                    borderRadius: 999,
                    padding: '10px 16px',
                    fontWeight: 700,
                    fontSize: 12,
                    cursor: 'pointer',
                  }}
                >
                  View FAQs
                </button>
              </div>

            </div>

            <div style={{ background: '#F8F5EF' }}>
              <PositionPaperCommitteeList onSubmit={dismiss} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
