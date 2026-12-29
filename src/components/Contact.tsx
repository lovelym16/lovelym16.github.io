import { Download, Mail, MapPin, Phone } from 'lucide-react'
import { profile } from '../data'

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="contact-in">
        <p className="kicker light">LET'S WORK TOGETHER</p>
        <h2>Need someone for your office, front desk or event?</h2>
        <p className="sub">I'm open to HR, administrative, front office, events and creative positions.</p>
        <div className="c-links">
          <a href={`mailto:${profile.email}`}><Mail size={18} /> {profile.email}</a>
          <a href={`tel:${profile.phone}`}><Phone size={18} /> {profile.phone}</a>
          <span><MapPin size={18} /> Present: {profile.presentAddress}</span>
          <span><MapPin size={18} /> From: {profile.originDetail}</span>
        </div>
        {/* <a href={profile.cv} download className="btn btn-light"><Download size={16} /> DOWNLOAD CV (PDF)</a> */}
      </div>
      <footer>© {new Date().getFullYear()} {profile.name}. All rights reserved.</footer>
    </section>
  )
}
