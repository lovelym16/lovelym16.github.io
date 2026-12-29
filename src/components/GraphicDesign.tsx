import { ArrowRight, BookOpen, Brush, Rocket } from 'lucide-react'
import { clientIdeas, designPrinciples, designThemes, learnCycle, learningGoals } from '../data'
import Reveal from './Reveal'

export default function GraphicDesign() {
  return (
    <section id="graphic" className="section">
      <Reveal>
        <p className="kicker"><Brush size={13} /> GRAPHIC DESIGN</p>
        <h2>Simple, modern &amp; <em>pleasing</em> designs.</h2>
        <p className="sub">Designs that look good, read easily and make a client say “yes, that's exactly it.”</p>
      </Reveal>

      <Reveal className="principles">
        {designPrinciples.map((p, i) => (
          <div key={p.title} className="principle">
            <span>0{i + 1}</span>
            <b>{p.title}</b>
            <p>{p.text}</p>
          </div>
        ))}
      </Reveal>

      <Reveal className="learn">
        <div className="learn-main">
          <p className="kicker light"><Rocket size={13} /> EAGER TO LEARN</p>
          <h3>Always learning. Quick to adopt new skills.</h3>
          <p>
            Every new tool or style is a chance to improve. I learn it, practice it, ask for feedback
            and start using it on real work — so my designs get better with every project.
          </p>
          <div className="cycle">
            {learnCycle.map((c, i) => (
              <div key={c.step} className="cyc">
                <i>{i + 1}</i>
                <b>{c.step}</b>
                <small>{c.text}</small>
              </div>
            ))}
          </div>
        </div>
        <div className="learn-side">
          <h4><BookOpen size={14} /> On my learning list</h4>
          <div className="goal-chips">
            {learningGoals.map((g) => <span key={g}>{g}</span>)}
          </div>
        </div>
      </Reveal>

      <Reveal>
        <h3 className="proc-h">Ideas I can create for your business</h3>
        <div className="ideas">
          {clientIdeas.map((c) => {
            const t = designThemes.find((x) => x.id === c.theme)!
            return (
              <div key={c.title} className="idea">
                <div className={`mock m-${c.kind}`} style={{ background: `linear-gradient(150deg, ${t.colors[0]}, ${t.colors[1]})`, color: t.ink }}>
                  <i style={{ background: t.colors[2] }} />
                  <b />
                  <u />
                </div>
                <h4>{c.title}</h4>
                <p>{c.text}</p>
              </div>
            )
          })}
        </div>
        <a href="#/designs" className="btn btn-purple gd-more">SEE DESIGN SAMPLES <ArrowRight size={16} /></a>
      </Reveal>
    </section>
  )
}
