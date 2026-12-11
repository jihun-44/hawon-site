import { candidate, contact } from '../data.js'

export default function Header() {
  return (
    <header className="header">
      <a href="#top" className="brand">
        <img className="brand-logo" src="img/logo.png" alt={`기호 ${candidate.number}번`} />
        <span>{candidate.name}</span>
      </a>
      <nav className="nav">
        <a href="#pledges">공약</a>
        <a href="#about">소개</a>
        {contact.enabled && <a href="#contact" className="nav-cta">문의하기</a>}
      </nav>
    </header>
  )
}
