import { useState } from 'react'
import { motion } from 'motion/react'
import { candidate, closing } from '../data.js'
import { useAnimate, fadeUp } from '../useAnimate.js'
import Rise from './Rise.jsx'

export default function Outro() {
  const on = useAnimate()
  const [shared, setShared] = useState('')

  const share = async () => {
    const data = { title: `기호 ${candidate.number}번 ${candidate.name}`, text: closing, url: location.href }
    try {
      if (navigator.share) { await navigator.share(data); return }
      await navigator.clipboard.writeText(location.href)
      setShared('링크를 복사했어요')
    } catch {
      /* 공유 창을 닫은 경우 */
    }
  }

  return (
    <section className="outro">
      <div className="wrap">
        <p className="outro-closing"><Rise>{closing}</Rise></p>
        <motion.p className="outro-name" {...fadeUp(on, 0.2)}>
          <span className="outro-num">{candidate.number}</span>
          <span>{candidate.name}</span>
        </motion.p>
        <motion.p className="outro-date" {...fadeUp(on, 0.3)}>
          {candidate.voteDate ? `${candidate.voteDate} 투표` : '투표일을 data.js에 넣어주세요'}
        </motion.p>
        <button type="button" className="btn btn-light" onClick={share}>친구에게 공유하기</button>
        {shared && <p className="outro-toast" role="status">{shared}</p>}
      </div>
      <footer className="footer">{candidate.school} {candidate.role} {candidate.name}</footer>
    </section>
  )
}
