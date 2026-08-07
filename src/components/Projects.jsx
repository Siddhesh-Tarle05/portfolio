import { useEffect, useRef } from 'react'
import { FiGithub, FiCode, FiServer, FiShield, FiArrowUpRight } from 'react-icons/fi'

const projects = [
  {
    number: '01',
    fullName: 'CodeSpace – Cloud Development Environment with AI Coding Agent',
    github: 'https://github.com/Siddhesh-Tarle05/codeSpace',
    icon: <FiCode />,
    accent: '#F59E0B',
    bullets: [
      'Developed a cloud-based development platform using Kubernetes, provisioning isolated containers for secure user workspaces.',
      'Built scalable microservices with RabbitMQ, Redis, and AWS S3 for communication, lifecycle management, and data persistence.',
      'Integrated LangChain, Mistral AI, and WebSockets to enable real-time collaboration and AI-assisted code generation.',
    ],
    tags: ['Kubernetes', 'RabbitMQ', 'Redis', 'AWS S3', 'LangChain', 'Mistral AI', 'WebSockets', 'React', 'Node.js'],
    featured: true,
  },
  {
    number: '02',
    fullName: 'Memora – Smart Content Management and Retrieval System',
    github: 'https://github.com/Siddhesh-Tarle05/Memora',
    icon: <FiServer />,
    accent: '#8B5CF6',
    bullets: [
      'Full-stack platform for saving and organizing content from websites, YouTube, and social media.',
      'ChromaDB for semantic search and context-aware content retrieval.',
      'Chrome Extension for seamless browser-based content saving.',
    ],
    tags: ['React', 'Node.js', 'MongoDB', 'ChromaDB', 'Chrome Extension', 'JWT'],
    featured: false,
  },
  {
    number: '03',
    fullName: 'GraphSentinel – Financial Fraud Ring Detection Platform',
    github: 'https://github.com/rahulkate173/Webapp-graphSentinel',
    icon: <FiShield />,
    accent: '#10B981',
    bullets: [
      'JWT authentication, real-time job monitoring via Socket.IO, and fraud analysis dashboards.',
      'FastAPI-based ML services powered by Graph Neural Networks for fraud detection.',
      'End-to-end platform integration and deployment during a hackathon.',
    ],
    tags: ['React', 'FastAPI', 'Socket.IO', 'JWT', 'Graph Neural Networks', 'Python'],
    featured: false,
  },
]

export default function Projects() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.07 }
    )
    ref.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const [featured, ...rest] = projects

  return (
    <section className="section" id="projects" ref={ref}>
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">Portfolio</span>
          <h2 className="section-title">Featured <span>Projects</span></h2>
          <p className="section-subtitle">
            Real-world projects built with modern technologies — from AI-powered cloud IDEs
            to fraud detection platforms.
          </p>
        </div>

        {/* Featured project — full width */}
        <div
          className="proj-featured reveal"
          style={{ '--accent': featured.accent }}
        >
          <div className="proj-featured-glow" style={{ background: featured.accent }} />
          <div className="proj-featured-border" style={{ background: `linear-gradient(90deg, transparent, ${featured.accent}, transparent)` }} />

          <div className="proj-featured-body">
            <div className="proj-featured-left">
              <div className="proj-num-badge" style={{ color: featured.accent, background: `${featured.accent}15`, border: `1px solid ${featured.accent}35` }}>
                Project {featured.number}
              </div>
              <div className="proj-featured-icon" style={{ color: featured.accent, background: `${featured.accent}15`, borderColor: `${featured.accent}40` }}>
                {featured.icon}
              </div>
              <h3 className="proj-featured-title">{featured.fullName}</h3>
              <div className="proj-featured-tags">
                {featured.tags.map(tag => (
                  <span key={tag} className="proj-tag" style={{ color: featured.accent, background: `${featured.accent}12`, borderColor: `${featured.accent}35` }}>
                    {tag}
                  </span>
                ))}
              </div>
              <a href={featured.github} target="_blank" rel="noopener noreferrer" className="proj-github-btn" style={{ '--accent': featured.accent }}>
                <FiGithub size={15} /> View on GitHub <FiArrowUpRight size={13} />
              </a>
            </div>
            <ul className="proj-featured-bullets">
              {featured.bullets.map((b, i) => (
                <li key={i}>
                  <span className="proj-bullet-dot" style={{ background: featured.accent }} />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Secondary projects — 2 columns */}
        <div className="proj-grid">
          {rest.map((project, i) => (
            <div
              key={project.number}
              className="proj-card reveal"
              style={{ '--accent': project.accent, transitionDelay: `${i * 0.12}s` }}
            >
              <div className="proj-card-glow" style={{ background: project.accent }} />
              <div className="proj-card-border" style={{ background: `linear-gradient(90deg, transparent, ${project.accent}, transparent)` }} />

              <div className="proj-card-num" style={{ color: project.accent, background: `${project.accent}12`, border: `1px solid ${project.accent}30` }}>
                Project {project.number}
              </div>

              <div className="proj-card-icon" style={{ color: project.accent, background: `${project.accent}12`, borderColor: `${project.accent}35` }}>
                {project.icon}
              </div>

              <h3 className="proj-card-title">{project.fullName}</h3>

              <ul className="proj-card-bullets">
                {project.bullets.map((b, j) => (
                  <li key={j}>
                    <span className="proj-bullet-dot" style={{ background: project.accent }} />
                    {b}
                  </li>
                ))}
              </ul>

              <div className="proj-card-footer">
                <div className="proj-card-tags">
                  {project.tags.slice(0, 4).map(tag => (
                    <span key={tag} className="proj-tag" style={{ color: project.accent, background: `${project.accent}12`, borderColor: `${project.accent}30` }}>
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 4 && (
                    <span className="proj-tag" style={{ color: project.accent, background: `${project.accent}12`, borderColor: `${project.accent}30` }}>
                      +{project.tags.length - 4}
                    </span>
                  )}
                </div>
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="proj-github-btn" style={{ '--accent': project.accent }}>
                  <FiGithub size={14} /> GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

