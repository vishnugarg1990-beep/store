import React, { useContext } from 'react'
import { DataProviders } from './Stores';

const GrandChild = () => {
    let {land,gold,name}=useContext(DataProviders);
  return (
    
    <div  className='border border-warning text-center  w-100 p-4'>
           <h2 className='text-warning text-uppercase fs-40 mb-4'>Grand Child</h2>
           <h4 className='bg-danger py-2 text-white text-uppercase'>My Name is {name}</h4>
           <h4 className='bg-success py-2 text-white text-uppercase'>Total Gold {gold}</h4>
           <h4 className='bg-warning py-2 text-white text-uppercase'>Total Property {land}</h4>
           
       </div>
   
  )
}

export default GrandChild