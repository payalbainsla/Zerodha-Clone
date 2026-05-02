import React from 'react'
import Hero from './Hero';
import Team from './Team';
import Footer from '../../Footer';  
import Navbar from '../../Navbar';
import TeamCards from './TeamCards'
function AboutPage() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Team />
      <TeamCards />
        <Footer />
    </div>
  )
}

export default AboutPage
