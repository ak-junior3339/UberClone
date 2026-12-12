// ui complete
import React from 'react'

const LocationSearchPanel = (props) => {
  // console.log(props)
  const location = [
    "Bungalow Number 1 Daly College campus, Indore",
    "Bungalow Number 2 Daly College campus, Indore",
    "Bungalow Number 3 Daly College campus, Indore",
    "Bungalow Number 4 Daly College campus, Indore",
    "Bungalow Number 5 Daly College campus, Indore"
  ]
  return (
    // this is just a sample data
    
    <div>
      {location.map(function(elem,idx){
        return <div key={idx} onClick={()=>{
          props.setVehiclePanel(true)
          props.setPanelOpen(false)
        }} className='flex gap-4 my-4 border-2 border-white p-2 rounded-xl active:border-black items-center justify-start'>
          <h2 className='bg-[#eee] h-8 flex items-center justify-center w-12 rounded-full'><i className="ri-map-pin-line"></i></h2>
          <h4 className='font-medium'>{elem}</h4>
      </div>
    })
    }
    </div>    
  )
}

export default LocationSearchPanel