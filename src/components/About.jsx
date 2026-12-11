import { motion } from 'motion/react'
import { about, candidate } from '../data.js'
import { useAnimate, EASE, VIEW } from '../useAnimate.js'
import Rise from './Rise.jsx'

// 사진은 왼쪽에서, 글은 오른쪽에서 가운데로 모임
export default function About() {
  const on = useAnimate()
  // 사진·글이 각자 화면 진입을 감지 (부모 하나에 묶으면 가끔 재생이 안 되는 경우가 있었음)
  const slide = (x, delay) =>
    on ? { initial: { x, opacity: 0 }, whileInView: { x: 0, opacity: 1 }, viewport: VIEW, transition: { duration: 1.3, ease: EASE, delay } } : {}

  return (
    <section id="about" className="about">
      <div className="wrap about-grid">
        <motion.div className="about-photo" {...slide(-160, 0)}>
          <img src="img/formal.webp" alt="교복을 입은 이하원 후보" />
        </motion.div>
        <motion.div className="about-text" {...slide(160, 0.15)}>
          <p className="about-kicker">{candidate.school}</p>
          <h2>
            {about.headline.map((l, i) => (
              <Rise key={l} delay={0.3 + i * 0.12}>{l}</Rise>
            ))}
          </h2>
          {/* 소개 글은 선택: 비어 있으면 사진·제목만 */}
          {/* 마지막 줄은 다짐이라 강조 */}
          {about.lines.map((l, i) => (
            <p key={l} className={`about-line${i === about.lines.length - 1 ? ' about-pledge' : ''}`}>{l}</p>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
