import React from 'react'
import Expertise from './components/experties'
// import Hero from './components/Hero'
import Services from './components/Services'
import HeroBanner from '../about-us/components/HeroBanner'
import Hero from './components/Hero'
// import HeroBanner from '@/compon/ents/HeroBanner/page'
// import HeroBanner from './components/HeroBanner'

const page = () => {
  return (
    <div>
        <Hero/>
        <Expertise/>
        <Services/>
    </div>
  )
}

export default page