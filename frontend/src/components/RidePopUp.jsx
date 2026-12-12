import React from 'react'

const RidePopUp = (props) => {
  return (
    <div>
        <h2 className="-p-3 text-center absolute text-xl" onClick={()=>{
            props.setridePopUpPanel(false)
        }}><i className="ri-arrow-down-wide-fill"></i></h2>
        <h3 className='text-2xl font-semibold mb-2 text-center'>New Ride Available!</h3>
        <div className='flex items-center justify-between mt-3 rounded-lg '>
            <div className='flex items-center  gap-3'>
                <img className='h-15 w-15 rounded-full object-cover' src="https://images.unsplash.com/photo-1782290900442-c7eb7d0a5bc4?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="" />
                <h2 className='text-xl font-medium'>Khushwardhan Johari</h2>
            </div>
            <h5 className='text-lg font-semibold'>
                2.2 KM
            </h5>
        </div>
        <div className='flex flex-col justify-between items-center'>
        <div className='w-full'>
            <div className='flex gap-5 items-center p-3'>
                <i className="ri-map-pin-3-line"></i>
                <div>
                    <h3 className='text-lg font-medium'>Bungalow Number 5 </h3>
                    <p className='text-sm text-gray-600'>Daly College Campus</p>
                </div>
            </div>
            <div className='flex gap-5 items-center  p-3 '>
                <div className='flex gap-5 items-center'>
                    <i className="ri-map-pin-4-line"></i>
                    <div>
                        <h3 className='text-lg font-medium'>Bungalow Number 5 </h3>
                        <p className='text-sm text-gray-600'>Daly College Campus</p>
                    </div>
                </div>
            </div>
            <div className='flex gap-5 items-center p-3 '>
                <div className='flex gap-5 items-center'>
                    <i className="ri-money-rupee-circle-fill"></i>
                    <div>
                        <h3 className='text-lg font-medium'>₹200.00 </h3>
                        <p className='text-sm text-gray-600'>Cash</p>
                    </div>
                </div>
            </div>
        </div>
        {/* //. */}
        <button onClick={()=>{
            props.setConfirmRidePopUpPanel(true)
            props.setridePopUpPanel(false)
        }} className='mt-5 bg-green-600 w-full p-2 rounded-2xl font-semibold text-white'>Accept Ride</button>

        <button onClick={()=>{
            props.setridePopUpPanel(false)
        }} className='mt-3 bg-gray-300 w-full p-2 rounded-2xl font-semibold text-gray-600'>Ignore</button>
        </div>
    </div>
  )
}

export default RidePopUp