import React from 'react'
import { footerLinks } from '../data'
import FooterBlok from './FooterBlok'



const Footer = () => {
  return (
    <footer className='bg-emerald-100 pt-15 px-5 pb-2'>
        <div className="grid sm:grid-cols-1 md:grid-cols-3  ">
            {footerLinks.map((link)=>{
              return <FooterBlok key={link.id} {...link}/>
            })}
        </div>
    </footer>
  )
}

export default Footer