import React from 'react'
import { links } from '../data';

const FooterBlok = ({title, baslik1, baslik2, baslik3}) => {


  return (
    <div className='flex flex-col '>
        <h4 className='font-bold  mb-3'>{title}</h4>
        <a href="" className='mb-2 hover:underline hover:text-gray-950 transition duration-300  hover:font-extrabold'>{baslik1}</a> 
        <a href="" className='mb-2 hover:underline hover:text-gray-950 transition duration-300 hover:font-extrabold '>{baslik2}</a> 
        <a href="" className='mb-2 hover:underline hover:text-gray-950 transition duration-300  hover:font-extrabold '>{baslik3}</a> 
    </div>
  )
}

export default FooterBlok