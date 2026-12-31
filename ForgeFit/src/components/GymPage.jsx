import { useState } from 'react'
import Brand from './Brand.jsx'
import ThemeToggle from './ThemeToggle.jsx'
import Footer from './Footer.jsx'

const gymPhotos = [
  { src: 'photo-1534438327276-14e5300c3a48', title: 'Room to get stronger', label: 'THE FLOOR', className: 'gallery-wide' },
  { src: 'photo-1583454110551-21f2fa2afe61', title: 'Put in the work', label: 'STRENGTH' },
  { src: 'photo-1579758629938-03607ccdbaba', title: 'Find your rhythm', label: 'CONDITIONING' },
  { src: 'photo-1517836357463-d25dfeac3438', title: 'Built together', label: 'COMMUNITY' },
  { src: 'photo-1534258936925-c58bed479fcb', title: 'Your next level', label: 'TRAINING' },
]

export default function GymPage() {
  const [dark, setDark] = useState(true)
  return (
    <div className={`app-shell gym-page ${dark ? 'theme-dark' : 'theme-light'}`}>
      <header className="site-header gym-header">
        <nav className="navbar" aria-label="Main navigation">
          <Brand />
          <a className="gym-back" href="/">← Back to home</a>
          <div className="nav-actions"><ThemeToggle dark={dark} onToggle={() => setDark(!dark)} /><a className="nav-cta" href="/#membership">Join the club <span aria-hidden="true">↗</span></a></div>
        </nav>
      </header>
      <main>
        <section className="gym-intro">
          <span className="gym-kicker"><i /> TAKE A LOOK AROUND</span>
          <h1>Your space.<br /><em>Your pace.</em></h1>
          <p>Good equipment, good people, and room to put in the work. Find your kind of strong at ForgeFit.</p>
          <a className="gym-scroll" href="#gym-gallery">Explore the space <span>↓</span></a>
          <span className="gym-index">FORGEFIT / EST. FOR YOU</span>
        </section>
        <section className="gym-gallery" id="gym-gallery" aria-label="Inside ForgeFit">
          {gymPhotos.map((photo, index) => (
            <article className={`gallery-card ${photo.className || ''}`} key={photo.src}>
              <img src={`https://images.unsplash.com/${photo.src}?auto=format&fit=crop&w=1400&q=85`} alt={photo.title} loading={index === 0 ? 'eager' : 'lazy'} />
              <div className="gallery-overlay"><span>{photo.label}</span><h2>{photo.title}</h2></div>
              <span className="gallery-number">0{index + 1}</span>
            </article>
          ))}
        </section>
        <section className="gym-endcap"><span>READY WHEN YOU ARE</span><h2>Come find your <em>edge.</em></h2><a href="/#membership" className="button-primary">Let’s get started <span>↗</span></a></section>
      </main>
      <Footer />
    </div>
  )
}
