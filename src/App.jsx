import { MotionConfig } from 'framer-motion'
import { useTheme } from './hooks'
import { Background, CursorGlow, Nav, ScrollProgress } from './components/Chrome'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import { profile } from './data'

export default function App() {
  const { dark, toggle } = useTheme()
  return (
    <MotionConfig reducedMotion="user">
      <div className="grain relative min-h-screen overflow-x-clip">
        <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-bg">
          Skip to content
        </a>
        <ScrollProgress />
        <Background />
        <CursorGlow />
        <Nav dark={dark} toggle={toggle} />
        <main className="relative z-10">
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Certifications />
          <Contact />
        </main>
        <footer className="relative z-10 mx-auto flex max-w-6xl flex-col gap-2 px-5 pb-10 font-mono text-xs text-muted sm:flex-row sm:justify-between sm:px-8">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>Built with React, Vite &amp; Framer Motion</span>
        </footer>
      </div>
    </MotionConfig>
  )
}
