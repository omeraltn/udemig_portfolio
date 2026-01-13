import React from 'react'
import { FaGithubSquare,FaLinkedin, FaTwitterSquare } from 'react-icons/fa'
import heroImg from '../assets/hero.svg'

const Hero = () => {
  return (
    <section className='bg-emerald-100 py-5 px-5 flex-1 border-t-8 grid place-items-center '>
        <div className='mx-auto max-w-7xl px-8 grid md:grid-cols-2 items-center gap-8 my-auto border-b-4 '>
            <article>
                <h1 className='text-7xl font-bold tracking-wide wrap-break-word '>I'am William ALFİE</h1>
                <p className="mt-4 text-3xl text-slate-700 capitalize tracking-wide ">
                    I am a Full-Stack Developer.
                </p>
                <p className="mt-2 text-lg text-slate-700 uppercase tracking-wider">
                   Turn your ideas into reality.
                </p>
                <div className="flex gap-x-4 mt-4 ">
                    <a href="#">
                        <FaGithubSquare className='h-8 w-8 text-slate-500 hover:text-black transition duration-300' /> 
                    </a>
                   <a href="#">
                        <FaLinkedin className='h-8 w-8 text-slate-500 hover:text-black transition duration-300' /> 
                    </a>
                    <a href="#">
                        <FaTwitterSquare className='h-8 w-8 text-slate-500 hover:text-black transition duration-300' /> 
                    </a>
                </div>
            </article>
            <article className='md-block'>
              <img src={heroImg} alt="image" className='h-80 lg:h-96'/>
            </article>
        </div>
    </section>
  )
}

export default Hero