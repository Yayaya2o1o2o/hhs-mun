'use client'

export function AnimatedButtonText({ text }: { text: string }) {
  return (
    <span className="btn-animate-chars" aria-label={text}>
      <span className="btn-animate-chars__sr">{text}</span>
      <span className="btn-animate-chars__content" aria-hidden="true">
        {Array.from(text).map((char, index) => (
          <span
            key={`${text}-${index}-${char}`}
            style={{ transitionDelay: `${index * 0.01}s`, whiteSpace: char === ' ' ? 'pre' : undefined }}
          >
            {char}
          </span>
        ))}
      </span>
    </span>
  )
}
