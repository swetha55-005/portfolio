import React from 'react'

export const Header = () => {
  return (
    <div className='bg-teal-300 flex  gap-96 text-white font-bold p-8'>
        <div onClick={()=>window.location.href="/"}>
            Swetha
        </div>

    <div className=' text-white flex gap-32 font-bold p-2 px-80' >  
     <a href='/'> Home </a>   
    <a href='/About'> About </a>
    <a href='/Contact'>Contact</a>
    <a href='/Project'>Project</a>
    </div>
    </div>
  )
}
