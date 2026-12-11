import { useEffect, useState } from 'react'

// 컴퓨터(넓은 화면)이고 "동작 줄이기"를 켜지 않았을 때만 애니메이션을 켭니다.
// 폰에서는 false → 모든 장면이 '완성된 상태'로 바로 보여요.
const QUERY = '(min-width: 769px) and (prefers-reduced-motion: no-preference)'

export function useAnimate() {
  const get = () => typeof window !== 'undefined' && window.matchMedia(QUERY).matches
  const [on, setOn] = useState(get)

  useEffect(() => {
    const mq = window.matchMedia(QUERY)
    const update = () => setOn(mq.matches)
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  return on
}

// 참고 사이트(Beauté)의 outExpo: 처음엔 빠르고 끝에서 부드럽게 멈춤
export const EASE = [0.16, 1, 0.3, 1]
// 화면 아래 10% 안쪽까지 들어오면 한 번 재생 (다시 올려도 되돌리지 않음)
export const VIEW = { once: true, margin: '0px 0px -10% 0px' }

// 아래에서 살짝 떠오르며 나타남. 애니메이션이 꺼져 있으면 아무것도 안 함.
export const fadeUp = (on, delay = 0, y = 24) =>
  on
    ? { initial: { opacity: 0, y }, whileInView: { opacity: 1, y: 0 }, viewport: VIEW, transition: { duration: 1, ease: EASE, delay } }
    : {}
