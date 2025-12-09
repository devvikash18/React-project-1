
import React from 'react'
import Nav from './Components/Nav/Nav';
import Hero from './Components/Pages/hero-section/Hero.jsx';
import About from './Components/Pages/about-section/About.jsx';
import Services from './Components/Pages/services-sec/Services.jsx';
import Features from './Components/Pages/features/Features.jsx';
import Pricing from './Components/Pages/pricing-sec/Pricing.jsx';
import Contact from './Components/Pages/contact/Contact.jsx';

const App = () => {
  return (
    <>
      <Nav/>
      <Hero />
      <About />
      <Services />
      <Features />
      <Pricing />
      <Contact />
    </>
  )
}

export default App