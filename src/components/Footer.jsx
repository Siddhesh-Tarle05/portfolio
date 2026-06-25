import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-social">
          <a
            href="https://github.com/Siddhesh-Tarle05"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-link"
            aria-label="GitHub"
          >
            <FiGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/siddhesh-tarle-05301a349/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-link"
            aria-label="LinkedIn"
          >
            <FiLinkedin />
          </a>
          <a
            href="mailto:tarlesiddhesh@gmail.com"
            className="footer-social-link"
            aria-label="Email"
          >
            <FiMail />
          </a>
        </div>

        <p className="footer-copy">
          Designed & Built with <span>♥</span> by{' '}
          <span>Siddhesh Tarle</span> · {year}
        </p>
      </div>
    </footer>
  )
}
