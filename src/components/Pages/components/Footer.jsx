// import React, { useContext, useEffect, useState } from 'react'
// import { FaFacebookMessenger } from "react-icons/fa6";
// import { IoLogoInstagram } from "react-icons/io5";
// import { TfiEmail } from "react-icons/tfi";
// import { Context } from '../../../Context/Context';
// import { FaTiktok, FaRegEnvelope ,FaFacebook,FaTelegram} from 'react-icons/fa';
// import axiosInstance from '../../../API/Api';
// import { NavLink } from 'react-router';

// const Footer = () => {
// const {login,userInfo}=useContext(Context);
//   const [dataMessage,setDatMessage]=useState({"user_id":'',"email":"","message":""});
//   const [messageSend,setMessageSend]=useState('');
//     const [email,setEmail]=useState(false)
//   useEffect(()=>{
    
//       if(login){

//         setEmail(true);
//         setDatMessage({
//           'user_id':userInfo.id,
//           'email':userInfo.email,
//           "message":'',
//         })
//       }
//      },[login]) 
//   const handleData =(e)=>{
//     const {name,value}=e.target;
//     setDatMessage({
//       ...dataMessage,
//       [name]:value
//   })
//   }
//   const addMessage=async (dataMessage)=>{
//    return await axiosInstance.post(`/api/addmessage`,{...dataMessage})
//   }
//   const handlemessage=async (e)=>{
//   e.preventDefault();
//   if(dataMessage.message!==''){
//  addMessage(dataMessage).then(res=>{
                        
//                         setMessageSend(res.data.message);
//                       }).catch(error=>{})
//   }else{
//     setMessageSend('please put message');
//   }
               
    

//   }
// useEffect(()=>{
// if(messageSend!=""){
//   setTimeout(() => {
//     setMessageSend('');
//     setDatMessage(e=>({...e,message:''}))
//     setEmail(false)
   
//   }, 5000);
// }
// },[messageSend]);
// const handleDelete=async()=>{
//   if(window.confirm('Are you sure you want to delete your account ?')){
//     await axiosInstance.delete(`/api/deleteAccount`).then(res=>{
//       if(res.data.message=='success'){
//         window.location.reload();
//       }
//     }).catch(error=>{}) 
//    }
//   }
//   return (
//     <section className='container mt-5 contact '>
//                <h3 className='my-5 text-main'><strong>Wie kann ich euch kontaktieren ?</strong></h3>
//         <div className=' bg-white'>

//      <div className="row p-3">
//         <div className="col-12 col-sm-6">
//           <ul className='row m-0 p-0'>
            
//             <li className='my-3 col-12'><NavLink className='text-center' href="#"><strong><IoLogoInstagram className='mx-3 fs-3 text-main'/>Instagram</strong></NavLink></li>
//             <li className='my-3 col-12'><NavLink href="#"><strong><FaTiktok className='mx-3 fs-3 text-main'/>TikTok</strong></NavLink></li>
//            <li className='my-3 col-12 '><NavLink href="#" className='text-ask'><strong ><FaFacebook className='fs-4 text-main mx-3'/>foryoulearn</strong></NavLink></li>
//            <li className='my-3 col-12 '><NavLink href="#" className='text-ask'><strong ><FaTelegram className='fs-4 text-main mx-3'/>@foryoulearn</strong></NavLink></li>
//             <li className='my-3 col-12 '><NavLink href="#" className='text-ask'><strong ><FaRegEnvelope className='fs-4 text-main mx-3'/>support@foryoulearn.com</strong></NavLink></li>

//           </ul>
//         </div>
//         { login ? (
//         <div className="col-12 col-sm-6 send-message  ">
//             <form onSubmit={handlemessage} >
//              {messageSend=='success' ?  <div className={`text-dard text-center border-5 btn-main `}>{messageSend}</div>:''}
//               <div className='my-3'>
//                 <label className='text-white' htmlFor="email">Email : </label>
//                 <input className='form-control' type="email" defaultValue={dataMessage.email}  placeholder='example@gmail.com' readOnly/>
//               </div>
//               <div className='my-3'>
//                 <label className='text-white' htmlFor="message">Nachricht :  </label>
             
