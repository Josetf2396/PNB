import { motion, useTransform } from 'motion/react'
import { Diagram } from './components/Diagram.tsx'
import { Timer } from './components/Timer.tsx'
import { handoff, finish, useTimeline } from './timeline.ts'

export default function App() {
  const time = useTimeline()
  const opacity = useTransform(time, [handoff + 0.7, finish], [0, 1])

  return (
    <main>
      <div className="stage">
        <Diagram time={time} />
        <motion.div className="countdown" style={{ opacity }}>
          <Timer />
        </motion.div>
      </div>
    </main>
  )
}
