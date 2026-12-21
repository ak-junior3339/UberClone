import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const ConfirmRidePopUp = (props) => {
    const [otp, setotp] = useState('')
    const [error, setError] = useState('')
    const navigate = useNavigate()

    const submitHandler = async (e)=>{
        e.preventDefault()
        setError('')

        try {
            const { data: ride } = await axios.get(`${import.meta.env.VITE_BASE_URL}/rides/start-ride`, {
                params: {
                    rideId: props.ride._id,
                    otp
                },
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            })

            props.setConfirmRidePopUpPanel(false)
            props.setridePopUpPanel(false)
            navigate('/captain-riding', { state: { ride } })
        } catch (requestError) {
            console.error('Failed to start ride:', requestError)
            setError(requestError.response?.data?.message || 'Could not start the ride.')
        }
    }

    if (!props.ride) return null

  return (
    <div>
        <h2 className="-p-3 text-center absolute text-xl" onClick={()=>{
            props.setConfirmRidePopUpPanel(false)
        }}><i className="ri-arrow-down-wide-fill"></i></h2>
        <h3 className='text-xl font-semibold mb-2 text-center'>Reach Pickup & Verify OTP</h3>
        <div className='flex items-center justify-between mt-3 rounded-lg '>
            <div className='flex items-center  gap-3'>
                <img className='h-15 w-15 rounded-full object-cover' src="https://images.unsplash.com/photo-1782290900442-c7eb7d0a5bc4?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="" />
                <h2 className='text-xl font-medium'>{props.ride.user?.fullname?.firstname} {props.ride.user?.fullname?.lastname}</h2>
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
        <div className='mt-6 w-[90%]'>
            <form onSubmit={(e)=>{
                submitHandler(e)
            }}>
                <input value={otp} onChange={(e)=>{setotp(e.target.value)}} type="text" placeholder='Enter OTP' className='bg-[#eee] px-6 py-4 font-mono text-lg rounded-lg w-full mt-3'  />
                {error && <p role="alert" className="mt-2 text-sm text-red-600">{error}</p>}
                <button className='mt-5 flex justify-center bg-green-600 w-full p-2 rounded-2xl font-semibold text-white'>Confirm Ride</button>
                <button onClick={()=>{
                    props.setConfirmRidePopUpPanel(false)
                    props.setridePopUpPanel(false)
                }} type="button" className='mt-3 bg-red-600 w-full p-2 rounded-2xl font-semibold text-white'>Cancel</button>
            </form>
        </div>
        </div>
    </div>
  )
}

export default ConfirmRidePopUp