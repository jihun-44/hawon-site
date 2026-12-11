import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { useAnimate, VIEW } from '../useAnimate.js'
import Rise from './Rise.jsx'

const items = [
  { src: 'img/poster.webp', alt: '이하원 후보 포스터', label: '포스터' },
  { src: 'img/picket.webp', alt: '이하원 후보 선거 피켓', label: '피켓' },
]

// 붓으로 칠하듯 왼쪽에서 오른쪽으로 비스듬히 드러남 (점 개수를 맞춰야 부드럽게 이어짐)
const HIDDEN = 'polygon(0% 0%, 0% 0%, -20% 100%, 0% 100%)'
const SHOWN = 'polygon(0% 0%, 120% 0%, 100% 100%, 0% 100%)'

// 화면에 들어오면 포스터 → 피켓 순서로 칠해지듯 나타남
export default function Gallery() {
  const on = useAnimate()
  const [open, setOpen] = useState(null)

  useEffect(() => {
    if (open === null) return
    const close = (e) => e.key === 'Escape' && setOpen(null)
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [open])

  return (
    <section className="gallery">
      <div className="wrap">
        <h2 className="section-title"><Rise>포스터 · 피켓</Rise></h2>
        <div className="gallery-grid">
          {items.map((it, i) => (
            <motion.button
              key={it.src}
              type="button"
              className="gallery-item"
              onClick={() => setOpen(i)}
              {...(on && {
                initial: { clipPath: HIDDEN },
                whileInView: { clipPath: SHOWN, transitionEnd: { clipPath: 'none' } }, // 다 칠하면 그림자가 잘리지 않게 해제
                viewport: VIEW,
                transition: { duration: 1.2, ease: [0.65, 0, 0.35, 1], delay: 0.1 + i * 0.35 },
              })}
            >
              <img src={it.src} alt={it.alt} loading="lazy" />
              <span className="gallery-label">{it.label} 크게 보기</span>
            </motion.button>
          ))}
        </div>
      </div>

      {open !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={items[open].alt} onClick={() => setOpen(null)}>
          <img src={items[open].src} alt={items[open].alt} />
          <button type="button" className="lightbox-close" onClick={() => setOpen(null)}>닫기</button>
        </div>
      )}
    </section>
  )
}
