import React from 'react'
import EventAdd from './EventAdd'
import EventList from './EventList'
import EventStore from './EventStore'

const Events = () => {
  return (
    <EventStore>
         <div className='container my-5'> 
         <div className='border p-4 border-success'> 
         <h2 className='bg-success text-center py-2 text-uppercase text-white mb-4'>Office Events</h2>
            <EventAdd/>
            <EventList/>
          </div>
         
        

          </div>
    </EventStore>
  )
}

export default Events