import { useState } from 'react'
import { Analytics } from '@vercel/analytics/react'
// import LoadingScreen from './components/LoadingScreen'
import Navbar from './components/Navbar'
import GridHero from './components/GridHero'
import Tracks from './components/Tracks'
import Prizes from './components/Prizes'
import Timeline from './components/Timeline'
import Sponsors from './components/Sponsors'
import Testimonials from './components/Testimonials'
import CTA from './components/CTA'
import DeerAssistant from './components/DeerAssistant'
import DeerCursor from './components/DeerCursor'
import DeerGuide from './components/DeerGuide'
import Footer from './components/Footer'

export default function App() {
  const [deerAssistantOpen, setDeerAssistantOpen] = useState(false)
  // const [loaded, setLoaded] = useState(false)

  return (
    <>
      {/* {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}

      <div
        className="relative min-h-screen bg-dark-700 overflow-x-hidden"
        style={{
          opacity: loaded ? 1 : 0,
          transition: 'opacity 0.6s ease',
        }} */}
      {/* > */}
        <div className="relative z-10">
          <Navbar onFaqClick={() => setDeerAssistantOpen(true)} />
          <main>
            <GridHero />
            <Tracks />
            <Prizes />
            <Timeline />
            <Sponsors />
            {/* <Testimonials /> */}
            <CTA />
          </main>
          <Footer />
        </div>
        <DeerAssistant 
          isOpen={deerAssistantOpen} 
          onClose={() => setDeerAssistantOpen(false)}
          onOpen={() => setDeerAssistantOpen(true)}
        />
        <DeerCursor />
        <DeerGuide />
        <Analytics />
      {/* </div> */}
    </>
  )
}