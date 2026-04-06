import React, { useCallback, useContext, useEffect, useState } from 'react'
import { Context } from '../../Context/Context'


import { GoogleLogin } from '@react-oauth/google';
import { NavLink, useNavigate } from 'react-router';
import axiosInstance from '../../API/Api';
import axios from 'axios';


const Form = ({type,children,handleGoogleLogin}) => {
  const {message,setMessage, setRegisterInfo,Uapi,setUserInfo,setLogin}=useContext(Context);
const [vergessen,setVergessen]=useState(false);

const [loginInfo,setLoginInfo]=useState({'email':'',"password":""});
const [register, setRegister] = useState({ 'name': '', "email": '', "password": '' });
const [info,setInfo]=useState(null)
const [perEmail,setPerEmail]=useState(false);
const [mes,setMes]=useState('')
  const navigate = useNavigate(null)
useEffect(()=>{
  setPerEmail(false);
},[])
const handlSend=(e)=>{
   setInfo(pre=>({...pre,[e.target.name]:e.target.value}))
}

const handlLogin = async (e) => {
  e.preventDefault();

  if (loginInfo.email !== '' && loginInfo.password !== '') {
    try {
      await axios.get(`${Uapi}/sanctum/csrf-cookie`, {
        withCredentials: true
      });

      const resLog = await axiosInstance.post ('/api/login', loginInfo);
       
      if(resLog.data.message=='success'){
         setLogin(true);
         setUserInfo(resLog.data.user);
         navigate('/')
      }else{
        setMes(resLog.data.message);
      }
    } catch (error) {
      setMes('refresh and retry again')
    }
  } else {
    setMes('fill the field please ');
  }
};
 const handlInput=(e)=>{
      const {name,value}=e.target;
      setLoginInfo({...loginInfo,[name]:value});
    }
  const handlCreate = async (e) => {
    e.preventDefault();

    if (register.name && register.email && register.password) {
      try {
      
        await axios.get(`${Uapi}/sanctum/csrf-cookie`, {
        withCredentials: true
      });

        const res = await axiosInstance.post(`/api/request-otp`, register);
      
        if (res.data.message == 'success') {
         
          setRegisterInfo(register);
          navigate('/check');
        }
      } catch (error) {
        alert(error.response?.data?.message || 'Error while creating account');
      }
    } else {
      setMes('Please fill all fields.');
    }
  };

const handlVergessen=async(e)=>{
    e.preventDefault();
  
 
    if(info!=null ){
    if(info.password===info.repeat && info.password!='' && email!=''){
  
        try {
          await axios.get(`${Uapi}/sanctum/csrf-cookie`, {
        withCredentials: true
      });
     
        const res = await axiosInstance.post(`/api/changePassword`,info);
        
        if (res.data.message === 'success') {
          setRegisterInfo(info);
          navigate('/check');
        }
      } catch (error) {
        alert(error.response?.data?.message || 'Error while creating account');
      }
    }else{
    
        setMes('check your password')
    }
    }
    
}
 const handlRegister = (e) => {
    const { name, value } = e.target;
    setRegister({ ...register, [name]: value });
  };
  const handleEmail=()=>{
    setPerEmail(true)
  }

const rrr=useCallback(()=>{
    // return <form onSubmit={type=='login' ? handlLogin:handlCreate}>
       return <form onSubmit={vergessen ? handlVergessen :(type=='login' ? handlLogin:handlCreate)}>
     <div className='flex justify-center items-center content-center h-[100vh] font-serif '>

      <div className='w-[350px] border-1 border-[var(--main-color)] p-3'>
       <h3 className='text-center text-[var(--main-color)] font-bold '><strong>{vergessen ? 'neues Passwort': (type=='login' ? 'Anmelden':"Konto erstellen")}</strong></h3>
            {mes!='' ? <div className='bg-amber-100 text-red-500 text-center my-3 border-1 rounded-xl text-sm '><strong>{mes}</strong></div>:""}
       {!vergessen ?  <div>
         
           
             {handleGoogleLogin!=null ? 
             <div className=' my-3'> 
                
               {!perEmail ?   <div className=' rounded-xl'>
                  <GoogleLogin
                    onSuccess={handleGoogleLogin}
                    onError={() => alert('Google login failed')}
                  />
                 </div> :''}
                 {!perEmail ? <div className='text-center my-3 bg-white py-1 px-2 cursor-pointer hover:bg-blue-100 text-[var(--main-color)]' onClick={()=>handleEmail()}>
                    Email
                 </div>:""}
                 
           
            
         </div>:''}
     <div className='my-3'>
            {type!="login" ? 
            (<div className='flex flex-col'>
                <label className='text-gray-800 font-semibold mb-1' htmlFor="name"><strong>User Name :</strong> </label>
                <input className='w-full px-4 py-2 rounded-lg border bg-white border-gray-300 focus:outline-none focus:ring-2 focus:ring-[var(--main-color)] focus:border-transparent transition' onChange={(e)=>type=='login' ? '':handlRegister(e)} name='name' id='name' type='text' placeholder='Name' required/>
            </div>)
            :''
            }
            
            {(perEmail  || type!='login')? <>
            <div className='my-3'>
                <label className='text-gray-800 font-semibold mb-1' htmlFor="email"><strong>Email : </strong></label>
                <input className='w-full px-4 py-2 rounded-lg border bg-white border-gray-300 focus:outline-none focus:ring-2 focus:ring-[var(--main-color)] focus:border-transparent transition' onChange={(e)=>type=='login' ? handlInput(e):handlRegister(e)} name='email' type='email' id='email' placeholder='example@gmail.com' required/>
            </div>
            
            <div className='my-3'>
                <label className='text-gray-800 font-semibold mb-1' htmlFor="password"><strong>Password : </strong></label>
                <input type=" password" onChange={(e)=>type=='login' ? handlInput(e):handlRegister(e)} className='w-full px-4 py-2 rounded-lg border bg-white border-gray-300 focus:outline-none focus:ring-2 focus:ring-[var(--main-color)] focus:border-transparent transition  ' name='password' placeholder='**********' required/>
            </div>
            
            
           <div className='my-3 flex justify-between'> 
            <button type='submit' className='bg-[var(--main-color)] text-white px-4 py-2 rounded-lg  hover:opacity-80 cursor-pointer transition duration-300'>{type=='login' ? "Anmelden":"Konto erstellen"}</button>
          {type=='login' ? <button className='bg-[var(--second-background)] ml-2 px-4 text-white py-2 rounded-lg hover:opacity-80 cursor-pointer transition duration-300' onClick={()=>setPerEmail(false)}>Zurück</button>:''}

            </div>
            </>:''}
            
         
         
             </div>
          {(type=='login' && perEmail )? <div className=' mt-5 mb-2 text-sm text-[var(--main-color)] cursor-pointer hover:opacity-80' onClick={()=>setVergessen(true)}>Habe Sie Ihr Passwort vergessen ?</div>:''}
        </div>:
        <div>  
            <br/>
            <div>
                <label className='text-gray-800 font-semibold mb-1' htmlFor="email"><strong>Email : </strong></label>
                <input className='w-full px-4 py-2 rounded-lg border bg-white border-gray-300 focus:outline-none focus:ring-2 focus:ring-[var(--main-color)] focus:border-transparent transition' onChange={(e)=>handlSend(e)}  name='email' type='email' id='email' placeholder='example@gmail.com' required/>
            </div>
             <br/>
            <div>
                <label className='text-gray-800 font-semibold mb-1' htmlFor="password"><strong>neues Passwort : </strong></label>
                <input type=" password" onChange={(e)=>handlSend(e)}  className='w-full px-4 py-2 rounded-lg border bg-white border-gray-300 focus:outline-none focus:ring-2 focus:ring-[var(--main-color)] focus:border-transparent transition  ' name='password' placeholder='**********' required/>
            </div>
             <br/>
            <div>
                <label className='text-gray-800 font-semibold mb-1' htmlFor="password"><strong>Passwort wiederholen :</strong></label>
                <input type=" password" onChange={(e)=>handlSend(e)}  className='w-full px-4 py-2 rounded-lg border bg-white border-gray-300 focus:outline-none focus:ring-2 focus:ring-[var(--main-color)] focus:border-transparent transition  ' name='repeat' placeholder='**********' required/>
            </div>
            <br/>
             <div className='flex justify-between'>
                <button type='submit' className='bg-[var(--main-color)] text-white px-4 py-2 rounded-lg  hover:opacity-80 cursor-pointer transition duration-300'>Speichern</button>
               <button  className='text-[var(--main-color)] hover:opacity-80 cursor-pointer transition duration-300' onClick={()=>setVergessen(false)}>Zurück</button>
             </div>

        </div>}
        {perEmail  ? "":(vergessen ? "":(type!='login'?'': <><div className='text-center  font-bold text-[var(--main-color)] my-5'>OR </div>
          {children}
          </>))}
        </div>
      
       </div></form>
},[vergessen,info,register,loginInfo,mes,perEmail])
   
  return (
  
        <>{rrr()}</>
  )
}

export default Form
