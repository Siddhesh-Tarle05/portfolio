import { useEffect, useRef } from 'react'
import { FiAward, FiStar, FiCode } from 'react-icons/fi'

const achievements = [
  {
    icon: <FiAward size={28} />,
    title: '3rd Place — Nexus 2.0 Hackathon',
    sub: 'IIT Pune',
  },
  {
    icon: <FiStar size={28} />,
    title: 'Won 2 Hackathons',
    sub: 'Participated in 5+ Hackathons total',
  },
  {
    icon: <FiCode size={28} />,
    title: '100+ DSA Problems Solved',
    sub: 'Strong algorithmic problem-solving skills',
  },
]

export default function Achievements() {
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
    <section className="section achievements-bg" id="achievements" ref={ref}>
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">Milestones</span>
          <h2 className="section-title">My <span>Achievements</span></h2>
          <p className="section-subtitle">
            Recognition and milestones earned through dedication and hard work.
          </p>
        </div>

        <div className="achievements-grid">
          {achievements.map((a, i) => (
            <div
              className="achievement-card reveal"
              key={a.title}
              style={{ transitionDelay: `${i * 0.12}s` }}
            >
              <div className="achievement-icon-wrap">{a.icon}</div>
              <div className="achievement-title">{a.title}</div>
              <div className="achievement-sub">{a.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
