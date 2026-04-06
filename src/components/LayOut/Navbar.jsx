import React, { useContext, useEffect, useState } from 'react'
import { FaUserCircle } from "react-icons/fa";
import { TiThMenuOutline } from "react-icons/ti";
import { MdOutlineAdminPanelSettings } from "react-icons/md";
import { LiaSchoolSolid } from "react-icons/lia";
import { CgLogIn,CgLogOut  } from "react-icons/cg";

// import './navbar.css'
import { NavLink } from 'react-router';
import {Context} from '../../Context/Context'


const Navbar = () => {
  const {next,login,pathName,userInfo,Usuper,Uadmin}=useContext(Context)
  const pattern = /^\/course\/\d+\/lesson\/\d+$/;
  
  const handling=()=>{
    let menu=document.getElementsByClassName('menu')[0];
    menu.classList.contains('dblock') ?
     (menu.classList.remove('dblock'),menu.classList.add('dnone'))
     :
     (menu.classList.add('dblock'),menu.classList.remove('dnone'))
  }
  const dash=()=>{
    window.location.href=userInfo.role=='super' ? Usuper:Uadmin; 
  }

  return (
    //  <section className={(next==null) ?  'one':(pattern.test(pathName) ? 'd-none':'one')} id='home'>
    //    <Menu handling={handling} dash={dash}/>
    //    <div className="container">
    //        <div className="d-flex justify-content-between align-content-center align-items-center">
            
    //       <NavLink className='nav-link' to='/'>  <div  className="logo "><strong><span className='text-main'>For</span><span className='text-second'>You</span></strong><span className='learn'>learn</span></div></NavLink>
              
    //          <TiThMenuOutline onClick={(()=>handling())} className='icons fs-1 text-main'/>
    //         <div className="links">
    //         <ul className='list-group list-group-horizontal'>
    //             <li className='list-group-item'>
    //               <NavLink to="/courses" className='nav-link text-second course1'><LiaSchoolSolid  className='fs-3'/></NavLink>
    //             </li>
               
    //         { userInfo!=null ?
    //            userInfo.role!='user' ? <li className='list-group-item '>
    //               <button className=' btn bg-dashboard text-main dashboard' onClick={()=>dash()}><MdOutlineAdminPanelSettings className='fs-3'/></button>
    //             </li>:''
    //             :'' }
    //             <li className='list-group-item'>
                 
    //               <NavLink to={login ? '/logout':'/login'} className={`btn btn-login text-white ${login ? 'logout1':'login1'}`}>{!login ? <CgLogIn className='fs-4'/>:<CgLogOut className='fs-4' />}</NavLink> 
    //               {/* <NavLink to={login ? '/logout':'/login'} className='btn btn-second'>{!login ? 'Login':'Log Out'}</NavLink> */}
    //             </li>      
    //           </ul>
    //         </div>
    //        </div>
    //    </div>
    //  </section>
     <nav className='bg-[var(--second-background)] w-full '>
    <div className="container mx-auto flex justify-between items-center content-center">
     <NavLink to='/'>
       <div className="relative text-2xl opacity-80 hover:opacity-100 cursor-pointer p-2  hover:after:content-['Startseite'] after:absolute after:bottom-[-12px]  hover:after:px-2 hover:after:py-1 after:bg-[var(--main-color)] after:text-sm after:rounded-md after:text-[var(--main-background)]  after:transition-all  ">
        <strong className="text-[var(--main-color)] border-y-2 border-b-[var(--main-background)] rounded-full ">for<span className='text-[var(--main-background)]'>you</span></strong>
        <span className='text-[var(--main-background)] text-base '>learn</span>
      </div>
      </NavLink>
      <ul className=' flex content-center items-center text-[var(--main-background)] space-x-10 mr-3 text-base'>
        <li className='text-[var(--main-background)]' >
            <NavLink to="/courses" className="relative opacity-80 hover:opacity-100 cursor-pointer 
                                          hover:after:content-['kurs'] 
                                          after:absolute after:bottom-[-30px] after:left-5 after:px-2 after:py-1 after:bg-[var(--main-color)]
                                           after:text-sm after:rounded-md after:text-[var(--main-background)] after:opacity-0 
                                           hover:after:opacity-100 after:transition-all  " 
                    >
              <LiaSchoolSolid className='text-2xl'/>
             </NavLink>
        </li>
       {userInfo!=null ? 
        userInfo.role!='user' ?
        <li >
          <button className="relative text-[var(--main-color)]
               after:left-5 opacity-80 hover:opacity-100 cursor-pointer 
               hover:after:content-['Dashboard'] after:absolute after:bottom-[-30px] 
               after:px-2 after:py-1 after:bg-[var(--main-color)] after:text-sm
               after:rounded-md after:text-[var(--main-background)]
               after:opacity-0 h hover:after:opacity-100 after:transition-all  " 
               onClick={()=>dash()}>
              <MdOutlineAdminPanelSettings className='text-2xl'/></button>
              </li>
        :'' :''}
     <li>
  <NavLink
    to={login ? "/logout" : "/login"}
    className={`
      relative 
      opacity-80 hover:opacity-100 
      cursor-pointer
      after:absolute 
      after:left-5 
      after:bottom-[-30px] 
      after:px-2 
      after:py-1
      after:bg-[var(--main-color)] 
      after:text-sm 
      after:rounded-md 
      after:text-[var(--main-background)]
      after:opacity-0 
      after:transition-all 
      hover:after:opacity-100
      ${login 
        ? "hover:after:content-['logout']" 
        : "hover:after:content-['login']"
      }
    `}
  >
   {!login ? <CgLogIn className='text-2xl'/>:<CgLogOut className='text-2xl' />}
  </NavLink>
</li>


      </ul>  
    </div>
   </nav>
  )
}

export default Navbar