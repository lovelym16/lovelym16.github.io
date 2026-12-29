import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  ['Home', '#home'],
  ['Positions', '#positions'],
  ['Design', '#graphic'],
  ['Experience', '#experience'],
  ['About', '#about'],
  ['Contact', '#contact'],
]

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="header">
      <a href="#home" className="logo">LM<span>.</span></a>
      <nav className={`nav ${open ? 'open' : ''}`}>
        {links.map(([l, h]) => (
          <a key={h} href={h} onClick={() => setOpen(false)}>{l}</a>
        ))}
      </nav>
      <a href="#contact" className="btn btn-dark btn-sm talk">LET'S TALK</a>
      <button className="burger" aria-label="Menu" onClick={() => setOpen(!open)}>
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>
    </header>
  )
}
