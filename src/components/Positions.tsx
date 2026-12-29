import { useState } from 'react'
import { ArrowRight, CheckCircle2, FolderOpen, Zap } from 'lucide-react'
import { experience, roles, type RoleId } from '../data'
import Reveal from './Reveal'

export default function Positions() {
  const [active, setActive] = useState<RoleId>('hr')
  const role = roles.find((r) => r.id === active)!
  const proof = experience.filter((e) => e.roles.includes(active))

  return (
    <section id="positions" className="section">
      <Reveal>
        <p className="kicker">POSITIONS I CAN FILL</p>
        <h2>One person, <em>many offices.</em></h2>
        <p className="sub">Pick a position folder to see what I will do, what I bring, and the past work that backs it up.</p>
      </Reveal>

      <Reveal className="role-cards">
        {roles.map((r) => (
          <button key={r.id} className={`role-card ${r.id === active ? 'on' : ''}`} onClick={() => setActive(r.id)}>
            <span className="ico"><r.icon size={22} /></span>
            <h3>{r.title}</h3>
            <small>{r.short}</small>
            <span className="go"><ArrowRight size={16} /></span>
          </button>
        ))}
      </Reveal>

      <div className="folder" key={role.id}>
        <div className="folder-tab"><FolderOpen size={16} /> /{role.title.toLowerCase().replace(/[^a-z]+/g, '-')}</div>
        <div className="folder-body">
          <div>
            <h3 className="folder-title"><role.icon size={22} /> {role.title}</h3>
            <p className="folder-sum">{role.summary}</p>
            <h4>What I will do</h4>
            <ul className="checks">
              {role.duties.map((d) => <li key={d}><CheckCircle2 size={17} />{d}</li>)}
            </ul>
          </div>
          <div>
            <h4>Strengths I bring</h4>
            <div className="chips">
              {role.strengths.map((s) => <span key={s}>{s}</span>)}
            </div>
            <div className="fast"><Zap size={18} /> <span><b>Fast learner.</b> New systems and procedures are picked up quickly, built on previous administrative work.</span></div>
            {role.id === 'creative' && (
              <a href="#/designs" className="btn btn-purple more">VIEW MORE DESIGNS <ArrowRight size={16} /></a>
            )}
            <h4>Backed by previous work</h4>
            {proof.map((e) => (
              <div className="proof" key={e.id}>
                <b>{e.title}</b>
                <span>{e.org} · {e.period}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
