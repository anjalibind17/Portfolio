import { Services } from '../components/Services'
import React from 'react'
import { Hero } from '../components/Hero'
import { About } from '../components/About'
import { Skills } from '../components/Skills'
import { Projects } from '../components/Projects'
import { CodingPlatforms } from '../components/CodingPlatforms'
import { Experience } from '../components/Experience'
import { Contact } from '../components/Contact'
import { Footer } from '../components/Footer'

export const Home = () => {
  return (
    <main>
      <Hero />
      <About />
      <Projects />
      <Services />
      <Skills />
      <CodingPlatforms />
      <Experience />
      <Contact />
      <Footer />
    </main>
  )
}
