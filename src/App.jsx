import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'

export default function App() {
  return (
    <div className="bg-zinc-950 text-zinc-50 min-h-screen font-sans antialiased">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <footer className="border-t border-zinc-800/60 py-8 text-center text-zinc-600 text-sm font-mono">
        <p>© 2026 Gustavo Perdomo — Construido con React + Vite + Tailwind</p>
      </footer>
    </div>
  )
}
