import React from 'react'
import { Link } from 'react-router-dom'

const CaptainRiding = () => {
  return (
    <div className='h-screen relative'>
      <div className='fixed p-3 top-0 flex items-center justify-between w-screen'>
        <img className='w-16' src="https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Uber_logo_2018.svg/1280px-Uber_logo_2018.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail" alt="" />
        <Link to='/captain-login' className='bg-white w-10 h-7 rounded-full fixed right-2 top-2 flex items-center justify-center'>
            <h2 className='text-xl'><i className="ri-logout-box-line"></i></h2>
        </Link>
      </div>
        <div className = 'h-4/5'>
            <img className='h-full w-full object-cover' src="https://miro.medium.com/v2/resize:fit:1400/0*GnULEr8fnY9RudZU" alt="" />
        </div>
        <div className='h-1/5 bg-yellow-300 flex items-center justify-between relative p-6 pt-10'>
            <h2 className="p-1 text-center w-[90%] absolute  top-0 text-xl" onClick={()=>{
                
            }}>
                <i className=" text-3xl ri-arrow-up-wide-fill"></i>
            </h2>
            <h4 className='text-xl p-2 font-semibold'>4 KM Away</h4>
            <button className='bg-green-600 text-white font-semibold rounded-lg p-5 px-10'>Complete Ride</button>
        </div>
    </div>
  )
}

export default CaptainRiding