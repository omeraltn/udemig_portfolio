import { useState } from 'react'
import './App.css'
import Navbar from './components/navbar'
import Hero from './components/Hero'
import Skills from './components/Skills'
import About from './components/About'
import Projects from './components/Projects'
import Footer from './components/Footer'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar/>
    <Hero/>
    <Skills/>
    <About />
    <Projects/>
    <Footer />
    </>
  )
}

export default App
