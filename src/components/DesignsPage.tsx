import { useEffect, useState } from 'react'
import { ArrowLeft, Download, Palette } from 'lucide-react'
import { designCategories, designs, designThemes, profile, type Design, type DesignCategory, type DesignTheme } from '../data'

function Card({ d, t }: { d: Design; t: DesignTheme }) {
  const [bg, mid, strong] = t.colors
  const style = { background: `linear-gradient(150deg, ${bg}, ${mid})`, color: t.ink, ['--accent' as string]: strong }
  return (
    <div className={`dcard v-${d.category.replace(/[^A-Za-z]/g, '').toLowerCase()}`} style={style}>
      <i className="deco a" style={{ background: strong }} />
      <i className="deco b" style={{ background: mid }} />
      <div className="dtxt">
        <small>{d.lines[1]}</small>
        <strong>{d.lines[0]}</strong>
      </div>
    </div>
  )
}

export default function DesignsPage() {
  const [cat, setCat] = useState<DesignCategory | 'All'>('All')
  const [theme, setTheme] = useState<string>('all')
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])
  const list = designs.filter((d) => (cat === 'All' || d.category === cat) && (theme === 'all' || d.theme === theme))

  return (
    <div className="dpage">
      <header className="header">
        <a href="#/" className="logo">LM<span>.</span></a>
        <a href="#/" className="btn btn-dark btn-sm"><ArrowLeft size={15} /> BACK TO PORTFOLIO</a>
      </header>

      <section className="section dhead">
        <p className="kicker"><Palette size={13} /> CREATIVE DESIGN</p>
        <h2>Designs I <em>build.</em></h2>
        <p className="sub">Card designs, categories and the themes behind them — from invitations and posters to event styling and print.</p>
        <p className="note">Sample layouts. Real finished pieces can be dropped in by editing <code>designs</code> in <code>src/data.ts</code>.</p>
      </section>

      <section className="section dsec">
        <h3 className="dh">Themes</h3>
        <div className="themes">
          {designThemes.map((t) => (
            <button key={t.id} className={`theme ${theme === t.id ? 'on' : ''}`} onClick={() => setTheme(theme === t.id ? 'all' : t.id)}>
              <span className="sw">{t.colors.map((c) => <i key={c} style={{ background: c }} />)}</span>
              <b>{t.name}</b>
              <small>{t.mood}</small>
            </button>
          ))}
        </div>

        <h3 className="dh">Categories</h3>
        <div className="filters">
          {(['All', ...designCategories] as const).map((c) => (
            <button key={c} className={cat === c ? 'on' : ''} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>

        <div className="dgrid">
          {list.map((d) => {
            const t = designThemes.find((x) => x.id === d.theme)!
            return (
              <article key={d.id} className="dwrap">
                <Card d={d} t={t} />
                <div className="dmeta">
                  <h4>{d.title}</h4>
                  <p>{d.blurb}</p>
                  <div className="tags"><span>{d.category}</span><span>{t.name}</span></div>
                </div>
              </article>
            )
          })}
          {list.length === 0 && <p className="sub">No designs match this filter yet.</p>}
        </div>
      </section>

      <section className="contact">
        <div className="contact-in">
          <h2>Need a design for your office or event?</h2>
          <div className="c-links"><a href={`mailto:${profile.email}`}>{profile.email}</a><a href={`tel:${profile.phone}`}>{profile.phone}</a></div>
          <a href={profile.cv} download className="btn btn-light"><Download size={16} /> DOWNLOAD CV (PDF)</a>
        </div>
        <footer>© {new Date().getFullYear()} {profile.name}</footer>
      </section>
    </div>
  )
}
