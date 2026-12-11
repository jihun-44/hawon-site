import { motion } from 'motion/react'
import { candidate, hero } from '../data.js'
import { useAnimate, fadeUp, EASE } from '../useAnimate.js'
import Rise from './Rise.jsx'

// 국밥에서 올라오는 김 한 줄기 (계속 반복)
function Steam({ on, i }) {
  if (!on) return <span className={`steam steam-${i}`} style={{ transform: 'translateY(-40px)', opacity: 0.55 }} />
  return (
    <motion.span
      className={`steam steam-${i}`}
      animate={{ y: [40, -320 - i * 40], opacity: [0, 0.9, 0], x: [0, i % 2 ? 30 : -30] }}
      transition={{ duration: 4 + i * 0.4, delay: i * 0.7, repeat: Infinity, ease: 'easeOut' }}
    />
  )
}

// 첫 화면: 페이지가 열리면 글자가 차례로 올라오고 국밥이 떠오름
export default function Hero() {
  const on = useAnimate()

  return (
    <section id="top" className="hero">
      <div className="hero-stage">
        <div className="hero-text">
          <motion.p className="hero-role" {...fadeUp(on, 0.1)}>{candidate.role}</motion.p>
          <h1 className="hero-title">
            <Rise className="hero-top" delay={0.2}>{hero.top}</Rise>
            <Rise className="hero-big" delay={0.35}>
              {hero.big}<small>{hero.tail}</small>
            </Rise>
          </h1>
          <motion.p className="hero-sub" {...fadeUp(on, 0.6)}>{hero.sub}</motion.p>
          <motion.div className="hero-name" {...fadeUp(on, 0.75)}>
            <span className="hero-num">{candidate.number}</span>
            <span>{candidate.name}</span>
          </motion.div>
        </div>

        <motion.div
          className="hero-bowl"
          {...(on && { initial: { opacity: 0, y: 80 }, animate: { opacity: 1, y: 0 }, transition: { duration: 1.4, ease: EASE, delay: 0.3 } })}
        >
          <div className="steam-wrap" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((i) => (
              <Steam key={i} i={i} on={on} />
            ))}
          </div>
          <img src="img/gukbap.webp" alt="국밥 그릇 속 이하원 후보" />
        </motion.div>
      </div>
    </section>
  )
}
