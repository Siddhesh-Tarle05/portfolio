import { useEffect, useRef } from 'react'
import { FiGithub, FiCode, FiServer, FiShield } from 'react-icons/fi'

const projects = [
  {
    number: '01',
    name: 'CodeSpace',
    fullName: 'CodeSpace – Cloud Development Environment with AI Coding Agent',
    github: 'https://github.com/Siddhesh-Tarle05/codeSpace',
    icon: <FiCode />,
    accent: '#F59E0B',
    bullets: [
      'Developed a cloud-based development platform using Kubernetes, provisioning isolated containers for secure user workspaces.',
      'Built scalable microservices with RabbitMQ, Redis, and AWS S3 for communication, lifecycle management, and data persistence.',
      'Integrated LangChain, Mistral AI, and WebSockets to enable real-time collaboration and AI-assisted code generation within workspaces.',
    ],
    tags: ['Kubernetes', 'RabbitMQ', 'Redis', 'AWS S3', 'LangChain', 'Mistral AI', 'WebSockets', 'React', 'Node.js'],
    featured: true,
  },
  {
    number: '02',
    name: 'Memora',
    fullName: 'Memora – Smart Content Management and Retrieval System',
    github: 'https://github.com/Siddhesh-Tarle05/Memora',
    icon: <FiServer />,
    accent: '#8B5CF6',
    bullets: [
      'Built a full-stack platform for saving and organizing content from websites, YouTube, and social media.',
      'Implemented secure authentication and personalized content management.',
      'Integrated ChromaDB for semantic search and context-aware content retrieval.',
      'Developed a Chrome Extension for seamless browser-based content saving.',
    ],
    tags: ['React', 'Node.js', 'MongoDB', 'ChromaDB', 'Chrome Extension', 'JWT', 'REST APIs'],
    featured: false,
  },
  {
    number: '03',
    name: 'GraphSentinel',
    fullName: 'GraphSentinel – Financial Fraud Ring Detection Platform',
    github: 'https://github.com/rahulkate173/Webapp-graphSentinel',
    icon: <FiShield />,
    accent: '#10B981',
    bullets: [
      'Developed frontend features and backend APIs for a financial fraud detection platform during a hackathon.',
      'Implemented JWT authentication, real-time job monitoring using Socket.IO, and interactive fraud analysis dashboards.',
      'Integrated deployed FastAPI-based ML services powered by Graph Neural Networks for fraud detection.',
      'Contributed to application deployment and end-to-end platform integration.',
    ],
    tags: ['React', 'FastAPI', 'Socket.IO', 'JWT', 'Graph Neural Networks', 'Python', 'Node.js'],
    featured: false,
  },
]

function ProjectCard({ project, index }) {
  return (
    <div
      className={`project-card-v2 reveal${project.featured ? ' project-card-featured' : ''}`}
      style={{
        '--accent': project.accent,
        transitionDelay: `${index * 0.12}s`,
      }}
    >
      {/* Glow layer — controlled purely by CSS :hover */}
      <div className="project-card-glow" style={{ background: project.accent }} />

      {/* Animated border line — controlled purely by CSS :hover */}
      <div className="project-border-top" style={{ background: `linear-gradient(90deg, transparent, ${project.accent}, transparent)` }} />

      <div className="project-card-inner">
        {/* Header */}
        <div className="project-v2-header">
          <div className="project-v2-icon-wrap">
            {project.icon}
          </div>
          <div className="project-v2-meta">
            <span className="project-v2-number" style={{ color: project.accent }}>Project {project.number}</span>
            <div className="project-v2-links">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="project-v2-link"
              >
                <FiGithub size={14} />
                GitHub
              </a>
            </div>
          </div>
        </div>

        {/* Title */}
        <h3 className="project-v2-name">{project.fullName}</h3>

        {/* Bullets */}
        <ul className="project-v2-bullets">
          {project.bullets.map((b, j) => (
            <li key={j}>
              <span className="bullet-dot" style={{ background: project.accent }} />
              {b}
            </li>
          ))}
        </ul>

        {/* Tags */}
        <div className="project-v2-tags">
          {project.tags.map(tag => (
            <span
              className="project-v2-tag"
              key={tag}
              style={{ borderColor: `${project.accent}40`, color: project.accent, background: `${project.accent}10` }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.08 }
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

        <div className="projects-bento">
          {projects.map((project, i) => (
            <ProjectCard key={project.number} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}


