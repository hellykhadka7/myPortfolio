import './App.css'
import 'lenis/dist/lenis.css'
import Navbar from './Navbar'
import ProjectsSection from './projects-section'
import SkillsSection from './SkillSection'
import Footer from './footer'
import ClickSpark from './Clickspark'
import Top from './Top'
import TopMid from './TopMid'
import Lenis from 'lenis'
import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    })

    window.__lenis = lenis
    lenis.on('scroll', ScrollTrigger.update)

    const onTick = (time) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(onTick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(onTick)
      if (window.__lenis === lenis) {
        delete window.__lenis
      }
      lenis.destroy()
    }
  }, [])

  return (
    <ClickSpark
      sparkColor="#EB1D42"
      sparkSize={10}
      sparkRadius={15}
      sparkCount={8}
      duration={400}
    >
      <div className="nb-page">
        <Navbar />
        <main className="nb-stack">
          <div id="Top" className="nb-anchor" aria-hidden="true" />
          <Top />

          <div id="about" className="nb-anchor" aria-hidden="true" />
          <TopMid />

          <div id="skills" className="nb-anchor" aria-hidden="true" />
          <SkillsSection />

          <div id="projects" className="nb-anchor" aria-hidden="true" />
          <ProjectsSection />

          <div id="contact" className="nb-anchor" aria-hidden="true" />
          <Footer />
        </main>
      </div>
    </ClickSpark>
  )
}

export default App
