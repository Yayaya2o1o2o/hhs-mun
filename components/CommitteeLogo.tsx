'use client'

type CommitteeLogoProps = {
  short: string
  size?: number
  dark?: boolean
}

export function CommitteeLogo({ short, size = 72, dark = false }: CommitteeLogoProps) {
  const innerSize = Math.round(size * 0.68)
  const ringColor = dark ? 'rgba(255,255,255,0.18)' : 'rgba(196,30,30,0.22)'
  const borderColor = dark ? 'rgba(255,255,255,0.2)' : 'rgba(13,17,23,0.08)'
  const textColor = dark ? '#FFFFFF' : '#C41E1E'
  const baseBg = dark
    ? 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.08), rgba(255,255,255,0.02) 60%, rgba(255,255,255,0.01))'
    : 'radial-gradient(circle at 30% 30%, rgba(196,30,30,0.18), rgba(196,30,30,0.06) 60%, rgba(255,255,255,0.8))'

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'relative',
        width: size,
        height: size,
        borderRadius: '50%',
        display: 'grid',
        placeItems: 'center',
        background: baseBg,
        border: `1px solid ${borderColor}`,
        boxShadow: dark ? 'inset 0 0 20px rgba(255,255,255,0.04)' : 'inset 0 0 18px rgba(196,30,30,0.07)',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 7,
          borderRadius: '50%',
          border: `1px dashed ${ringColor}`,
        }}
      />
      <div
        style={{
          width: innerSize,
          height: innerSize,
          borderRadius: '50%',
          display: 'grid',
          placeItems: 'center',
          background: dark ? 'rgba(255,255,255,0.04)' : '#FFFFFF',
          border: `1px solid ${ringColor}`,
          letterSpacing: '-0.04em',
          fontWeight: 900,
          fontSize: short.length > 3 ? size * 0.18 : size * 0.24,
          color: textColor,
          textTransform: 'uppercase',
        }}
      >
        {short}
      </div>
    </div>
  )
}
