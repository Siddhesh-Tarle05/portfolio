import { useEffect, useRef } from 'react'
import {
  FaJava, FaReact, FaNodeJs, FaGitAlt, FaDocker, FaAws,
  FaHtml5, FaCss3Alt,
} from 'react-icons/fa'
import {
  SiJavascript, SiMongodb, SiPostman,
  SiRabbitmq, SiRedis, SiKubernetes, SiSocketdotio, SiFastapi,
} from 'react-icons/si'
import { FiCode, FiGrid } from 'react-icons/fi'

const techSkills = [
  { name: 'Java', icon: <FaJava /> },
  { name: 'JavaScript', icon: <SiJavascript /> },
  { name: 'React', icon: <FaReact /> },
  { name: 'Node.js', icon: <FaNodeJs /> },
  { name: 'HTML5', icon: <FaHtml5 /> },
  { name: 'CSS3', icon: <FaCss3Alt /> },
  { name: 'MongoDB', icon: <SiMongodb /> },
  { name: 'REST APIs', icon: <FiCode /> },
  { name: 'Git', icon: <FaGitAlt /> },
  { name: 'Docker', icon: <FaDocker /> },
  { name: 'Postman', icon: <SiPostman /> },
  { name: 'WebSockets', icon: <SiSocketdotio /> },
  { name: 'RabbitMQ', icon: <SiRabbitmq /> },
  { name: 'Redis', icon: <SiRedis /> },
  { name: 'Kubernetes', icon: <SiKubernetes /> },
  { name: 'Data Structures', icon: <FiGrid /> },
]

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

        <div className="reveal">
          <div className="tech-tags-full">
            {techSkills.map(skill => (
              <div className="tech-tag" key={skill.name}>
                <span className="tech-tag-icon">{skill.icon}</span>
                {skill.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
