import { useId, useRef } from 'react'

export default function LiquidButton({ variant = 'default', onClick, children }) {
  const filterId = `liquid-button-${useId().replace(/[^a-zA-Z0-9-_]/g, '')}`
  const turbulenceRef = useRef(null)

  const updatePointer = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--liquid-x', `${event.clientX - rect.left}px`)
    event.currentTarget.style.setProperty('--liquid-y', `${event.clientY - rect.top}px`)
    turbulenceRef.current?.setAttribute('seed', String(Math.floor(Math.random() * 9999) + 1))
  }

  return (
    <button
      className={`liquid-button liquid-button--${variant}`}
      type="button"
      onPointerEnter={updatePointer}
      onPointerMove={updatePointer}
      onClick={onClick}
    >
      <svg className="liquid-button__filters" aria-hidden="true">
        <defs>
          <filter id={filterId} x="-35%" y="-45%" width="170%" height="190%" colorInterpolationFilters="sRGB">
            <feTurbulence
              ref={turbulenceRef}
              type="fractalNoise"
              baseFrequency="0.035 0.08"
              numOctaves="2"
              seed="8"
              result="liquid-noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="liquid-noise"
              scale="18"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>
      <span className="liquid-button__fill" style={{ filter: `url(#${filterId})` }} />
      <span className="liquid-button__content">{children}</span>
    </button>
  )
}
