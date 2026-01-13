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
    <div className='overflow-y-hidden pb-0'>
    <div className='min-h-screen flex flex-col'>    
    <Navbar/>
    <Hero/>
    </div>
    <Skills/>
    <About />
    <Projects/>
    <Footer />
    </div>
  )
}

export default App
