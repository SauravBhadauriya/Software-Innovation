import React from 'react'
import Contact from './components/Contact'
import Hero from './components/HeroBanner'
import Expertise from './components/Expraties'
import Services from './components/services'
// import Contact from './components/contect'

const about = () => {
  return (
    <>
    <Hero/>
    <Contact/>
    <Expertise/>
    <Services/>
    </>
  )
}

export default about