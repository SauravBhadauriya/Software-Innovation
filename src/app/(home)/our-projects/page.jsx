import React from 'react'
import Hero from './components/HeroBanner'
import Expertise from './components/expraties'
import Services from './components/services'
import Contact from './components/contact'

const page = () => {
  return (
    <div>
        <Hero/>
        <Expertise/>
        <Services/>
        <Contact/>
    </div>
  )
}

export default page