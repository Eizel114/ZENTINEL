import './ConveyorLoop.css'

const defaultBlocks = ['█', '▓', '▒']

export function ConveyorLoop({
  blocks = defaultBlocks,
  track = '░',
  trackLength = 10,
  duration = '1.8s',
  className = '',
}) {
  const columns = Math.max(2, Math.floor(trackLength))
  const glyphs = defaultBlocks.map((_, index) => blocks[index] ?? defaultBlocks[index])
  const tailOffset = glyphs.length - 1

  return (
    <span
      role="status"
      className={`conveyor-loop ${className}`.trim()}
      style={{
        '--loader-width': `${columns}ch`,
        '--loader-start-x': `-${tailOffset}ch`,
        '--loader-end-x': `${columns + tailOffset}ch`,
        '--loader-duration': duration,
      }}
    >
      <span className="conveyor-loop__track" aria-hidden="true">{track.repeat(columns)}</span>
      {glyphs.map((glyph, index) => (
        <span
          key={`${glyph}-${index}`}
          className="conveyor-loop__block"
          style={{ animationDelay: `calc(var(--loader-delay, 0.05s) * ${index})`, zIndex: 30 - index }}
          aria-hidden="true"
        >
          {glyph}
        </span>
      ))}
      <span className="sr-only">Loading</span>
    </span>
  )
}
