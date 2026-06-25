import { useState, useRef, useEffect } from 'react'
import { FiMail, FiPhone, FiLinkedin, FiGithub, FiSend } from 'react-icons/fi'

const FORMSPREE_URL = 'https://formspree.io/f/mwvdlvvz'

export default function Contact() {
  const ref = useRef(null)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | loading | success | error

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    )
    ref.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const handleChange = e => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async e => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
        }),
      })
      if (res.ok) {
        setStatus('success')
        setForm({ name: '', email: '', subject: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const contactLinks = [
    {
      href: 'mailto:tarlesiddhesh@gmail.com',
      icon: <FiMail />,
      label: 'Email',
      value: 'tarlesiddhesh@gmail.com',
    },
    {
      href: 'tel:+919511657571',
      icon: <FiPhone />,
      label: 'Phone',
      value: '+91 9511657571',
    },
    {
      href: 'https://www.linkedin.com/in/siddhesh-tarle-05301a349/',
      icon: <FiLinkedin />,
      label: 'LinkedIn',
      value: 'siddhesh-tarle-05301a349',
      external: true,
    },
    {
      href: 'https://github.com/Siddhesh-Tarle05',
      icon: <FiGithub />,
      label: 'GitHub',
      value: 'Siddhesh-Tarle05',
      external: true,
    },
  ]

  return (
    <section className="section" id="contact" ref={ref}>
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">Get In Touch</span>
          <h2 className="section-title">Let's <span>Connect</span></h2>
          <p className="section-subtitle">
            Have a project in mind or want to collaborate? I'd love to hear from you!
          </p>
        </div>

        <div className="contact-grid">
          {/* Left — Info */}
          <div className="contact-info reveal">
            <h3>Let's build something amazing together</h3>
            <p>
              I'm currently open to internship opportunities, freelance projects, and
              collaborative hackathons. Whether it's a quick question or a full project
              discussion — my inbox is always open!
            </p>

            <div className="contact-links">
              {contactLinks.map(link => (
                <a
                  key={link.label}
                  href={link.href}
                  className="contact-link-item"
                  {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <div className="contact-link-icon">{link.icon}</div>
                  <div className="contact-link-text">
                    <span className="contact-link-label">{link.label}</span>
                    <span className="contact-link-value">{link.value}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Right — Form */}
          <div className="contact-form-wrap reveal" style={{ transitionDelay: '0.15s' }}>
            {status === 'success' ? (
              <div className="form-success">
                <div className="form-success-icon"><FiSend /></div>
                <h3>Message Sent!</h3>
                <p>Thanks for reaching out. I'll get back to you within 24 hours.</p>
                <button
                  onClick={() => setStatus('idle')}
                  className="btn-secondary"
                  style={{ marginTop: '20px' }}
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} id="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Your Name</label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <input
                    id="subject"
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Project Collaboration / Internship Opportunity..."
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project or opportunity..."
                    required
                  />
                </div>

                {status === 'error' && (
                  <p style={{ color: '#EF4444', fontSize: '0.88rem', marginBottom: '12px' }}>
                    ⚠️ Something went wrong. Please try again or email directly.
                  </p>
                )}

                <button
                  type="submit"
                  className="form-submit-btn"
                  disabled={status === 'loading'}
                  id="submit-contact"
                >
                  {status === 'loading' ? (
                    'Sending...'
                  ) : (
                    <>
                      <FiSend size={16} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
