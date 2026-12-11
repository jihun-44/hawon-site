import { useEffect, useRef, useState } from 'react'
import { motion, useInView, animate } from 'motion/react'
import { candidate } from '../data.js'
import { useAnimate, EASE } from '../useAnimate.js'

const SNAP_MS = 500 // 장면을 화면에 맞춰 세우는 시간
const PLAY_MS = 1900 // '거꾸로'가 다 뒤집힐 때까지 (0.7초 대기 + 1.2초)
const SCROLL_KEYS = ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' ']

// 애니메이션 동안 휠·터치·키보드 스크롤을 막음. 돌려받은 함수로 해제.
function lockScroll() {
  const stop = (e) => e.preventDefault()
  const stopKey = (e) => SCROLL_KEYS.includes(e.key) && e.preventDefault()
  window.addEventListener('wheel', stop, { passive: false })
  window.addEventListener('touchmove', stop, { passive: false })
  window.addEventListener('keydown', stopKey)
  return () => {
    window.removeEventListener('wheel', stop)
    window.removeEventListener('touchmove', stop)
    window.removeEventListener('keydown', stopKey)
  }
}

// "안경은 거꾸로, 일은 똑바로!"
// 60% 이상 들어오면 화면에 딱 맞춰 멈추고, 사진이 들어오고 '거꾸로'가 뒤집힌 뒤 다시 스크롤 가능
export default function Flip() {
  const ref = useRef(null)
  const on = useAnimate()
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const [play, setPlay] = useState(false)
  const jumpUntil = useRef(0) // 메뉴(#about 등) 눌러 지나가는 중이면 붙잡지 않음

  useEffect(() => {
    const onClick = (e) => {
      if (e.target.closest('a[href^="#"]')) jumpUntil.current = Date.now() + 2000
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  useEffect(() => {
    if (!on || !inView) return
    if (Date.now() < jumpUntil.current) { setPlay(true); return } // 재생만, 고정·잠금 없음
    const unlock = lockScroll()
    setPlay(true) // 화면을 맞추는 동안 사진이 같이 들어옴
    const t = setTimeout(unlock, PLAY_MS)
    // 'instant': html의 scroll-behavior: smooth가 매 프레임 이동을 늦추지 않게
    const snap = animate(window.scrollY, ref.current.offsetTop, {
      duration: SNAP_MS / 1000,
      ease: EASE,
      onUpdate: (y) => window.scrollTo({ top: y, behavior: 'instant' }),
    })
    return () => { snap.stop(); clearTimeout(t); unlock() }
  }, [on, inView])

  const state = !on || play ? 'show' : 'hide'

  return (
    <section ref={ref} className="flip">
      <div className="flip-stage">
        <h2 className="flip-text">
          <span>안경은</span>
          <motion.span
            className="flip-word"
            initial={on ? 'hide' : 'show'}
            animate={state}
            variants={{ hide: { rotate: 0 }, show: { rotate: 180 } }}
            transition={{ duration: 1.2, ease: EASE, delay: 0.7 }}
          >
            거꾸로
          </motion.span>
          <span>일은</span>
          <span className="flip-strong">똑바로!</span>
        </h2>
        <motion.figure
          className="flip-photo"
          initial={on ? 'hide' : 'show'}
          animate={state}
          variants={{ hide: { x: 120, opacity: 0 }, show: { x: 0, opacity: 1 } }}
          transition={{ duration: 1.3, ease: EASE }}
        >
          <span className="flip-badge" aria-label={`기호 ${candidate.number}번`}>{candidate.number}</span>
          <img src="img/peace.webp" alt="브이를 한 이하원 후보" />
        </motion.figure>
      </div>
    </section>
  )
}
