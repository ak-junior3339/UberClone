// ui complete
import React,{useEffect, useState} from 'react'
import {useGSAP} from '@gsap/react'
import gsap from 'gsap'
import { useRef } from 'react'
import 'remixicon/fonts/remixicon.css'
import LocationSearchPanel from '../components/LocationSearchPanel'
import VehiclePanel from '../components/VehiclePanel'
import ConfirmRide from '../components/ConfirmRide'
import LookingForDriver from '../components/LookingForDriver'
import WaitngForDriver from '../components/WaitngForDriver'
import axios from 'axios'
import {UserDataContext} from "../context/UserContext"
import { SocketContext } from '../context/SocketContext'
import { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import LiveTracking from '../components/LiveTracking'



const Home = () => {
  const [pickup,setPickup] = useState('')
  const [destination,setDestination] = useState('')
  const [panelOpen,setPanelOpen] = useState(false)
  const [vehiclePanel,setVehiclePanel] = useState(false)
  const vehiclePanelRef = useRef(null)
  const panelRef = useRef(null)
  const panelCloseRef = useRef(null)
  const [ConfirmRidePanel,setConfirmRidePanel] = useState(false)
  const confirmRidePanelRef = useRef(null)
  const [vehicleFound,setVehicleFound] = useState(false)
  const vehicleFoundRef = useRef(null)
  const [waitingForDriver,setWaitingForDriver] = useState(false)
  const waitingForDriverRef = useRef(null)
  const [ pickupSuggestions, setPickupSuggestions ] = useState([])
  const [ destinationSuggestions, setDestinationSuggestions ] = useState([])
  const [ activeField, setActiveField ] = useState(null)
  const [fare, setFare] = useState({})
  const [vehicleType, setVehicleType] = useState(null)
  const {user} = useContext(UserDataContext)
  const {socket} = useContext(SocketContext)
  const [ride, setRide] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    // console.log(user)
    if (!user?._id) return; 
    socket.emit("join", { 
      userType: "user", 
      userId: user._id 
  });
  }, [user, socket]);

  const submitHandler = (e) => {
    e.preventDefault()
  } 

  socket.on('ride-confirmed',(ride)=>{
    setVehicleFound(false)
    setVehiclePanel(false)
    setWaitingForDriver(true)
    setRide(ride)
  })

  socket.on('ride-started',(ride)=>{
      console.log("ride")
      setWaitingForDriver(false)
      navigate('/riding', { state: { ride, vehicleType } })
  })
  const handlePickupChange = async(e)=>{
    const input = e.target.value
    setPickup(input)
    if (input.trim().length < 3) {
      setPickupSuggestions([])
      return
    }

    try{
      const response = await axios.get(`${import.meta.env.VITE_BASE_URL}/maps/get-suggetions`,{
        params:{input},
        headers: {Authorization: `Bearer ${localStorage.getItem('token')}`}
      })
      setPickupSuggestions(response.data)
    }catch(err){
      // handle err
    }
  }

  const handleDestinationChange = async(e)=>{
    const input = e.target.value
    setDestination(input)
    if (input.trim().length < 3) {
      setDestinationSuggestions([])
      return
    }

    try{
      const response = await axios.get(`${import.meta.env.VITE_BASE_URL}/maps/get-suggetions`,{
        params:{input},
        headers: {Authorization: `Bearer ${localStorage.getItem('token')}`}
      })
      setDestinationSuggestions(response.data)
    }catch(err){
      // handle err
    }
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
  useGSAP(() => {
    if(vehiclePanel){
      gsap.to(vehiclePanelRef.current,
        {y:0,duration:0.5})
    }else{
      gsap.to(vehiclePanelRef.current,
        {y:'100%',duration:0.5})
    }
  },[vehiclePanel])
  useGSAP(() => {
    if(ConfirmRidePanel){
      gsap.to(confirmRidePanelRef.current,
        {y:0,duration:0.5})
    }else{
      gsap.to(confirmRidePanelRef.current,
        {y:'100%',duration:0.5})
    }
  },[ConfirmRidePanel])

  useGSAP(() => {
    if(vehicleFound){
      gsap.to(vehicleFoundRef.current,
        {y:0,duration:0.5})
    }else{
      gsap.to(vehicleFoundRef.current,
        {y:'100%',duration:0.5})
    }
  },[vehicleFound])

  useGSAP(() => {
    if(waitingForDriver){
      gsap.to(waitingForDriverRef.current,
        {y:0,duration:0.5})
    }else{
      gsap.to(waitingForDriverRef.current,
        {y:'100%',duration:0.5})
    }
  },[waitingForDriver])

  async function findTrip(){
    setVehiclePanel(true)
    setPanelOpen(false)
    const response = await axios.get(`${import.meta.env.VITE_BASE_URL}/rides/get-fare`,{
      params:{pickup,destination},
      headers:{Authorization: `Bearer ${localStorage.getItem('token')}`}
    })
    setFare(response.data)
  }

  async function createRide(){
    const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/rides/create`, {
            pickup,
            destination,
            vehicleType
        }, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
    })

    // console.log(response)
  }

  return (
    <div className='h-screen relative overflow-hidden'>
      <img className='w-17 absolute left-3 top-3' src="https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Uber_logo_2018.svg/1280px-Uber_logo_2018.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail" alt="UberLogo" />
      <div className='w-screen h-screen '>
        {/* <LiveTracking/> */}
        <img className='h-full w-full object-cover' src='https://miro.medium.com/v2/resize:fit:1400/0*GnULEr8fnY9RudZU'/>
      </div>
      <div className='flex flex-col justify-end h-screen absolute top-0 w-full'>
        <div className='h-[40%] p-6 bg-white relative '>
          <h5 ref={panelCloseRef} onClick={()=>{
            setPanelOpen(false)
          }} className='absolute top-3 opacity-0 right-3 text-3xl'>
            <i className="ri-arrow-down-s-line"></i>
          </h5>
          <h4 className='text-2xl font-semibold'>Find Trip</h4>
          <form onSubmit={(e) => {
            submitHandler(e)
          }} >
            <div className='line absolute h-16 w-1 top-[37%] left-[10%] bg-gray-600 rounded-full'></div>
            <input 
            onClick={() => {
              setPanelOpen(true),
              setActiveField('pickup')
            }}
            value = {pickup}
            onChange={handlePickupChange}
            className='bg-[#eee] px-8 py-2 text-lg rounded-lg w-full mt-5' 
            type="text" 
            placeholder='Enter Pickup Location' />
            <input 
            onClick={() => {
              setPanelOpen(true),
              setActiveField('destination')
            }}
            value = {destination}
            onChange={handleDestinationChange}
            className='bg-[#eee] px-8 py-2 text-lg rounded-lg w-full mt-3' 
            type="text" 
            placeholder='Enter Drop Location' />    
          </form>
          <button 
            onClick={findTrip}
            className='w-full bg-black text-white flex items-center justify-center p-2 mt-5 rounded-full'
          >
            Find Trip
          </button>
        </div>
        <div ref={panelRef} className='bg-white h-0'> 
          <LocationSearchPanel  
            setPanelOpen={setPanelOpen} 
            setVehiclePanel={setVehiclePanel}
            setPickup={setPickup}
            setDestination={setDestination}
            activeField={activeField}
            suggestions = {activeField==='pickup' ? pickupSuggestions : destinationSuggestions}
          />
        </div>
        <div ref={vehiclePanelRef} className='fixed w-full bottom-0 translate-y-full bg-white px-3 py-6 z-10'>
          < VehiclePanel 
            fare={fare}
            selectVehicle={setVehicleType}
            setConfirmRidePanel={setConfirmRidePanel} 
            setVehiclePanel={setVehiclePanel}
          />
        </div>
        <div ref={confirmRidePanelRef} className='fixed w-full bottom-0 translate-y-full bg-white px-3 py-6 z-10'>
          < ConfirmRide  
            createRide={createRide}
            fare={fare}
            pickup={pickup}
            destination={destination}
            vehicleType={vehicleType}
            
            setConfirmRidePanel={setConfirmRidePanel} setVehicleFound={setVehicleFound}
          />
        </div>
        <div ref={vehicleFoundRef} className='fixed w-full bottom-0 translate-y-full bg-white px-3 py-6 z-10'>
          <LookingForDriver 
            fare={fare}
            pickup={pickup}
            destination={destination}
            vehicleType={vehicleType}
          />
        </div> 
        <div ref={waitingForDriverRef} className='fixed w-full bottom-0 bg-white px-3 py-6 z-10'>
          <WaitngForDriver 
            ride={ride}
            vehicleType={vehicleType}
            setWaitingForDriver={setWaitingForDriver}
          />
        </div> 
      </div>
    </div>
  )
}

export default Home