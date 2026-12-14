import React from 'react'

const VehiclePanel = (props) => {
  return (
    <div>
        <h2 className="-p-3 text-center absolute text-xl" onClick={()=>{
        props.setVehiclePanel(false)
        }}><i className="ri-arrow-down-wide-fill"></i></h2>
        <div onClick={()=>{
            props.setConfirmRidePanel(true)
            props.selectVehicle('car')
        }} className='flex w-full border-2 border-white active:border-black rounded-xl p-2 mb-3 items-center justify-between'>
            <img className='h-14' src="https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=552/height=368/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy9lMDAwNzljZS0yMjYzLTQ2ODMtYmM3OC1iOWUyOGZlYzM1M2QucG5n" alt="" />
            <div className='w-1/2'>
                <h4 className='font-medium text-base'>UberGo <span><i className="ri-user-fill"></i>4</span></h4>
                <h5 className='font-medium text-sm'>2 minutes away</h5>
                <p className='font-normal text-xs text-gray-600'>Affordable, Compact Rides</p>
            </div>
            <h2 className='text-xl font-semibold'>₹{props.fare.car}</h2>
        </div>
        <div onClick={()=>{
            props.setConfirmRidePanel(true)
            props.selectVehicle('moto')
        }} className='flex w-full border-2 border-white mb-3 active:border-black rounded-xl p-2 items-center justify-between'>
            <img className='h-14' src="https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=956/height=538/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy85MjAwMTg5YS03MWMwLTRmNmQtYTlkZS0xYjZhODUyMzkwNzkucG5n" alt="" />
            <div className='w-1/2'>
                <h4 className='font-medium text-base'>Moto<span><i className="ri-user-fill"></i>1</span></h4>
                <h5 className='font-medium text-sm'>3 minutes away</h5>
                <p className='font-normal text-xs text-gray-600'>Affordable motorcycle ride</p>
            </div>
            <h2 className='text-xl font-semibold'>₹{props.fare.moto}</h2>
        </div>
        <div onClick={()=>{
            props.setConfirmRidePanel(true)
            props.selectVehicle('auto')
        }} className='flex w-full border-2 mb-3 border-white active:border-black rounded-xl p-2 items-center justify-between'>
            <img className='h-14' src="https://tb-static.uber.com/prod/udam-assets/4e718d5c-e431-59c5-acb5-ac40c26c24df.webp" alt="" />
            <div className='w-1/2'>
                <h4 className='font-medium text-base'>UberAuto<span><i className="ri-user-fill"></i>3</span></h4>
                <h5 className='font-medium text-sm'>2 minutes away</h5>
                <p className='font-normal text-xs text-gray-600'>Affordable Auto ride</p>
            </div>
            <h2 className='text-xl font-semibold'>₹{props.fare.auto}</h2>
        </div>
    </div>
  )
}

export default VehiclePanel