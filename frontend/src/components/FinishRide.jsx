import React from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
const FinishRide = (props) => {
    const navigate = useNavigate()
    async function endRide(){
        await axios.get(`${import.meta.env.VITE_BASE_URL}/rides/end-ride`,{
            params: {
                    rideId: props.ride._id,
                },
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
        })
        props.setfinishRidePanel(false)
        navigate('/captain-home')
    }
  return (
    <div>
        <h2 className="-p-3 text-center absolute text-xl" onClick={()=>{
            props.setfinishRidePanel(false)
        }}><i className="ri-arrow-down-wide-fill"></i></h2>
        <h3 className='text-2xl font-semibold mb-2 text-center'>Finish This Ride</h3>
        <div className='flex items-center justify-between mt-3 rounded-lg '>
            <div className='flex items-center  gap-3'>
                <img className='h-15 w-15 rounded-full object-cover' src="https://images.unsplash.com/photo-1782290900442-c7eb7d0a5bc4?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="" />
                <h2 className='text-xl font-medium'>{props.ride?.user.fullname.firstname+" "+props.ride?.user.fullname.lastname}</h2>
            </div>
        </div>
        <div className='flex flex-col justify-between items-center'>
        <div className='w-full'>
            <div className='flex gap-5 items-center p-3'>
                <i className="ri-map-pin-3-line"></i>
                <div>
                    <h3 className='text-lg font-medium'>{props.ride?.pickup}</h3>
                </div>
            </div>
            <div className='flex gap-5 items-center  p-3 '>
                <div className='flex gap-5 items-center'>
                    <i className="ri-map-pin-4-line"></i>
                    <div>
                        <h3 className='text-lg font-medium'>{props.ride?.destination}</h3>
                    </div>
                </div>
            </div>
            <div className='flex gap-5 items-center p-3 '>
                <div className='flex gap-5 items-center'>
                    <i className="ri-money-rupee-circle-fill"></i>
                    <div>
                        <h3 className='text-lg font-medium'>₹{props.ride?.fare}</h3>
                        <p className='text-sm text-gray-600'>Cash</p>
                    </div>
                </div>
            </div>
        </div>
        <div className='mt-6 w-full'>
            <button onClick={endRide} className='mt-5 flex justify-center bg-green-600 w-full p-2 rounded-2xl font-semibold text-white'>Finish</button>
            <p className='mt-3 text-center text-sm font-mono'>click on finish after the ride is complete and the payment has been done</p>
        </div>
        </div>
    </div>
  )
}

export default FinishRide