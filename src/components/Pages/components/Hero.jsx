import { useNavigate } from 'react-router';
import React, { useContext, useState } from 'react'
import { Context} from '../../../Context/Context'
// import image from '../../../assets/image1.svg'
const image = '/storage/images/image1.svg'

const Hero = () => {
     const navigate=useNavigate(null)
    const {Uapi}=useContext(Context);
    const handleClick=()=>{
        navigate('/courses');
    }
  return (
    <section className="mt-20 font-serif">
      <div className="container mx-auto px-4">
        <div className="flex flex-col-reverse md:flex-row items-center gap-12">

       
          <div className="w-full md:w-1/2 flex flex-col 
                     justify-center space-y-6 text-left border-1 
                     border-white/40 
                     transition-all shadow-2xl bg-white/70 p-2 rounded-lg ">


            <h2 className="text-[var(--main-color)] text-2xl md:text-3xl font-bold text-center">
              Learn Deutsch A1
            </h2>

     
            <p className="text-[var(--second-background)]/90 text-base ">
              Lernen Sie Deutsch von Grund auf – in 4 Wochen fit für den Alltag.
            </p>

     
            <h3 className="flex md:items-center  text-[var(--main-color)] text-base md:text-xl font-semibold gap-2">
              <span>🔵</span> jade Unterriche hat
            </h3>

  
            <ul className="ml-5 space-y-1 text-[var(--second-background)]/80 text-base  border-l-2 border-[var(--main-color)] pl-4">
              <li className="flex items-center gap-2 before:content-['→'] before:font-bold before:text-[var(--main-color)]">
                Videos
              </li>
              <li className="flex items-center gap-2 before:content-['→'] before:font-bold before:text-[var(--main-color)]">
                Audio
              </li>
              <li className="flex items-center gap-2 before:content-['→'] before:font-bold before:text-[var(--main-color)]">
                Dialoge
              </li>
              <li className="flex items-center gap-2 before:content-['→'] before:font-bold before:text-[var(--main-color)]">
                Interaktive Übungen
              </li>
              <li className="flex items-center gap-2 before:content-['→'] before:font-bold before:text-[var(--main-color)]">
                Schreibaufgaben & Quizfragen
              </li>
            </ul>

           
            <button className=" relative self-start overflow-hidden bg-[var(--main-color)] text-white px-8 py-3 rounded-full font-semibold shadow-lg group transition duration-300"
              onClick={()=>handleClick()}
            >
              <span className="relative group-hover:tracking-wider transition-all duration-300">
                Jetzt starten
              </span>


              <span className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500" />
            </button>
          </div>

          
          <div className="w-full md:w-1/2 ">
            
             <img
              src={Uapi + image}
              alt="Learn German A1"
              className=" h-auto object-cover rounded-lg animate-wiggle"
            />
   
          </div>

        </div>
      </div>
    </section>
  )
}

export default Hero
