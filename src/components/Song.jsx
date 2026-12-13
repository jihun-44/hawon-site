import { useRef, useState } from 'react'
import { song } from '../data.js'

// 오른쪽 아래 구석에 고정된 CD 플레이어. 자동재생 없음: 누를 때만 재생, 계속 반복.
export default function Song() {
  const audio = useRef(null)
  const [playing, setPlaying] = useState(false)

  const toggle = () => {
    const a = audio.current
    if (a.paused) a.play().then(() => setPlaying(true)).catch(() => setPlaying(false))
    else { a.pause(); setPlaying(false) }
  }

  return (
    <div className="player">
      <img className={`cd ${playing ? 'is-spin' : ''}`} src="img/face-cd.webp" alt="" />
      <span className="player-title">{song.title}</span>
      <button type="button" className="player-btn" onClick={toggle} aria-label={playing ? '선거송 일시정지' : '선거송 재생'}>
        {playing ? (
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" /></svg>
        )}
      </button>
      <audio ref={audio} src={song.src} loop preload="none" />
    </div>
  )
}
