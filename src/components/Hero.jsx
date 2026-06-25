import { useState, useEffect } from 'react'
import { FiGithub, FiLinkedin, FiArrowDown } from 'react-icons/fi'

const roles = ['MERN Stack Developer', 'Full-Stack Developer', 'Problem Solver', 'Hackathon Enthusiast']

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)
  const [charIndex, setCharIndex] = useState(0)

  useEffect(() => {
    const current = roles[roleIndex]
    let timeout

    if (!deleting && charIndex < current.length) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, charIndex + 1))
        setCharIndex(i => i + 1)
      }, 80)
    } else if (!deleting && charIndex === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2200)
    } else if (deleting && charIndex > 0) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, charIndex - 1))
        setCharIndex(i => i - 1)
      }, 40)
    } else if (deleting && charIndex === 0) {
      setDeleting(false)
      setRoleIndex(i => (i + 1) % roles.length)
    }

    return () => clearTimeout(timeout)
  }, [charIndex, deleting, roleIndex])

  const scrollTo = (id) => (e) => {
    e.preventDefault()
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero" id="hero">
      <div className="hero-bg" />
      <div className="hero-grid" />

      <div className="container">
        <div className="hero-content">
          <div className="hero-eyebrow">
            <div className="hero-eyebrow-line" />
            <span className="hero-eyebrow-text">Hello, World!</span>
          </div>

          <h1 className="hero-name">
            <span className="hero-name-first">Siddhesh</span>
            <br />
            <span className="hero-name-last">Tarle</span>
          </h1>

          <div className="hero-title-wrap">
            <span className="hero-title-text">I'm a </span>
            <span className="hero-title-highlight">
              {displayed}
              <span className="cursor" />
            </span>
          </div>

          <p className="hero-summary">
            Aspiring Software Developer skilled in MERN Stack development. Experienced in
            building full-stack web applications with strong problem-solving, debugging,
            and teamwork skills. Passionate about learning new technologies and creating
            impactful software solutions.
          </p>

          <div className="hero-cta">
            <a href="#projects" className="btn-primary" onClick={scrollTo('#projects')}>
              View My Work
              <span>&#8594;</span>
            </a>
            <a href="#contact" className="btn-secondary" onClick={scrollTo('#contact')}>
              Get In Touch
            </a>
            <a
              href="https://github.com/Siddhesh-Tarle05"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              style={{ padding: '13px 18px' }}
              aria-label="GitHub"
            >
              <FiGithub size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/siddhesh-tarle-05301a349/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              style={{ padding: '13px 18px' }}
              aria-label="LinkedIn"
            >
              <FiLinkedin size={18} />
            </a>
          </div>

          <div className="hero-stats">
            <div className="hero-stat">
              <span className="hero-stat-number">5+</span>
              <span className="hero-stat-label">Hackathons</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-number">2</span>
              <span className="hero-stat-label">Wins</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-number">100+</span>
              <span className="hero-stat-label">DSA Problems</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-number">8.4</span>
              <span className="hero-stat-label">CGPA</span>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        onClick={scrollTo('#about')}
        style={{
          position: 'absolute',
          bottom: '40px',
          left: '50%',
          transform: 'translateX(-50%)',
          color: 'var(--text-muted)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          textDecoration: 'none',
          fontSize: '0.75rem',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          animation: 'float 2s ease-in-out infinite',
          zIndex: 1,
        }}
      >
        <span>Scroll</span>
        <FiArrowDown />
      </a>
    </section>
  )
}
