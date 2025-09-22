import React from 'react'
import Navbar from '../Global Components/Navbar'
import Hero from '../Local Components/Hero'
import Services from '../Local Components/Services'
import Neck from '../Local Components/Neck'
import Insta from '../Local Components/Insta'
import About from '../Local Components/About'
import Footer from '../Global Components/Footer'
function Landingpage() {
  return (
    <div>
        <Navbar/>
        <Hero/>
        <Services/>
        <Neck/>
        <Insta/>
        <About/>
        <Footer/>
    </div>
  )
}

export default Landingpage