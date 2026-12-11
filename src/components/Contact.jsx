import { useState } from 'react'
import { motion } from 'motion/react'
import { candidate, contact } from '../data.js'
import { useAnimate, fadeUp } from '../useAnimate.js'
import Rise from './Rise.jsx'

export default function Contact() {
  const on = useAnimate()
  const [copied, setCopied] = useState('') // 방금 복사한 칸: 'instagram' | 'discord'

  const copy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(key)
      setTimeout(() => setCopied(''), 1800)
    } catch {
      window.prompt('아래 아이디를 복사하세요', text)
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
              <>
                <p className="contact-id">@{contact.instagram}</p>
                <div className="contact-actions">
                  <button type="button" className="btn" onClick={() => copy('instagram', contact.instagram)}>
                    {copied === 'instagram' ? '복사됨' : '아이디 복사'}
                  </button>
                  <a className="btn btn-ghost" href={`https://instagram.com/${contact.instagram}`} target="_blank" rel="noreferrer">
                    인스타 프로필 열기
                  </a>
                </div>
              </>
            ) : (
              <p className="contact-empty">아이디를 data.js에 넣어주세요</p>
            )}
          </div>

          <div className="contact-card">
            <p className="contact-label">디스코드</p>
            {contact.discord || contact.discordId ? (
              <>
                {contact.discord && <p className="contact-id">{contact.discord}</p>}
                <div className="contact-actions">
                  {contact.discord && (
                    <button type="button" className="btn" onClick={() => copy('discord', contact.discord)}>
                      {copied === 'discord' ? '복사됨' : '아이디 복사'}
                    </button>
                  )}
                  {contact.discordId && (
                    <a className={contact.discord ? 'btn btn-ghost' : 'btn'} href={`https://discord.com/users/${contact.discordId}`} target="_blank" rel="noreferrer">
                      디스코드 프로필 열기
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
