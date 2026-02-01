import React, { useContext } from 'react'
import { EventDataProvider } from './EventStore'

const EventWhile = ({elm:{Event,EventDate},ind}) => {
   const {DeleteEvent} = useContext(EventDataProvider) 

  return (
    <>
<div className="row border-top m-0 py-2">
   <div className="col-md-5">{Event}</div>
   <div className="col-md-5">{EventDate}</div>
   <div className="col-md-2"><p className='text-right mb-0'><button className='border-danger bg-danger text-white px-3' onClick={()=>DeleteEvent(ind)}>Delete</button></p></div>
</div> 
    </>
  )
}

export default EventWhile