//                 <textarea className='form-control' value={dataMessage.message} onChange={(e)=>handleData(e)} name="message" rows='8' placeholder='Schreib uns deine Nachricht'></textarea>
//                  {(messageSend!='' && messageSend!='success') ?  <div className={`text-white border-5 bg-second `}>{messageSend}</div>:''}
//               </div>
//               <div>
//                 <button type='sumbit'  className='btn  my-3' ><strong>Senden</strong></button>
//               </div>
//             </form>
//         </div>
//         ):<div className="col-12 col-sm-6 send-message d-flex justify-content-center align-content-center align-items-center">
//           <div className='text-center'>
//                   <div className='text-light my-3'>Sie können nach dem Einloggen eine Nachricht senden.</div>
//                   <NavLink to='/login' className='btn btn-light '><strong>Anmelden</strong></NavLink>
//            </div>
          
//           </div>}
//      </div>
//      <div className='row mx-1 pt-3'>
//        <div className='col-12 col-md-6 size-12 text-dark my-3'>
//         <NavLink to='/policy'> PrivacyPolicy </NavLink> |
//         <NavLink to='/cookie'> Cookie Policy </NavLink> |
//         <NavLink to='/terms'> Terms of Service </NavLink> |
//         <NavLink to='/impressum' > Impressum </NavLink> |
//          {login ? <span className='text-primary delete-account' onClick={()=>handleDelete()}>Delete Acount</span> : ''}

//         <div className='size-12 text-dark mt-5'>Developed by <strong>Mohammad Almohammad</strong> </div>
        
//                 </div>
//        <div className='col-12 col-md-6 pb-3'>
//         <div className='size-12 text-dark'>&copy; 2026 foryoulearn, Inc. This work is protected by copyright law.</div>
//       </div>
      
//      </div>
//      </div>
//      </section>
//   )
// }

// export default Footer
import React, { use, useContext, useEffect, useState } from 'react'
import { Context } from '../../../Context/Context'
import { IoLogoInstagram } from "react-icons/io5"
import { FaTiktok, FaRegEnvelope, FaFacebook, FaTelegram, FaSleigh } from 'react-icons/fa'


import { NavLink } from 'react-router'

