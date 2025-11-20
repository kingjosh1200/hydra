import React from 'react'
import HeroHeader from './components/HeroHeader'
import Info from './components/Info'
import About from './components/About'
import Services from './components/Services'
import Techco from './components/Techco'
import Build from './components/Build'
import SignUp from './components/SignUp'

export default function page() {
  return (
    <div>
      <HeroHeader />
      <Info />
      <About />
      <Services />
      <Techco />
      <Build />
      <SignUp />
    </div>
  )
}
