import { useEffect, useRef } from 'react'
import {
  FaJava, FaReact, FaNodeJs, FaGitAlt, FaDocker,
  FaHtml5, FaCss3Alt,
} from 'react-icons/fa'
import {
  SiJavascript, SiMongodb, SiPostman,
  SiRabbitmq, SiRedis, SiKubernetes, SiSocketdotio, SiExpress,
} from 'react-icons/si'
import { FiCode, FiGrid, FiDatabase, FiCpu } from 'react-icons/fi'

const skillCategories = [
  {
    label: 'Languages',
    icon: <FiCode />,
    color: '#F59E0B',
    skills: [
      { name: 'JavaScript', icon: <SiJavascript />, color: '#F7DF1E' },
      { name: 'Java', icon: <FaJava />, color: '#F89820' },
      { name: 'HTML5', icon: <FaHtml5 />, color: '#E34F26' },
      { name: 'CSS3', icon: <FaCss3Alt />, color: '#1572B6' },
    ],
  },
  {
    label: 'Frameworks & Libraries',
    icon: <FaReact />,
    color: '#61DAFB',
    skills: [
      { name: 'React', icon: <FaReact />, color: '#61DAFB' },
      { name: 'Node.js', icon: <FaNodeJs />, color: '#339933' },
      { name: 'Express.js', icon: <SiExpress />, color: '#aaa' },
      { name: 'REST APIs', icon: <FiCode />, color: '#F59E0B' },
    ],
  },
  {
    label: 'Databases & Messaging',
    icon: <FiDatabase />,
    color: '#47A248',
    skills: [
      { name: 'MongoDB', icon: <SiMongodb />, color: '#47A248' },
      { name: 'Redis', icon: <SiRedis />, color: '#DC382D' },
      { name: 'RabbitMQ', icon: <SiRabbitmq />, color: '#FF6600' },
      { name: 'WebSockets', icon: <SiSocketdotio />, color: '#aaa' },
    ],
  },
  {
    label: 'DevOps & Tools',
    icon: <FiCpu />,
    color: '#326CE5',
    skills: [
      { name: 'Kubernetes', icon: <SiKubernetes />, color: '#326CE5' },
      { name: 'Docker', icon: <FaDocker />, color: '#2496ED' },
      { name: 'Git', icon: <FaGitAlt />, color: '#F05032' },
      { name: 'Postman', icon: <SiPostman />, color: '#FF6C37' },
    ],
  },
]

const allSkills = skillCategories.flatMap(c => c.skills)

export default function Skills() {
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
    <section className="section skills-bg" id="skills" ref={ref}>
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">Expertise</span>
          <h2 className="section-title">Technical <span>Skills</span></h2>
          <p className="section-subtitle">
            Technologies and tools I use to build modern, scalable applications.
          </p>
        </div>

        <div className="skills-categories-grid">
          {skillCategories.map((cat, ci) => (
            <div
              className="skill-category-card reveal"
              key={cat.label}
              style={{ '--cat-color': cat.color, transitionDelay: `${ci * 0.12}s` }}
            >
              <div className="skill-cat-header">
                <div className="skill-cat-icon-wrap" style={{ color: cat.color }}>
                  {cat.icon}
                </div>
                <span className="skill-cat-label">{cat.label}</span>
              </div>

              <div className="skill-pills-grid">
                {cat.skills.map((skill, si) => (
                  <div
                    className="skill-pill-card"
                    key={skill.name}
                    style={{ '--pill-color': skill.color, animationDelay: `${ci * 0.1 + si * 0.08}s` }}
                  >
                    <span className="skill-pill-icon" style={{ color: skill.color }}>
                      {skill.icon}
                    </span>
                    <span className="skill-pill-name">{skill.name}</span>
                  </div>
                ))}
              </div>
              <div className="skill-cat-glow" style={{ background: cat.color }} />
            </div>
          ))}
        </div>

        {/* Scrolling Marquee */}
        <div className="reveal skills-marquee-wrap" style={{ transitionDelay: '0.5s' }}>
          <div className="skills-marquee">
            <div className="skills-marquee-track">
              {[...allSkills, ...allSkills].map((skill, i) => (
                <div className="marquee-skill-chip" key={i}>
                  <span style={{ color: skill.color, fontSize: '1.1rem', display: 'flex' }}>{skill.icon}</span>
                  <span>{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
