import Nav from './components/Nav'
import Hero from './components/Hero'
import Stats from './components/Stats'
import Projects from './components/Projects'
import WhyUs from './components/WhyUs'
import Services from './components/Services'
import Process from './components/Process'
import Testimonials from './components/Testimonials'
import Team from './components/Team'
import CTA from './components/CTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Stats />
        <Projects />
        <WhyUs />
        <Services />
        <Process />
        <Testimonials />
        <Team />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
