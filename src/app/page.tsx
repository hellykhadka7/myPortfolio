import type { ReactElement } from 'react'
import ClickSpark from '../components/ClickSpark'
import Footer from '../components/Footer'
import MotionProvider from '../components/MotionProvider'
import Navbar from '../components/Navbar'
import ProjectsSection from '../components/ProjectsSection'
import SkillSection from '../components/SkillSection'
import SmoothScroll from '../components/SmoothScroll'
import Top from '../components/Top'
import TopMid from '../components/TopMid'

export default function HomePage(): ReactElement {
  return (
    <>
      <SmoothScroll />

      <MotionProvider>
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
              <SkillSection />

              <div id="projects" className="nb-anchor" aria-hidden="true" />
              <ProjectsSection />

              <div id="contact" className="nb-anchor" aria-hidden="true" />
              <Footer />
            </main>
          </div>
        </ClickSpark>
      </MotionProvider>
    </>
  )
}
