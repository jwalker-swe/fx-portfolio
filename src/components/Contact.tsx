import { useState } from 'react'
import Reveal from './Reveal'

const EMAIL = 'jwalkervfx@gmail.com'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  function handleEmailClick() {
    navigator.clipboard?.writeText(EMAIL).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <section id="contact">
      <div className="contact">
        <Reveal>
          <h2 className="contact-title">
            Building something that needs
            <br />
            simulation, systems, or scale?
            <br />
            <a href={`mailto:${EMAIL}`} onClick={handleEmailClick}>
              Let&apos;s talk →
            </a>
          </h2>
        </Reveal>
        <Reveal className="contact-row">
          <div className="contact-links">
            <span className="contact-email-wrap">
              <a href={`mailto:${EMAIL}`} onClick={handleEmailClick}>
                Email
              </a>
              <span className="contact-copied-toast" aria-live="polite">
                {copied ? `Copied ${EMAIL}` : ''}
              </span>
            </span>
            <a href="https://linkedin.com/in/jwalkerfx">LinkedIn</a>
            <a href="https://github.com/jwalker-swe">GitHub</a>
          </div>
          <footer>Atlanta, GA — Open to Relocation / Remote — © 2026</footer>
        </Reveal>
      </div>
    </section>
  )
}
