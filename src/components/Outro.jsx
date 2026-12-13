import { motion } from 'motion/react'
import { candidate, closing } from '../data.js'
import { useAnimate, fadeUp } from '../useAnimate.js'
import Rise from './Rise.jsx'

export default function Outro() {
  const on = useAnimate()
  return (
    <section className="outro">
      <div className="wrap">
        <p className="outro-closing"><Rise>{closing}</Rise></p>
        <motion.p className="outro-name" {...fadeUp(on, 0.2)}>
          <span className="outro-num">{candidate.number}</span>
          <span>{candidate.name}</span>
        </motion.p>
      </div>
      <footer className="footer">{candidate.school} {candidate.role} {candidate.name}</footer>
    </section>
  )
}
