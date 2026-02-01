import React from 'react'
import Footer from './Footer'

const Third = ({foot,color}) => {
  return (
  
    <div className={`bg-${color} py-3`}>
        <div className="row text-center">
            {foot.map((elm,ind)=><Footer key={ind} elm={elm}/>)}
        </div>
        
    </div>
  )
}

export default Third