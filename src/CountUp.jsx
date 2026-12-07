import { useCallback, useEffect, useRef, useState } from 'react'

function formatNumber(value, format, separator, fractionDigits) {
  const options = format === 'compact'
    ? { notation: 'compact', maximumFractionDigits: 1 }
    : {
        useGrouping: Boolean(separator),
        maximumFractionDigits: fractionDigits,
      }
  let formatted = new Intl.NumberFormat('en-US', options).format(value)
  if (separator && separator !== ',') formatted = formatted.replace(/,/g, separator)
  return formatted
}

export default function CountUp({
  from = 0,
  to,
  mode = 'roll',
  easing = 'easeOut',
  format = 'decimal',
  separator = ',',
  prefix = '',
  suffix = '',
  direction = 'up',
  duration = 1.8,
  delay = 0,
  trigger = 'view',
  replayOnHover = false,
  className = '',
  style,
}) {
  const elementRef = useRef(null)
  const frameRef = useRef(0)
  const timerRef = useRef(0)
  const fractionDigits = String(to).split('.')[1]?.length || 0
  const initialValue = direction === 'down' ? to : from
  const finalValue = direction === 'down' ? from : to
  const [value, setValue] = useState(initialValue)

  const animate = useCallback(() => {
    window.clearTimeout(timerRef.current)
    window.cancelAnimationFrame(frameRef.current)
    setValue(initialValue)

    timerRef.current = window.setTimeout(() => {
      let startTime
      const durationMs = Math.max(0, duration * 1000)

      const tick = (time) => {
        if (startTime === undefined) startTime = time
        const progress = durationMs === 0 ? 1 : Math.min((time - startTime) / durationMs, 1)
        const eased = easing === 'linear' ? progress : 1 - (1 - progress) ** 3
        setValue(initialValue + (finalValue - initialValue) * eased)

        if (progress < 1) {
          frameRef.current = window.requestAnimationFrame(tick)
        } else {
          frameRef.current = 0
        }
      }

      frameRef.current = window.requestAnimationFrame(tick)
    }, Math.max(0, delay * 1000))
  }, [delay, duration, easing, finalValue, initialValue])

  useEffect(() => {
    if (trigger !== 'view' || !('IntersectionObserver' in window)) {
      animate()
      return () => {
        window.clearTimeout(timerRef.current)
        window.cancelAnimationFrame(frameRef.current)
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        animate()
        observer.disconnect()
      }
    }, { threshold: 0.2 })

    if (elementRef.current) observer.observe(elementRef.current)

    return () => {
      observer.disconnect()
      window.clearTimeout(timerRef.current)
      window.cancelAnimationFrame(frameRef.current)
    }
  }, [animate, trigger])

  const displayValue = `${prefix}${formatNumber(value, format, separator, fractionDigits)}${suffix}`

  return (
    <span
      ref={elementRef}
      className={`count-up-text count-up-text--${mode} ${className}`.trim()}
      style={style}
      aria-hidden="true"
      onMouseEnter={replayOnHover ? animate : undefined}
    >
      {displayValue}
    </span>
  )
}
