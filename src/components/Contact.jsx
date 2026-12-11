import { useState } from 'react'
import { motion } from 'motion/react'
import { candidate, contact } from '../data.js'
import { useAnimate, fadeUp } from '../useAnimate.js'
import Rise from './Rise.jsx'

export default function Contact() {
  const on = useAnimate()
  const [copied, setCopied] = useState(false)

  const copyDiscord = async () => {
    try {
      await navigator.clipboard.writeText(contact.discord)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.prompt('아래 사용자명을 복사하세요', contact.discord)
    }
  }

  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <h2 className="section-title"><Rise>{candidate.name}에게 직접 물어보세요</Rise></h2>
        <motion.p className="contact-sub" {...fadeUp(on, 0.2)}>공약이 궁금하거나 건의하고 싶은 게 있으면 편하게 연락 주세요.</motion.p>

        <motion.div className="contact-grid" {...fadeUp(on, 0.3)}>
          <div className="contact-card">
            <p className="contact-label">인스타그램</p>
            {contact.instagram ? (
              <a className="btn" href={`https://instagram.com/${contact.instagram}`} target="_blank" rel="noreferrer">
                @{contact.instagram} 열기
              </a>
            ) : (
              <p className="contact-empty">아이디를 data.js에 넣어주세요</p>
            )}
          </div>

          <div className="contact-card">
            <p className="contact-label">디스코드</p>
            {contact.discord ? (
              <>
                <p className="contact-id">{contact.discord}</p>
                <div className="contact-actions">
                  <button type="button" className="btn" onClick={copyDiscord}>
                    {copied ? '복사됨' : '사용자명 복사'}
                  </button>
                  {contact.discordId && (
                    <a className="btn btn-ghost" href={`https://discord.com/users/${contact.discordId}`} target="_blank" rel="noreferrer">
                      프로필 열기
                    </a>
                  )}
                </div>
              </>
            ) : (
              <p className="contact-empty">사용자명을 data.js에 넣어주세요</p>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
