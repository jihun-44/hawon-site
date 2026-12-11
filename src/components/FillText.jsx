import { motion } from 'motion/react'
import { useAnimate } from '../useAnimate.js'

const RED = document.documentElement.dataset.theme === 'red' // index.html에서 ?red로 정함
const LIGHT = RED ? '#F7D3CF' : '#CFDDF7'
const DARK = RED ? '#C40A0A' : '#0624CA'
const TOTAL = 1.6 // 문장 전체가 채워지는 데 걸리는 초

// 화면에 충분히(60%) 들어오면 글자가 한 글자씩 자동으로 파랗게 채워지는 문장
export default function FillText({ text, delay = 0, as: Tag = 'p', className = '' }) {
  const on = useAnimate()
  const chars = [...text]
  const MTag = motion[Tag]

  if (!on) return <Tag className={`fill ${className}`} style={{ color: DARK }}>{text}</Tag>
  return (
    <MTag className={`fill ${className}`} aria-label={text} initial="hide" whileInView="show" viewport={{ once: true, amount: 0.6 }}>
      {chars.map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          variants={{ hide: { color: LIGHT }, show: { color: DARK } }}
          transition={{ duration: 0.4, delay: delay + (i / chars.length) * TOTAL }}
        >
          {ch}
        </motion.span>
      ))}
    </MTag>
  )
}
