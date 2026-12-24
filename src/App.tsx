import './App.css'
import Hero from './components/Hero'
import Experience from './components/Experience'
import Projects from './components/Projects'
import TechList from './components/TechList'
import Education from './components/Education'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import CTA from './components/CTA'
import { useHashTarget } from './hooks/useHashTarget'

function App() {
  useHashTarget();

  return (
    <>
      <Navbar />
      <main className="page">
        <Hero />
        <TechList />
        <Experience />
        <Projects />
        <Education />
        <div className="border-t border-line py-16 md:py-24">
          <CTA text="Contact Me!" href="mailto:namansethi1328@gmail.com" className="text-2xl md:text-3xl font-medium tracking-tight" />
        </div>
      </main>
      <Footer />
    </>
  )
}

export default App
