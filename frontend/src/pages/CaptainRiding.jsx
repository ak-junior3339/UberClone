import React, { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import FinishRide from '../components/FinishRide'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useLocation } from 'react-router-dom'

const CaptainRiding = () => {
    const [finishRidePanel, setfinishRidePanel] = useState(false)
    const finishRidePanelRef = useRef(null)
    const location = useLocation()
    const rideData  = location.state?.ride

    useGSAP(()=>{
    if(finishRidePanel){
      gsap.to(finishRidePanelRef.current,
      {y:0,duration:0.5})
    }else{
      gsap.to(finishRidePanelRef.current,
      {y:'100%',duration:0.5})
    }
    },[finishRidePanel])
    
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
        <div className='h-1/5 bg-yellow-300 flex items-center justify-between relative p-6 pt-10' onClick={()=>{
            setfinishRidePanel(true)
        }}>
            <h2 className="p-1 text-center w-[90%] absolute  top-0 text-xl">
                <i className=" text-3xl ri-arrow-up-wide-fill"></i>
            </h2>
            <h4 className='text-xl p-2 font-semibold'>4 KM Away</h4>
            <button onClick={()=>{
              setfinishRidePanel(true)
            }} className='bg-green-600 text-white font-semibold rounded-lg p-5 px-10'>Complete Ride</button>
        </div>
        <div ref={finishRidePanelRef} className='fixed h-full w-full bottom-0 translate-y-full bg-white px-3 py-6 z-10'>
          <FinishRide 
          ride={rideData}
          setfinishRidePanel={setfinishRidePanel} />
        </div>
    </div>
  )
}

export default CaptainRiding