const Footer = () => {
const {login,userInfo}=useContext(Context);
  const [dataMessage,setDataMessage]=useState({"user_id":'',"email":"","message":""});
  const [messageSend,setMessageSend]=useState('');

  useEffect(() => {
    if (login) {
      setDataMessage({
        user_id: userInfo.id,
        email: userInfo.email,
        message: ''
      })
    }
  }, [login, userInfo])

  const handleData = (e) => {
    const { name, value } = e.target
    setDataMessage(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleMessage = async (e) => {
    e.preventDefault()

    if (!dataMessage.message.trim()) {
      setMessageSend('Bitte Nachricht eingeben')
      return
    }

    try {
      const res = await axiosInstance.post(`/api/addmessage`, dataMessage)
      setMessageSend(res.data.message)
    } catch (error) {
      setMessageSend('Fehler beim Senden')
    }
  }

  useEffect(() => {
    if (messageSend !== '') {
      const timer = setTimeout(() => {
        setMessageSend('')
        setDataMessage(prev => ({ ...prev, message: '' }))
      }, 4000)

      return () => clearTimeout(timer)
    }
  }, [messageSend])

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete your account?')) {
      try {
        const res = await axiosInstance.delete(`/api/deleteAccount`)
        if (res.data.message === 'success') {
          window.location.reload()
        }
      } catch (error) {}
    }
  }

  return (
    <section className="relative mt-50 font-sans">

  
  <div />

  <div className="container mx-auto px-4">
    <div className=" bg-white/70 border border-white/40 shadow-2xl rounded-3xl p-10 transition-all ">

      <div className="grid md:grid-cols-2 gap-16">

       
        <div className="space-y-6">

          {[
            { icon: <IoLogoInstagram />, name: "Instagram" },
            { icon: <FaTiktok />, name: "TikTok" },
            { icon: <FaFacebook />, name: "foryoulearn" },
            { icon: <FaTelegram />, name: "@foryoulearn" },
            { icon: <FaRegEnvelope />, name: "support@foryoulearn.com" },
          ].map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-4 text-lg group cursor-pointer transition"
            >
              <div className="text-2xl text-[var(--main-color)] group-hover:scale-125 group-hover:rotate-6 transition duration-300">
                {item.icon}
              </div>
              <span className="group-hover:text-[var(--main-color)] text-[var(--second-background)] text-base">
                {item.name}
              </span>
            </div>
          ))}

        </div>

        {/* Message Section */}
        {login ? (
          <form onSubmit={handleMessage} className="space-y-8 relative">

            {/* Animated Success Message */}
            {messageSend && (
              <div className={`transition-all duration-500 transform ${
                messageSend === 'success'
                  ? 'opacity-100 translate-y-0 bg-green-100 text-green-700'
                  : 'opacity-100 translate-y-0 bg-red-100 text-red-600'
              } p-4 rounded-xl text-center shadow-md`}>
                {messageSend}
              </div>
            )}

            {/* Floating Email */}
            <div className="relative">
              <input
                type="email"
                value={dataMessage.email}
                readOnly
                className="peer w-full border-b-2 border-gray-300 bg-transparent py-2 focus:outline-none focus:border-[var(--main-color)]"
              />
              <label className="absolute left-0 -top-5 text-sm text-gray-500">
                Email
              </label>
            </div>

            {/* Floating Textarea */}
            <div className="relative">
              <textarea
                name="message"
                value={dataMessage.message}
                onChange={handleData}
                rows="5"
                className="peer w-full border-b-2 border-gray-300 bg-transparent py-2 focus:outline-none focus:border-[var(--main-color)] resize-none"
                placeholder=" "
              />
              <label className="absolute left-0 top-2 text-gray-500 text-sm transition-all peer-focus:-top-5 peer-focus:text-[var(--main-color)] peer-focus:text-sm">
                Nachricht
              </label>
            </div>

            {/* Animated Send Button */}
            <button
              type="submit"
              className="relative overflow-hidden bg-[var(--main-color)] text-white px-8 py-3 rounded-full font-semibold shadow-lg group transition duration-300"
            >
              <span className="relative z-10 group-hover:tracking-wider transition-all duration-300">
                Senden
              </span>

              {/* Button Shine Effect */}
              <span className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500" />
            </button>

          </form>
        ) : (
          <div className="flex flex-col items-center justify-center text-center space-y-6">
            <p className="text-gray-600">
              Sie können nach dem Einloggen eine Nachricht senden.
            </p>
            <NavLink
              to="/login"
              className="bg-[var(--main-color)] text-white px-8 py-3 rounded-full shadow-lg hover:scale-105 transition duration-300"
            >
              Anmelden
            </NavLink>
          </div>
        )}

      </div>

      {/* Bottom Section */}
      <div className="border-t mt-16 pt-6 text-sm text-gray-600 flex flex-col md:flex-row justify-between items-center gap-4">

        <div className="flex flex-wrap gap-3">
          <NavLink to="/policy" className="hover:text-[var(--main-color)] transition">PrivacyPolicy</NavLink>
          <NavLink to="/cookie" className="hover:text-[var(--main-color)] transition">Cookie Policy</NavLink>
          <NavLink to="/terms" className="hover:text-[var(--main-color)] transition">Terms</NavLink>
          <NavLink to="/impressum" className="hover:text-[var(--main-color)] transition">Impressum</NavLink>

          {login && (
            <button
              onClick={handleDelete}
              className="text-red-500 hover:underline transition"
            >
              Delete Account
            </button>
          )}
        </div>

        <div className="text-gray-500">
          © 2026 foryoulearn, Inc.
        </div>

      </div>

    </div>
  </div>
</section>

  )
}

export default Footer
