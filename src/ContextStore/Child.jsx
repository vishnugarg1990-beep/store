import React from 'react'
import GrandChild from './GrandChild'

const Child = () => {
  return (
<>
  <div  className='border-primary border text-center  w-100 p-4'>
        <h2 className='text-primary text-uppercase fs-40 mb-4'>Child</h2>
        <GrandChild/>
    </div>
</>
)
}

export default Child