import { useEffect, useRef } from 'react'
import { FiCalendar, FiAward } from 'react-icons/fi'

export default function Education() {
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
    <section className="section" id="education" ref={ref}>
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">Education</span>
          <h2 className="section-title">Academic <span>Background</span></h2>
          <p className="section-subtitle">
            Building a strong foundation in technology and engineering.
          </p>
        </div>

        <div className="education-card reveal">
          <div className="edu-icon-wrap">
            <FiAward size={32} color="var(--gold)" />
          </div>
          <div>
            <div className="edu-degree">
              Bachelor of Engineering (B.E.) in Information Technology
            </div>
            <div className="edu-college">
              Pune Vidhyarthi Griha's College of Engineering and Technology, Pune
            </div>
            <div className="edu-details">
              <div className="edu-detail">
                <FiCalendar size={14} />
                <span>2024 – 2028</span>
              </div>
              <div className="edu-detail">
                <FiAward size={14} />
                <span>1st Year</span>
              </div>
              <div className="edu-cgpa">
                CGPA: 8.4
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
