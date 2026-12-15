import React,{useContext} from 'react'
import  {CaptainDataContext} from '../context/CaptainContext'
const CaptainDetails = () => {
  const {captain} = useContext(CaptainDataContext)  
  if (!captain) {
    return <div className="p-5 text-center text-gray-500">Loading captain details...</div>;
  }

  return (
    <div>
        <div>
              <div className='flex items-center justify-between p-5'>
                <div className='flex items-center justify-start gap-3'>
                  <img className='h-18 w-18 p-2 rounded-full object-cover' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTgBxxXATZpjUJoDCQbKsw3D43i1PKhUphboiBs2Fpwuj1eYtQjPdV5hFq&s=10" alt="" />
                  <h4 className='text-xl font-medium captitalize'>{captain.fullname.firstname + " " + captain.fullname.lastname}</h4>
                </div>
                <div>
                  <h4 className='text-xl font-semibold'>₹300.00</h4>
                  <p className='text-sm font-gray-600 '>Earned</p>
                </div>
              </div>
              <div className='flex justify-center p-4 bg-gray-100 rounded-full gap-4 items-start '>
                <div className='text-center'>
                 <i className="text-3xl font-thin ri-timer-2-line"></i> 
                 <h5 className='text-lg font-medium'>10.2</h5>
                 <p className='text-sm text-gray-600'>Hours Online</p>
                </div>
                <div className='text-center'>
                  <i className="text-3xl font-thin ri-dashboard-2-line"></i>
                  <h5 className='text-lg font-medium'>10.2</h5>
                  <p className='text-sm text-gray-600'>Hours Online</p>
                </div>
                <div className='text-center'>
                  <i className="text-3xl font-thin ri-booklet-line"></i>
                  <h5 className='text-lg font-medium'>10.2</h5>
                  <p className='text-sm text-gray-600'>Hours Online</p>
                </div>
              </div>
            </div>
    </div>
  )
}

export default CaptainDetails