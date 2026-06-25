import { useEffect, useRef } from 'react'
import { FiMapPin, FiMail, FiPhone, FiCalendar } from 'react-icons/fi'

export default function About() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.15 }
    )
    ref.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="section" id="about" ref={ref}>
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">About Me</span>
          <h2 className="section-title">Who I <span>Am</span></h2>
          <p className="section-subtitle">
            A passionate developer from Pune, building the future one line of code at a time.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-avatar-wrap reveal">
            <div className="about-photo-frame">
              <img
                src="/photo.jpg"
                alt="Siddhesh Tarle"
                className="about-photo"
              />
            </div>
          </div>

          <div className="about-text reveal" style={{ transitionDelay: '0.15s' }}>
            <h3>Aspiring Full-Stack Developer</h3>
            <p>
              I'm a B.E. Information Technology student at Pune Vidhyarthi Griha's College
              of Engineering and Technology with a CGPA of 8.4. I specialize in MERN Stack
              development and love building impactful, scalable web applications.
            </p>
            <p>
              From cloud-based coding environments with AI agents to financial fraud detection
              platforms — I've had the opportunity to work on challenging, real-world problems
              in hackathons and personal projects. I thrive in collaborative environments and
              constantly push myself to learn and grow.
            </p>

            <div className="about-info-grid">
              <div className="about-info-item">
                <span className="about-info-label">
                  <FiMapPin size={11} style={{ marginRight: 4 }} />
                  Location
                </span>
                <span className="about-info-value">Pune, Maharashtra</span>
              </div>
              <div className="about-info-item">
                <span className="about-info-label">
                  <FiMail size={11} style={{ marginRight: 4 }} />
                  Email
                </span>
                <span className="about-info-value">
                  <a href="mailto:tarlesiddhesh@gmail.com">tarlesiddhesh@gmail.com</a>
                </span>
              </div>
              <div className="about-info-item">
                <span className="about-info-label">
                  <FiPhone size={11} style={{ marginRight: 4 }} />
                  Phone
                </span>
                <span className="about-info-value">+91 9511657571</span>
              </div>
              <div className="about-info-item">
                <span className="about-info-label">
                  <FiCalendar size={11} style={{ marginRight: 4 }} />
                  Availability
                </span>
                <span className="about-info-value" style={{ color: 'var(--gold)' }}>
                  Open to Opportunities
                </span>
              </div>
            </div>

            <div style={{ marginTop: '28px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <a
                href="https://www.linkedin.com/in/siddhesh-tarle-05301a349/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Connect on LinkedIn
              </a>
              <a
                href="https://github.com/Siddhesh-Tarle05"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                GitHub Profile
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
