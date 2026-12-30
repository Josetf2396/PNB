import { easeInOut, easeOut, mix, motion, useMotionValue, useTransform } from 'motion/react'
import type { MotionValue } from 'motion/react'
import { useLayoutEffect, useRef } from 'react'
import { drawStart, foldStart, settle, infinityStart, infinityEnd, handoff, finish } from '../timeline.ts'

// Each row contains the start, two control points and end of a cubic path.
// The three ring sections span 120° each, centered on (450, 340) with radius 380.
const arcs = [
  {
    bend: [-225, 127, -245, 445, -42, 563, 89, 568],
    curve: [344, 111, 188, 143, 101, 239, 92, 410],
    ring: [450, -40, 157.48, -40, -25.31, 276.67, 120.91, 530],
    head: 'M 309 99 L 344 111 L 317 136',
  },
  {
    bend: [89, 568, 289, 602, 611, 602, 811, 568],
    curve: [180, 589, 362, 696, 538, 696, 720, 589],
    ring: [120.91, 530, 267.17, 783.33, 632.83, 783.33, 779.09, 530],
    head: 'M 217 587 L 180 589 L 196 623',
  },
  {
    bend: [811, 568, 942, 563, 1145, 445, 1125, 127],
    curve: [808, 410, 799, 239, 712, 143, 556, 111],
    ring: [779.09, 530, 925.31, 276.67, 742.52, -40, 450, -40],
    head: 'M 788 379 L 808 410 L 825 377',
  },
]

const nodes = [
  { letter: 'B', x: 450, y: 100 },
  { letter: 'P', x: 800, y: 518 },
  { letter: 'N', x: 100, y: 518 },
]

type Clock = MotionValue<number>

function Arc({ index, width, time }: { index: number; width: Clock; time: Clock }) {
  const { bend, curve, ring, head } = arcs[index]
  const length = useTransform(time, [drawStart, foldStart], [-index, 3 - index])
  const drawn = useTransform(length, [0, 1], [0, 1])
  const arrow = useTransform(time, [settle, settle + 0.3, handoff, handoff + 0.45], [0, 1, 1, 0])
  const fold = useTransform(time, [foldStart, settle], [0, 1], { ease: easeInOut })
  const close = useTransform(time, [handoff, finish], [0, 1], { ease: easeInOut })

  const path = useTransform(() => {
    const span = width.get()
    const t = fold.get()
    const closing = close.get()
    const points = curve.map((target, i) => {
      const straight = i % 2 === 0 ? 450 + span * ((index * 3 + i / 2) / 9 - 0.5) : 340
      // Travel through the bend on a quadratic trajectory, keeping velocity
      // continuous as the ends sweep upward and turn inward.
      const folded = mix(mix(straight, bend[i], t), mix(bend[i], target, t), t)
      return mix(folded, ring[i], closing)
    })
    return `M ${points[0]} ${points[1]} C ${points.slice(2).join(' ')}`
  })

  return (
    <>
      <motion.path d={path} pathLength={drawn} />
      <motion.path d={head} strokeLinecap="round" opacity={arrow} />
    </>
  )
}

export function Diagram({ time }: { time: Clock }) {
  const svg = useRef<SVGSVGElement>(null)
  const width = useMotionValue(900)
  useLayoutEffect(() => {
    const diagram = svg.current!
    function measure() {
      width.set(900 * window.innerWidth / diagram.getBoundingClientRect().width)
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [width])

  const sweep = useTransform(time, [drawStart, foldStart], [-0.5, 0.5])
  const tip = useTransform(() => 450 + width.get() * sweep.get())
  const glow = useTransform(time, [0.25, 0.34, foldStart - 0.1, foldStart], [0, 1, 1, 0])
  const outline = useTransform(time, [settle - 0.25, settle + 0.55], [0, 1], { ease: easeOut })
  const letters = useTransform(time, [settle, settle + 0.6], [0, 1])
  const nodesVisible = useTransform(time, [handoff, handoff + 0.65], [1, 0])
  const infinity = useTransform(time, [infinityStart, infinityEnd], [0, 1], { ease: easeInOut })
  const closing = useTransform(time, [handoff, finish], [0, 1], { ease: easeInOut })
  const stroke = useTransform(closing, [0, 1], [5, 1.6])
  const brightness = useTransform(closing, [0, 1], [1, 0.52])
  const y = useTransform(closing, [0, 1], [0, -185])
  const scale = useTransform(closing, [0, 1], [1, 0.52])

  return (
    <svg ref={svg} className="diagram" viewBox="0 -110 900 900" aria-hidden="true">
      <defs>
        <radialGradient id="light">
          <stop stopColor="white" />
          <stop offset="0.15" stopColor="white" stopOpacity=".75" />
          <stop offset="0.5" stopColor="white" stopOpacity=".18" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="disc" x2="0" y2="1">
          <stop stopColor="#161616" />
          <stop offset="1" stopColor="#080808" />
        </linearGradient>
      </defs>
      <motion.g
        className="stroke"
        fill="none"
        stroke="currentColor"
        strokeWidth={stroke}
        strokeLinejoin="round"
        opacity={brightness}
      >
        {arcs.map(({ head }, index) => (
          <Arc key={head} index={index} width={width} time={time} />
        ))}
      </motion.g>
      <motion.g opacity={glow}>
        <motion.ellipse cx={tip} cy="340" rx="152" ry="78" fill="url(#light)" />
        <motion.ellipse cx={tip} cy="340" rx="240" ry="13" fill="url(#light)" />
        <motion.circle cx={tip} cy="340" r="6" fill="white" />
      </motion.g>
      <motion.g opacity={nodesVisible}>
        {nodes.map(({ x, y, letter }) => (
          <g key={letter} transform={`translate(${x} ${y})`}>
            <motion.circle
              r="93"
              fill="url(#disc)"
              stroke="currentColor"
              strokeWidth="3.5"
              pathLength={outline}
              fillOpacity={outline}
            />
            <motion.text textAnchor="middle" y="29" fontSize="82" fill="currentColor" opacity={letters}>
              {letter}
            </motion.text>
          </g>
        ))}
      </motion.g>
      <g transform="translate(450 365)">
        <motion.path
          d="M 0 0 C 20 -23 28 -29 43 -29 A 29 29 0 1 1 43 29 C 11 29 -11 -29 -43 -29 A 29 29 0 1 0 -43 29 C -28 29 -20 23 0 0 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="14"
          pathLength={infinity}
          style={{ y, scale }}
        />
      </g>
    </svg>
  )
}
