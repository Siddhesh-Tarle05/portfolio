import { useEffect, useRef } from 'react'
import { FiGithub, FiExternalLink } from 'react-icons/fi'

const projects = [
  {
    number: '01',
    name: 'CodeSpace – Cloud Development Environment with AI Coding Agent',
    github: 'https://github.com/Siddhesh-Tarle05/codeSpace',
    bullets: [
      'Developed a cloud-based development platform using Kubernetes, provisioning isolated containers for secure user workspaces.',
      'Built scalable microservices with RabbitMQ, Redis, and AWS S3 for communication, lifecycle management, and data persistence.',
      'Integrated LangChain, Mistral AI, and WebSockets to enable real-time collaboration and AI-assisted code generation within workspaces.',
    ],
    tags: ['Kubernetes', 'RabbitMQ', 'Redis', 'AWS S3', 'LangChain', 'Mistral AI', 'WebSockets', 'React', 'Node.js'],
  },
  {
    number: '02',
    name: 'Memora – Smart Content Management and Retrieval System',
    github: 'https://github.com/Siddhesh-Tarle05/Memora',
    bullets: [
      'Built a full-stack platform for saving and organizing content from websites, YouTube, and social media.',
      'Implemented secure authentication and personalized content management.',
      'Integrated ChromaDB for semantic search and context-aware content retrieval.',
      'Developed a Chrome Extension for seamless browser-based content saving.',
    ],
    tags: ['React', 'Node.js', 'MongoDB', 'ChromaDB', 'Chrome Extension', 'JWT', 'REST APIs'],
  },
  {
    number: '03',
    name: 'GraphSentinel – Financial Fraud Ring Detection Platform',
    github: 'https://github.com/rahulkate173/Webapp-graphSentinel',
    bullets: [
      'Developed frontend features and backend APIs for a financial fraud detection platform during a hackathon.',
      'Implemented JWT authentication, real-time job monitoring using Socket.IO, and interactive fraud analysis dashboards.',
      'Integrated deployed FastAPI-based ML services powered by Graph Neural Networks for fraud detection.',
      'Contributed to application deployment and end-to-end platform integration.',
    ],
    tags: ['React', 'FastAPI', 'Socket.IO', 'JWT', 'Graph Neural Networks', 'Python', 'Node.js'],
  },
]

export default function Projects() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    )
    ref.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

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

        <div className="projects-grid">
          {projects.map((project, i) => (
            <div
              className="project-card reveal"
              key={project.number}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="project-header">
                <span className="project-number">Project {project.number}</span>
                <div className="project-links">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    <FiGithub size={14} />
                    GitHub
                  </a>
                </div>
              </div>

              <h3 className="project-name">{project.name}</h3>

              <ul className="project-bullets">
                {project.bullets.map((b, j) => (
                  <li key={j}>{b}</li>
                ))}
              </ul>

              <div className="project-tags">
                {project.tags.map(tag => (
                  <span className="project-tag" key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
