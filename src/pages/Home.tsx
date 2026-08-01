import Grain from '../components/Grain'
import Nav from '../components/Nav'
import Hero from '../components/Hero'
import WorkSection from '../components/WorkSection'
import PlaySection from '../components/PlaySection'
import LabSection from '../components/LabSection'
import AboutSection from '../components/AboutSection'
import Contact from '../components/Contact'

export default function Home() {
  return (
    <>
      <Grain />
      <Nav />
      <Hero />
      <WorkSection />
      <PlaySection />
      <LabSection />
      <AboutSection />
      <Contact />
    </>
  )
}
