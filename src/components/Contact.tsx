import Reveal from './Reveal'

export default function Contact() {
  return (
    <section id="contact">
      <div className="contact">
        <Reveal>
          <h2 className="contact-title">
            Building something that needs
            <br />
            simulation, systems, or scale?
            <br />
            <a href="mailto:jwalkervfx@gmail.com">Let&apos;s talk →</a>
          </h2>
        </Reveal>
        <Reveal className="contact-row">
          <div className="contact-links">
            <a href="mailto:jwalkervfx@gmail.com">Email</a>
            <a href="#">LinkedIn</a>
            <a href="#">ArtStation</a>
            <a href="#">GitHub</a>
          </div>
          <footer>Atlanta, GA — Open to Vancouver / Montreal / Remote — © 2026</footer>
        </Reveal>
      </div>
    </section>
  )
}
