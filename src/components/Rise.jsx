import { motion } from 'motion/react'
import { useAnimate, EASE, VIEW } from '../useAnimate.js'

// 가려진 칸 아래에서 글자가 스르륵 올라옴 (참고 사이트의 Fade In Overflow)
// 관찰은 바깥 칸에서: 안쪽 글자는 칸 밖에 숨어 있어서 화면 진입을 감지 못함
export default function Rise({ children, delay = 0, className = '' }) {
  const on = useAnimate()
  if (!on) return <span className={`rise ${className}`}><span className="rise-in">{children}</span></span>
  return (
    <motion.span className={`rise ${className}`} initial="hide" whileInView="show" viewport={VIEW}>
      <motion.span
        className="rise-in"
        variants={{ hide: { y: '105%' }, show: { y: 0 } }}
        transition={{ duration: 1.3, ease: EASE, delay }}
      >
        {children}
      </motion.span>
    </motion.span>
  )
}
