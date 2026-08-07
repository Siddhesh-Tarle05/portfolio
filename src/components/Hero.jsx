import { useState, useEffect } from 'react'
import { FiGithub, FiLinkedin, FiArrowDown, FiMail } from 'react-icons/fi'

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

          {/* Eyebrow */}
          <div className="hero-eyebrow">
            <div className="hero-eyebrow-line" />
            <span className="hero-eyebrow-text">Hello, World!</span>
          </div>

          {/* Name */}
          <h1 className="hero-name">
            <span className="hero-name-first">Siddhesh </span>
            <span className="hero-name-last">Tarle</span>
          </h1>

          {/* Typewriter role */}
          <div className="hero-title-wrap">
            <span className="hero-title-text">I'm a </span>
            <span className="hero-title-highlight">
              {displayed}
              <span className="cursor" />
            </span>
          </div>

          {/* Summary */}
          <p className="hero-summary">
            Full-Stack Developer skilled in the MERN Stack, building scalable and
            performant web applications. Experienced in cloud infrastructure, AI integrations,
            and real-time systems with a track record in hackathons and open-source projects.
          </p>

          {/* CTA Buttons */}
          <div className="hero-cta">
            <a href="#projects" className="btn-primary" onClick={scrollTo('#projects')}>
              View My Work
              <span>&#8594;</span>
            </a>
            <a href="#contact" className="btn-secondary" onClick={scrollTo('#contact')}>
              Get In Touch
            </a>
          </div>

          {/* Social Icons Row */}
          <div className="hero-social">
            <a
              href="https://github.com/Siddhesh-Tarle05"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
              aria-label="GitHub"
            >
              <FiGithub size={18} />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/siddhesh-tarle-05301a349/"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
              aria-label="LinkedIn"
            >
              <FiLinkedin size={18} />
              <span>LinkedIn</span>
            </a>
          </div>

          {/* Stats */}
          <div className="hero-stats">
            <div className="hero-stat">
              <span className="hero-stat-number">7+</span>
              <span className="hero-stat-label">Hackathons</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-number">160+</span>
              <span className="hero-stat-label">DSA Problems</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-number">8.2</span>
              <span className="hero-stat-label">CGPA</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        onClick={scrollTo('#about')}
        className="hero-scroll-indicator"
      >
        <span>Scroll</span>
        <FiArrowDown />
      </a>
    </section>
  )
}



