import { useRef, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import CosmicBackground from './components/CosmicBackground.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import ProjectModal from './components/ProjectModal.jsx'
import ImageLightbox from './components/ImageLightbox.jsx'
import Education from './components/Education.jsx'
import Experience from './components/Experience.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import { useScrollEffects } from './hooks/useScrollEffects.js'

export default function App() {
  const [activeProject, setActiveProject] = useState(null)
  const [lightboxProject, setLightboxProject] = useState(null)
  const sceneRef = useRef({ scrollTop: 0, heroHeight: 0, portal: null })
  const pageRef = useScrollEffects(sceneRef)

  return (
    <div ref={pageRef} className="cosmic-page min-h-screen">
      <CosmicBackground pageRef={pageRef} sceneRef={sceneRef} />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects onSelect={setActiveProject} onExpand={setLightboxProject} />
        <Education />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} onExpand={setLightboxProject} />
      <ImageLightbox project={lightboxProject} onClose={() => setLightboxProject(null)} />
    </div>
  )
}
