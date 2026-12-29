import { Award, GraduationCap, Languages, MapPin } from 'lucide-react'
import { achievements, education, process, profile } from '../data'
import Reveal from './Reveal'

export default function About() {
  return (
    <section id="about" className="section">
      <Reveal>
        <p className="kicker">ABOUT ME</p>
        <h2>Prepared, trained &amp; <em>ready.</em></h2>
      </Reveal>
      <div className="about-grid">
        <Reveal className="card">
          <h3>Career objective</h3>
          {profile.about.map((p) => <p key={p}>{p}</p>)}
          <h3 className="mt"><MapPin size={18} /> Where I'm from</h3>
          <div className="where">
            <div><small>ORIGIN</small><b>{profile.origin}</b><span>{profile.originDetail}</span></div>
            <div><small>PRESENT ADDRESS</small><b>{profile.presentAddress}</b><span>Currently based here</span></div>
          </div>
          <h3 className="mt"><Languages size={18} /> Languages</h3>
          <div className="chips">{profile.languages.map((l) => <span key={l}>{l}</span>)}</div>
          <h3 className="mt">Expertise</h3>
          <ul className="dots">{profile.expertise.map((x) => <li key={x}>{x}</li>)}</ul>
        </Reveal>

        <Reveal className="card">
          <h3><GraduationCap size={18} /> Education</h3>
          {education.map((e) => (
            <div className="edu" key={e.school}>
              <b>{e.school}</b>
              <span>{e.detail}</span>
              <small>{e.years}</small>
            </div>
          ))}
          <h3 className="mt">Skills summary</h3>
          {profile.skillBars.map((s) => (
            <div className="bar" key={s.label}>
              <div><span>{s.label}</span><b>{s.value}%</b></div>
              <i><u style={{ width: `${s.value}%` }} /></i>
            </div>
          ))}
        </Reveal>

        <Reveal className="card wide">
          <h3><Award size={18} /> Achievements &amp; certifications</h3>
          <ul className="ach">{achievements.map((a) => <li key={a}>{a}</li>)}</ul>
        </Reveal>
      </div>

      <Reveal>
        <h3 className="proc-h">How I work</h3>
        <div className="process">
          {process.map((p) => (
            <div key={p.n} className="step"><span>{p.n}</span><b>{p.title}</b><p>{p.text}</p></div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
