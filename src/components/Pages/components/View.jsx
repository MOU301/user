// import React, { useContext, useState } from 'react'
// import { PiSelectionSlashDuotone } from 'react-icons/pi';
// import { SiPanasonic } from 'react-icons/si'
// import { Context } from '../../../Context/Context';
// import { AiFillQqCircle, AiOutlineDoubleLeft } from 'react-icons/ai';
// import { AiOutlineDoubleRight } from 'react-icons/ai'

// import a1 from '../../../assets/test/avatars/a1.svg'
// import a2 from '../../../assets/test/avatars/a2.svg'
// import a3 from '../../../assets/test/avatars/a3.svg'
// import a4 from '../../../assets/test/avatars/a4.svg'
// import a5 from '../../../assets/test/avatars/a5.svg'
// import a6 from '../../../assets/test/avatars/a6.svg'
// const avatars=[a4,a5,a6,a1,a2,a3];
// const View = () => {
//     const {views}=useContext(Context);
//     const [first,setFirst]=useState(0);
//     const [last,setLast]=useState(3);
//    const handlNext=()=>{
//     if(first+3<views.length){
//         setFirst(pre=>pre+3);
//     }
//     if(last+3<views.length){
//         setLast(pre=>pre+3)
//     }
//     else if(last<views.length){
//       setLast(views.length);
//     }
//    }
//    const handlPrev=()=>{
//     if(first>6){
//         setFirst(pre=>pre-3);
//     }else if(3<first<6){
//         setFirst(0)
//     }else{
//         setFirst(0);
//     }
//     if(last>6){
//         setLast(pre=>pre-3)
//     }else if (3<last<6){
//         setLast(3);
//     }else{
//         setLast(3);
//     }
   
//    }
//   return views.length > 0 ? (
//     <section className='container border-top views'> 
//     <h3 className='my-4 text-main my-5'> <strong>Was haben die Leute gesagt? </strong></h3> 
//             {views.length>3 ? <><div className='text-center my-4 change-view d-flex justify-content-evenly align-items-center'>
//            <button className='btn bg-main2  mx-2' onClick={()=>handlPrev()}><AiOutlineDoubleLeft /></button>
//            <button className='btn bg-main2 mx-2' onClick={()=>handlNext()}><AiOutlineDoubleRight /></button>
//         </div></>:''}
//         <div className='row'>
              
//             {views.slice(first, last).map((item, index) => (
//   <div className='col-sm-6 col-md-4 col-12 my-2' key={index}>
//     <div className="box-shadow p-3 view-card bg-white" style={{ borderRadius: '10px' }}>
      
  
//       <div className="d-flex align-items-center mb-3">

//         <div 
//           className="rounded-circle d-flex align-items-center justify-content-center bg-light " 
//           style={{ width: '80px', height: '80px', border: '1px solid #eee', overflow: 'hidden' }}
//         >
//           {avatars ? (
//             <img src={avatars[index%6]} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
//           ) : (
      
//             <i className="bi bi-person-fill text-secondary" style={{ fontSize: '24px' }}></i>
//           )}
//         </div>

//         <div className="ms-3">
//           <strong className="text-dark d-block">{item.name}</strong>
//           {/* يمكنك إضافة تقييم نجوم هنا إذا أردت */}
//           <small className="text-warning">★★★★★</small>
//         </div>
//       </div>


//       <p className="my-2 text-muted italic" style={{ fontSize: '0.95rem' }}>
//         "{item.view || item.body}"
//       </p>
      
     

//       <div className='text-small mt-2 bottom'>
    
//      <hr  />
//         <span className="text-muted">Ich lerne: </span>
//         {item.learn.map((lang, idx) => (
//           <span key={idx} className='text-main'>
//             <strong> {lang}</strong> 
//           </span>
//         ))}
//       </div>
      
//     </div>
//   </div>
// ))}
         
//         </div>

//     </section>
//   ):''
// }

// export default View
import React, { useContext, useState } from 'react'
import { AiOutlineDoubleLeft, AiOutlineDoubleRight } from 'react-icons/ai'
import { Context} from '../../../Context/Context'

// import a1 from '../../../assets/test/avatars/a1.svg'
// import a2 from '../../../assets/test/avatars/a2.svg'
// import a3 from '../../../assets/test/avatars/a3.svg'
// import a4 from '../../../assets/test/avatars/a4.svg'
// import a5 from '../../../assets/test/avatars/a5.svg'
// import a6 from '../../../assets/test/avatars/a6.svg'
const a1 = '/storage/images/a1.svg'
const a2 = '/storage/images/a2.svg'
const a3 = '/storage/images/a3.svg'    
const a4 = '/storage/images/a4.svg'
const a5 = '/storage/images/a5.svg'
const a6 = '/storage/images/a6.svg'

const avatars = [a4, a5, a6, a1, a2, a3]

const View = () => {
const {views,Uapi}=useContext(Context);
  const [page, setPage] = useState(0)

  const itemsPerPage = 3
  const start = page * itemsPerPage
  const end = start + itemsPerPage

  const handleNext = () => {
    if (end < views.length) {
      setPage(prev => prev + 1)
    }
  }

  const handlePrev = () => {
    if (page > 0) {
      setPage(prev => prev - 1)
    }
  }

  if (!views || views.length === 0) return null

  return (
    <section className="container mx-auto my-20 px-4">

   
  

      {/* Navigation Buttons */}
      {views.length > itemsPerPage && (
        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={handlePrev}
            className="bg-[var(--main-color)] text-white p-3 rounded-full hover:opacity-90 transition"
          >
            <AiOutlineDoubleLeft size={20} />
          </button>

          <button
            onClick={handleNext}
            className="bg-[var(--main-color)] text-white p-3 rounded-full hover:opacity-90 transition"
          >
            <AiOutlineDoubleRight size={20} />
          </button>
        </div>
      )}

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

        {views.slice(start, end).map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 p-6 flex flex-col justify-between"
          >

            {/* User Header */}
            <div className="flex items-center gap-4 mb-4">

              <div className="w-16 h-16 rounded-full overflow-hidden border border-gray-200">
                <img
                  src={Uapi + avatars[index % avatars.length]}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <strong className="block text-gray-800">
                  {item.name}
                </strong>
                <small className="text-yellow-500">
                  ★★★★★
                </small>
              </div>

            </div>

            {/* Review Text */}
            <p className="text-gray-600 italic mb-4">
              "{item.view || item.body}"
            </p>

            {/* Footer */}
            <div className="pt-4 border-t border-gray-200 text-sm">
              <span className="text-gray-500">Ich lerne: </span>
              {item.learn.map((lang, idx) => (
                <span
                  key={idx}
                  className="text-[var(--main-color)] font-semibold ml-1"
                >
                  {lang}
                </span>
              ))}
            </div>

          </div>
        ))}

      </div>

    </section>
  )
}

export default View
