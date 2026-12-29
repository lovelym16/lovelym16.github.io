import { useState } from 'react'
import { experience, roles, type RoleId } from '../data'
import Reveal from './Reveal'

export default function Experience() {
  const [f, setF] = useState<RoleId | 'all'>('all')
  const list = experience.filter((e) => f === 'all' || e.roles.includes(f))
  return (
    <section id="experience" className="section tint">
      <Reveal>
        <p className="kicker">WORK EXPERIENCE</p>
        <h2>Where I've <em>worked.</em></h2>
        <div className="filters">
          <button className={f === 'all' ? 'on' : ''} onClick={() => setF('all')}>All</button>
          {roles.map((r) => (
            <button key={r.id} className={f === r.id ? 'on' : ''} onClick={() => setF(r.id)}>{r.title}</button>
          ))}
        </div>
      </Reveal>
      <div className="timeline">
        {list.map((e) => (
          <article key={e.id} className="t-item">
            <span className="dot" />
            <time>{e.period}</time>
            <h3>{e.title}</h3>
            <p className="org">{e.org}</p>
            <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  )
}
