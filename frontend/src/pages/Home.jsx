import React,{useState} from 'react'
import {useGSAP} from '@gsap/react'
import gsap from 'gsap'
import { useRef } from 'react'
import 'remixicon/fonts/remixicon.css'
import LocationSearchPanel from '../components/LocationSearchPanel'

const Home = () => {
  const [pickup,setPickup] = useState('')
  const [destination,setDestination] = useState('')
  const [panelOpen,setPanelOpen] = useState(false)
  const [vehiclePanel,setVehiclePanel] = useState(false)
  const panelRef = useRef(null)
  const panelCloseRef = useRef(null)

  const submitHandler = (e) => {
    e.preventDefault()
  } 

  useGSAP(() => {
    if(panelOpen){
      gsap.to(panelRef.current,
        {height:'70%',padding:20,duration:0.5})
      gsap.to(panelCloseRef.current,
        {opacity:1,duration:0.5})
    }else{
      gsap.to(panelRef.current,
        {height:'0%',padding:0,duration:0.5})
      gsap.to(panelCloseRef.current,
        {opacity:0,duration:0.5})
    }
  },[panelOpen])
  return (
    <div className='h-screen relative overflow-hidden'>
      <img className='w-17 absolute left-3 top-3' src="https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Uber_logo_2018.svg/1280px-Uber_logo_2018.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail" alt="UberLogo" />
      <div className='w-screen h-screen '>
        <img className='h-full w-full object-cover' src='https://miro.medium.com/v2/resize:fit:1400/0*GnULEr8fnY9RudZU'/>
      </div>
      <div className='flex flex-col justify-end h-screen absolute top-0 w-full'>
        <div className='h-[30%] p-6 bg-white relative '>
          <h5 ref={panelCloseRef} onClick={()=>{
            setPanelOpen(false)
          }} className='absolute top-3 opacity-0 right-3 text-3xl'>
            <i className="ri-arrow-down-s-line"></i>
          </h5>
          <h4 className='text-2xl font-semibold'>Find Trip</h4>
          <form onSubmit={(e) => {
            submitHandler(e)
          }} >
            <div className='line absolute h-16 w-1 top-[45%] left-[10%] bg-gray-600 rounded-full'></div>
            <input 
            onClick={() => setPanelOpen(true)}
            value = {pickup}
            onChange={(e) => setPickup(e.target.value)}
            className='bg-[#eee] px-8 py-2 text-lg rounded-lg w-full mt-5' 
            type="text" 
            placeholder='Enter Pickup Location' />
            <input 
            onClick={() => setPanelOpen(true)}
            value = {destination}
            onChange={(e) => setDestination(e.target.value)}
            className='bg-[#eee] px-8 py-2 text-lg rounded-lg w-full mt-3' 
            type="text" 
            placeholder='Enter Drop Location' />
            {/* <button>Find Trip</button> */}
          </form>
        </div>
        <div ref={panelRef} className='bg-white h-0'> 
          <LocationSearchPanel vehiclePanel = {vehiclePanel} setVehiclePanel={setVehiclePanel}/>
        </div>
        <div className='fixed w-full bottom-0 translate-y-full bg-white px-3 py-6 z-10'>
          <div className='flex w-full border-2 border-white active:border-black rounded-xl p-2 mb-3 items-center justify-between'>
            <img className='h-14' src="https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=552/height=368/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy9lMDAwNzljZS0yMjYzLTQ2ODMtYmM3OC1iOWUyOGZlYzM1M2QucG5n" alt="" />
            <div className='w-1/2'>
              <h4 className='font-medium text-base'>UberGo <span><i className="ri-user-fill"></i>4</span></h4>
              <h5 className='font-medium text-sm'>2 minutes away</h5>
              <p className='font-normal text-xs text-gray-600'>Affordable, Compact Rides</p>
            </div>
            <h2 className='text-xl font-semibold'>₹200.00</h2>
          </div>
          <div className='flex w-full border-2 border-white mb-3 active:border-black rounded-xl p-2 items-center justify-between'>
            <img className='h-14' src="https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=956/height=538/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy85MjAwMTg5YS03MWMwLTRmNmQtYTlkZS0xYjZhODUyMzkwNzkucG5n" alt="" />
            <div className='w-1/2'>
              <h4 className='font-medium text-base'>Moto<span><i className="ri-user-fill"></i>1</span></h4>
              <h5 className='font-medium text-sm'>3 minutes away</h5>
              <p className='font-normal text-xs text-gray-600'>Affordable motorcycle ride</p>
            </div>
            <h2 className='text-xl font-semibold'>₹65.00</h2>
          </div>
          <div className='flex w-full border-2 mb-3 border-white active:border-black rounded-xl p-2 items-center justify-between'>
            <img className='h-14' src="https://tb-static.uber.com/prod/udam-assets/4e718d5c-e431-59c5-acb5-ac40c26c24df.webp" alt="" />
            <div className='w-1/2'>
              <h4 className='font-medium text-base'>UberAuto<span><i className="ri-user-fill"></i>3</span></h4>
              <h5 className='font-medium text-sm'>2 minutes away</h5>
              <p className='font-normal text-xs text-gray-600'>Affordable Auto ride</p>
            </div>
            <h2 className='text-xl font-semibold'>₹118.20</h2>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home