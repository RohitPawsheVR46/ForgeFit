import { useState } from 'react'
import Brand from './Brand.jsx'
import ThemeToggle from './ThemeToggle.jsx'

const navLinks = [
  { label: 'Training', href: '#training' },
  { label: 'Our story', href: '#story' },
  { label: 'Membership', href: '#membership' },
]

export default function Navbar({ dark, onToggle }) {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Main navigation">
        <Brand />
        <div className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
          {navLinks.map((link) => <a key={link.label} href={link.href} onClick={() => setMenuOpen(false)}>{link.label}</a>)}
        </div>
        <div className="nav-actions">
          <ThemeToggle dark={dark} onToggle={onToggle} />
          <a className="nav-cta" href="#membership">Join the club <span aria-hidden="true">↗</span></a>
        </div>
        <button className="menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span />
        </button>
      </nav>
    </header>
  )
}
