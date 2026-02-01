import React from 'react'
import Parent from './Parent'

const GrandParent = () => {
  return (
    <>
     <div  className='border border-success text-center  w-100 p-4'>
        <h2 className='text-success text-center text-uppercase fs-40 mb-4'>Grand Parent</h2>
    <Parent/>
    </div>
    </>
  )
}

export default GrandParent