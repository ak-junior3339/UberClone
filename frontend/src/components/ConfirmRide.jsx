import React from 'react'

const vehicleImages = {
  car: 'https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=552/height=368/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy9lMDAwNzljZS0yMjYzLTQ2ODMtYmM3OC1iOWUyOGZlYzM1M2QucG5n',
  moto: 'https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=956/height=538/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy85MjAwMTg5YS03MWMwLTRmNmQtYTlkZS0xYjZhODUyMzkwNzkucG5n',
  auto: 'https://tb-static.uber.com/prod/udam-assets/4e718d5c-e431-59c5-acb5-ac40c26c24df.webp'
}

const ConfirmRide = (props) => {

  return (
    <div>
        <h2 className="-p-3 text-center absolute text-xl" onClick={()=>{
        props.setConfirmRidePanel(false)
        }}><i className="ri-arrow-down-wide-fill"></i></h2>
        <div className='flex flex-col justify-between items-center'>
        <img className='h-40' src={vehicleImages[props.vehicleType] || vehicleImages.car} alt={`${props.vehicleType || 'car'} ride`} />
        <div className='w-full'>
            <div className='flex gap-5 items-center p-3'>
                <i className="ri-map-pin-3-line"></i>
                <div>
                    <h3 className='text-lg font-medium'>{props.pickup}</h3>
                    {/* <p className='text-sm text-gray-600'>Daly College Campus</p> */}
                </div>
            </div>
            <div className='flex gap-5 items-center  p-3 '>
                <div className='flex gap-5 items-center'>
                    <i className="ri-map-pin-4-line"></i>
                    <div>
                        <h3 className='text-lg font-medium'>{props.destination}</h3>
                        {/* <p className='text-sm text-gray-600'>Daly College Campus</p> */}
                    </div>
                </div>
            </div>
            <div className='flex gap-5 items-center p-3 '>
                <div className='flex gap-5 items-center'>
                    <i className="ri-money-rupee-circle-fill"></i>
                    <div>
                        <h3 className='text-lg font-medium'>₹{props.fare [props.vehicleType]}</h3>
                        <p className='text-sm text-gray-600'>Cash</p>
                    </div>
                </div>
            </div>
        </div>
        {/* //. */}
        <button onClick={()=>{
            props.setVehicleFound(true)
            props.setConfirmRidePanel(false)
            props.createRide()
        }} className='mt-5 bg-green-600 w-full p-2 rounded-2xl font-semibold text-white'>Confirm Ride</button>
        </div>
    </div>
  )
}

export default ConfirmRide