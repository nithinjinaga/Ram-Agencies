import { useState } from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Partners from '../components/Partners'
import Services from '../components/Services'
import Stats from '../components/Stats'
import Facilities from '../components/Facilities'
import WhoWeServe from '../components/WhoWeServe'
import Footer from '../components/Footer'
import ContactModal from '../components/ContactModal'

export default function Home() {
  const [contactOpen, setContactOpen] = useState(false)

  return (
    <>
      <Navbar onContactOpen={() => setContactOpen(true)} />
      <main>
        <Hero />
        <Partners />
        <Services />
        <Stats />
        <Facilities />
        <WhoWeServe />
      </main>
      <Footer onContactOpen={() => setContactOpen(true)} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  )
}
