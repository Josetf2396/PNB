import { animate, useMotionValue, useReducedMotion } from 'motion/react'
import { useEffect } from 'react'

// Seconds on one clock so the stroke, light and timer stay in sync.
export const drawStart = 0.25
export const foldStart = drawStart + 2.7
export const settle = foldStart + 3
export const infinityStart = settle + 0.5
export const infinityEnd = infinityStart + 0.9
export const handoff = infinityEnd + 1.2
export const finish = handoff + 1.6

export function useTimeline() {
  const skip = useReducedMotion()
  const time = useMotionValue(skip ? finish : 0)

  useEffect(() => {
    if (skip) {
      time.set(finish)
      return
    }
    const playback = animate(time, finish, { duration: finish - time.get(), ease: 'linear' })
    return () => playback.stop()
  }, [skip, time])

  return time
}
