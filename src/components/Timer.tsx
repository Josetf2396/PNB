import { useEffect, useState } from 'react'
import { getCountdown, totalYears } from '../countdown.ts'

export function Timer() {
  const [today, setToday] = useState(() => new Date())

  useEffect(() => {
    let timeout: number
    function refresh() {
      window.clearTimeout(timeout)
      const now = new Date()
      setToday(now)
      const midnight = new Date(now)
      midnight.setHours(24, 0, 0, 0)
      timeout = window.setTimeout(refresh, midnight.getTime() - now.getTime())
    }

    refresh()
    document.addEventListener('visibilitychange', refresh)
    window.addEventListener('pageshow', refresh)
    return () => {
      window.clearTimeout(timeout)
      document.removeEventListener('visibilitychange', refresh)
      window.removeEventListener('pageshow', refresh)
    }
  }, [])

  const { years, months, days, completed } = getCountdown(today)
  const units = [
    { value: years, unit: 'year' },
    { value: months, unit: 'month' },
    { value: days, unit: 'day' },
  ]

  return (
    <div className="timer" role="timer" aria-label={`${completed} of ${totalYears} years completed`}>
      <svg className="ticks" viewBox="0 0 760 760" aria-hidden="true">
        <circle
          cx="380" cy="380" r="354"
          pathLength={totalYears * 12}
          fill="none" stroke="currentColor" strokeWidth="10"
          strokeDasharray=".06 .94"
          transform="rotate(-90 380 380)"
        />
      </svg>
      {Array.from({ length: totalYears }, (_, i) => (
        <span
          key={i}
          aria-hidden="true"
          className={i < completed ? 'dot filled' : 'dot'}
          style={{ transform: `rotate(${i / totalYears}turn)` }}
        />
      ))}
      <div className="units">
        {units.map(({ value, unit }) => (
          <div key={unit}>
            <span className="value">{String(value).padStart(2, '0')}</span>
            <span className="label">{unit}{value === 1 ? '' : 's'}</span>
          </div>
        ))}
      </div>
      <span className="remaining">Remaining</span>
    </div>
  )
}
