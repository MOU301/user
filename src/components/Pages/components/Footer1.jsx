import React from 'react'
import { NavLink } from 'react-router'

const Footer1 = () => {
  return (
   <section className=' one'>
    <div className="container">
    <div className='row'>
       <div className='col-12 col-md-9  '>
        <div  className="logo "><strong><span className='text-white'>For</span><span className='text-danger'>You</span></strong></div>
        <div className='slize-12'>&copy; 2025 foryou, Inc. This work is protected by copyright law.</div></div>
       <div className='col-12 col-md-3 py-3'><NavLink to='/policy'> PrivacyPolicy</NavLink></div>
     </div>
     </div>
   </section>
  )
}

export default Footer1
