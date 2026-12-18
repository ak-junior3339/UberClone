import React, { useContext } from 'react'
import { Link,useLocation, useNavigate } from 'react-router-dom'
import { SocketContext } from '../context/SocketContext'


const Riding = () => {
    const location = useLocation()
    const { ride, vehicleType } = location.state || {}
    const navigate = useNavigate()
    const {socket} = useContext(SocketContext)

    socket.on('ride-ended',(ride)=>{
        navigate('/home')
    })
  return (
    <div className='h-screen w-screen'>
        <Link to='/home' className='bg-white w-10 h-7 rounded-full fixed right-2 top-2 flex items-center justify-center'>
            <h2 className='text-xl'><i className="ri-home-line"></i></h2>
        </Link>
        <div className = 'h-1/2'>
            <img className='h-full w-full object-cover' src="https://miro.medium.com/v2/resize:fit:1400/0*GnULEr8fnY9RudZU" alt="" />
        </div>
        <div className='h-1/2'>
            <div className='flex p-3 justify-between items-center'>
                <img className='h-16' src="https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=552/height=368/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy9lMDAwNzljZS0yMjYzLTQ2ODMtYmM3OC1iOWUyOGZlYzM1M2QucG5n" alt="" />
                <div className='text-right'>
                    <h2 className='text-lg font-medium '>{ride?.captain.fullname.firstname+" "+ride?.captain.fullname.lastname}</h2>
                    <h4 className='text-xl font-semibold'>{ride?.captain.vehicle.plate}</h4>
                </div>
            </div>
            <div className='flex gap-5 items-center  p-2 '>
                    <div className='flex gap-5 items-center'>
                        <h2 className='text-medium font-semibld'><i className="ri-map-pin-4-line"></i></h2>
                        <div className='ml-5'>
                            <h3 className='text-medium font-medium'>{ride?.destination}</h3>
                        </div>
                    </div>
            </div>
            <div className='flex gap-5 items-center p-2 '>
                <div className='flex gap-5 items-center'>
                    <h2 className='text-medium font-semibld'><i className="ri-money-rupee-circle-fill"></i></h2>
                    <div className='ml-5'>
                        <h3 className='text-medium font-medium'>₹{ride?.fare}</h3>
                        <p className='text-sm text-gray-600'>Cash</p>
                    </div>
                </div>
            </div>
            <button className='mt-5 bg-green-600 w-full p-2 rounded-2xl font-semibold text-white'>Proceed To Payment</button>
        </div>
    </div>
  )
}

export default Riding