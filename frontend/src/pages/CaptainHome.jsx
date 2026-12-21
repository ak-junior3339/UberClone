// ui complete
import React, { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import CaptainDetails from '../components/CaptainDetails'
import RidePopUp from '../components/RidePopUp'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import ConfirmRidePopUp from '../components/ConfirmRidePopUp'
import { CaptainDataContext } from '../context/CaptainContext'
import { SocketContext } from '../context/SocketContext'
import { useContext } from 'react'
import { useEffect } from 'react'
import axios from 'axios'


const CaptainHome = () => {
  const [ridePopUpPanel, setridePopUpPanel] = useState(false)
  const [ConfirmRidePopUpPanel, setConfirmRidePopUpPanel] = useState(false)
  const ridePopUpPanelRef = useRef(null)
  const confirmRidePopUpPanelRef = useRef(null)
  const {captain} = useContext(CaptainDataContext)
  const {socket} = useContext(SocketContext)
  const [ride, setRide] = useState(null)

  useEffect(()=>{
    // console.log(captain)
    socket.emit("join",{
      userId:captain._id,
      userType:"captain"
    })

    const updateLocation=()=>{
      if(navigator.geolocation){
        navigator.geolocation.getCurrentPosition(position =>{
        //   console.log({
        //     userId:captain._id,
        //     location:{
        //       ltd:position.coords.latitude,
        //       lng:position.coords.longitude
        //     }
        // })


          socket.emit('update-location-captain',{
            userId:captain._id,
            location:{
              ltd:position.coords.latitude,
              lng:position.coords.longitude
            }
          })
        })
      }
    }
    const locationInterval = setInterval(updateLocation, 10000)
    updateLocation()
  },[captain,socket])

  socket.on('new-ride',(data)=>{
    console.log(data)
    setRide(data)
    setridePopUpPanel(true)
  })

  async function confirmRide() {

    const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/rides/confirm`,{
      rideId : ride._id
    },{
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    })

  }

  useGSAP(()=>{
    if(ridePopUpPanel){
      gsap.to(ridePopUpPanelRef.current,
      {y:0,duration:0.5})
    }else{
      gsap.to(ridePopUpPanelRef.current,
      {y:'100%',duration:0.5})
    }
    },[ridePopUpPanel])

    useGSAP(()=>{
    if(ConfirmRidePopUpPanel){
      gsap.to(confirmRidePopUpPanelRef.current,
      {y:0,duration:0.5})
    }else{
      gsap.to(confirmRidePopUpPanelRef.current,
      {y:'100%',duration:0.5})
    }
    },[ConfirmRidePopUpPanel])

  return (
    <div className='h-screen w-screen'>
      <div className='fixed p-3 top-0 flex items-center justify-between w-screen'>
        <img className='w-16' src="https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Uber_logo_2018.svg/1280px-Uber_logo_2018.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail" alt="" />
        <Link to='/captain-login' className='bg-white w-10 h-7 rounded-full fixed right-2 top-2 flex items-center justify-center'>
            <h2 className='text-xl'><i className="ri-logout-box-line"></i></h2>
        </Link>
      </div>
        <div className = 'h-3/5'>
            <img className='h-full w-full object-cover' src="https://miro.medium.com/v2/resize:fit:1400/0*GnULEr8fnY9RudZU" alt="" />
        </div>
        <div className='h-2/5'>
            <CaptainDetails/>
        </div>
        <div ref={ridePopUpPanelRef} className='fixed w-full bottom-0 translate-y-full bg-white px-3 py-6 z-10'>
            <RidePopUp 
              ride={ride}
              confirmRide = {confirmRide}
              setConfirmRidePopUpPanel={setConfirmRidePopUpPanel} setridePopUpPanel={setridePopUpPanel} 
            />
        </div>
        <div ref={confirmRidePopUpPanelRef} className='fixed w-full h-full bottom-0 translate-y-full bg-white px-3 py-6 z-10'>
            <ConfirmRidePopUp 
            ride={ride}
            setConfirmRidePopUpPanel={setConfirmRidePopUpPanel}  setridePopUpPanel={setridePopUpPanel} 
            />
        </div>
    </div>
  )
}

export default CaptainHome