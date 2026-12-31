import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import GymPage from './components/GymPage.jsx'
import StorySection from './components/StorySection.jsx'
import TrainingSection from './components/TrainingSection.jsx'
import MembershipSection from './components/MembershipSection.jsx'
import Footer from './components/Footer.jsx'
import './App.css'

export default function App() {
  const [dark, setDark] = useState(true)
  if (window.location.pathname.replace(/\/$/, '') === '/gym') return <GymPage />
  return <div className={`app-shell ${dark ? 'theme-dark' : 'theme-light'}`}><Navbar dark={dark} onToggle={() => setDark(!dark)} /><main><Hero /><StorySection /><TrainingSection /><MembershipSection /></main><Footer /></div>
}
