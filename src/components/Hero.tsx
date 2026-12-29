import { useEffect, useState } from 'react'
import { ArrowRight, Download, MapPin, Sparkles } from 'lucide-react'
import photo from '../assets/lovely.jpg'
import { profile, stats } from '../data'

export default function Hero() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % profile.rotating.length), 2200)
    return () => clearInterval(t)
  }, [])

  return (
    <section id="home" className="hero">
      <div className="hero-text">
        <p className="eyebrow">HELLO, I'M A HOSPITALITY GRADUATE &amp;</p>
        <h1>
          <span className="h-purple">{profile.first}</span>
          <span className="h-dark">{profile.last}</span>
        </h1>
        <p className="role-line">
          I can work as <b key={i} className="swap">{profile.rotating[i]}</b>
        </p>
        <p className="lead">
          Fast learner with an administrative background — organized, flexible and ready to manage people,
          paper works, guests and events.
        </p>
        <div className="cta">
          <a href="#positions" className="btn btn-purple">VIEW POSITIONS <ArrowRight size={16} /></a>
          {/* <a href={profile.cv} download className="btn btn-link"><Download size={16} /> DOWNLOAD CV</a> */}
        </div>
      </div>

      <div className="hero-photo">
        <div className="orb" />
        <div className="orb orb2" />
        <img src={photo} alt="Lovely Merciales" />
        <Sparkles className="spark s1" size={22} />
        <Sparkles className="spark s2" size={14} />
        <div className="based"><MapPin size={14} /> From <b>Quezon</b> · Now in <b>Zamboanga City</b></div>
      </div>

      <div className="stats">
        {stats.map((s) => (
          <div key={s.label} className="stat">
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
