import React from 'react'
import Navbar from './component/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'

const App = () => {
  return (
    <div className="bg-primary text-text min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Skills />
    </div>
  )
}

export default App
