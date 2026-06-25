import { useEffect, useRef } from 'react'

export default function Experience() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.15 }
    )
    ref.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const tags = [
    'JavaScript', 'React', 'Node.js', 'MongoDB', 'REST APIs',
    'Authentication', 'AI/ML Integration', 'Cloud Services', 'WebSockets', 'Docker',
  ]

  return (
    <section className="section experience-bg" id="experience" ref={ref}>
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">Experience</span>
          <h2 className="section-title">My <span>Journey</span></h2>
          <p className="section-subtitle">
            Building and shipping full-stack applications across hackathons and academic projects.
          </p>
        </div>

        <div className="experience-card reveal">
          <div className="exp-header">
            <div>
              <div className="exp-role">Full-Stack Developer</div>
              <div className="exp-company">Academic & Hackathon Projects</div>
            </div>
            <span className="exp-badge">2024 – Present</span>
          </div>

          <p className="exp-description">
            Developed full-stack web applications using JavaScript technologies and modern
            development practices. Built frontend interfaces, backend APIs, authentication
            systems, and real-time features. Collaborated in hackathons and team projects,
            contributing to design, development, and deployment. Worked extensively with
            AI/ML integrations, cloud services (AWS, Kubernetes), and scalable web
            architectures — gaining hands-on experience across the entire software
            development lifecycle.
          </p>

          <div className="exp-tags">
            {tags.map(tag => (
              <span className="project-tag" key={tag}>{tag}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
