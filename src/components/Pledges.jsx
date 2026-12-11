import { motion } from 'motion/react'
import { candidate, pledges } from '../data.js'
import { useAnimate, EASE, VIEW } from '../useAnimate.js'
import Rise from './Rise.jsx'

// 공약 3개가 0.1초 간격으로 차례로 올라옴 (화면에 들어오면 한 번)
export default function Pledges() {
  const on = useAnimate()

  return (
    <section id="pledges" className="pledges">
      <div className="wrap">
        <h2 className="section-title"><Rise>{candidate.name}의 3가지 약속</Rise></h2>
        <ol className="pledge-list">
          {pledges.map((pl, i) => (
            <motion.li
              key={pl.title}
              className="pledge"
              {...(on && {
                initial: { y: 60, opacity: 0 },
                whileInView: { y: 0, opacity: 1 },
                viewport: VIEW,
                transition: { duration: 1, ease: EASE, delay: 0.1 + i * 0.1 },
              })}
            >
              <span className="pledge-no">{String(i + 1).padStart(2, '0')}</span>
              <span className="pledge-tag">{pl.tag}</span>
              <h3>{pl.title}</h3>
              <p>{pl.desc}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
