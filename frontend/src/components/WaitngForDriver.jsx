import React from 'react'

const vehicleImages = {
  car: 'https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=552/height=368/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy9lMDAwNzljZS0yMjYzLTQ2ODMtYmM3OC1iOWUyOGZlYzM1M2QucG5n',
  moto: 'https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=956/height=538/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy85MjAwMTg5YS03MWMwLTRmNmQtYTlkZS0xYjZhODUyMzkwNzkucG5n',
  auto: 'https://tb-static.uber.com/prod/udam-assets/4e718d5c-e431-59c5-acb5-ac40c26c24df.webp'
}

const WaitngForDriver = (props) => {
  return (
    <div className='h-[70%]'>
        {/* <h2 className="-p-3 text-center absolute text-xl" onClick={(props)=>{
        props.setWaitingForDriver(false)
        }}><i className="ri-arrow-down-wide-fill"></i></h2> */}
        <div className='flex  justify-between items-center'>
        <img className='h-16' src={vehicleImages[props.vehicleType]} alt="" />
        <div className='text-right'>
            <h2 className='text-lg font-medium '>{props.ride?.captain.fullname.firstname+" "+props.ride?.captain.fullname.lastname}</h2>
            <h4 className='text-xl font-semibold'>{props.ride?.captain.vehicle.plate}</h4>
            <p className='text-base text-gray-600'>{props.ride?.captain.vehicle.color +" "+props.vehicleType}</p>
            <div className='mt-3 flex items-center justify-center text-center bg-black text-white rounded-full p-3'>
                <h2 className='text-lg font-medium'>OTP : </h2>
                <h3 className='text-lg font-medium'>{" "+props.ride?.otp}</h3>
            </div>
        </div>
        </div>
        <div className='w-full'>
            <div className='flex gap-5 items-center  p-3 '>
                <div className='flex gap-5 items-center'>
                    <h2 className='text-3xl font-semibld'><i className="ri-map-pin-4-line"></i></h2>
                    <div className='ml-5'>
                        <h3 className='text-lg font-medium'>{props.ride?.pickup}</h3>
                    </div>
                </div>
            </div>
            <div className='flex gap-5 items-center  p-3 '>
                <div className='flex gap-5 items-center'>
                    <h2 className='text-3xl font-semibld'><i className="ri-map-pin-4-line"></i></h2>
                    <div className='ml-5'>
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
    </div>
  )
}

export default WaitngForDriver