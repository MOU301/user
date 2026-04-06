import React, { useContext, useEffect, useState } from 'react'
import axiosInstance from '../../API/Api';
import { Context } from '../../Context/Context';
import { useNavigate } from 'react-router';


const CheckEmail = () => {
const {registerInfo}=useContext(Context)
 const [code,setCode]=useState('');
 const [reSend,setReSend]=useState(false)
 const navigate=useNavigate();
 useEffect(()=>{
  if(registerInfo==null){

    navigate('/createAcount')
    
  }
 },[])
const handlCheck=async(e)=>{
    e.preventDefault();
 
    
    const data={
        otp:code,
       email:registerInfo.email,
     
    }
    try{
      let res;
     if(registerInfo.email && registerInfo.password && registerInfo.repeat){
        res=await axiosInstance.post(`/api/verifyChange`,data)
    }else{
      res= await axiosInstance.post(`/api/verify-otp`,data);
    }


    if(res.data.message=='success'){
       navigate('/login')
    }
    }catch{
      setReSend(true);
    }
 
}
const handlChange=(e)=>{
    const value=e.target.value;
    setCode(value);
}
const handlReSend=async()=>{
await axiosInstance.post(`/api/request-otp`,registerInfo);

setReSend(false);
}
  return (
    <section> 
        <div className='container mx-auto'>
            <div className="flex justify-center h-[100vh] items-center">
                <div className='w-[350px] p-5 border border-[var(--main-color)] rounded-lg shadow-lg my-5 '>
             
                    <form onSubmit={handlCheck} >
                        <p className=' text-[var(--main-color)] text-sm'>we send code to your email </p>
                        <div className='my-2'>
                        <label className='block text-dark ' htmlFor="code">The code : </label>
                  
                        <input className='border border-[var(--main-color)] bg-white p-1 rounded my-2 focus:outline-0 focus:border-2'  name='code' type='code' id='code' onChange={(e)=>handlChange(e)} value={code} placeholder='*****' required maxLength='5'/>
                        </div>
                        
                        <div className='flex justify-between items-center content-center my-3'>
                            <button type='submit' className='bg-[var(--main-color)] text-white text-sm py-1 px-2 hover:opacity-80 rounded border border-[var(--main-color)]'>Send</button>
                            {reSend ? <span className='text-[var(--main-color)] underline cursor-pointer' onClick={()=>handlReSend()}>Resend code</span>:''}
                        </div>
                    </form>
                   
                 </div>
            </div>

        </div>
    </section>
  )
}

export default CheckEmail
