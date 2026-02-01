import React, { useContext } from 'react'
import Child from './Child'
import { DataProviders } from './Stores'

const Parent = () => {
    let {gold} = useContext(DataProviders)
  return (
    <>
    <div  className='border border-danger text-center  w-100 p-4'>
        <h2 className='text-danger text-uppercase fs-40 mb-4'>Parent</h2>
        
                   <h4 className='bg-success mb-3 py-2 text-white text-uppercase'>Total Gold {gold}</h4>
<Child/>
    </div>
    </>
  )
}

export default Parent