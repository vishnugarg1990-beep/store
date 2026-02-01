import React, { useContext } from 'react'
import EventWhile from './EventWhile'
import { EventDataProvider } from './EventStore'
import NotFound from './NotFound'

const EventList = () => {
   const {EventList} = useContext(EventDataProvider)
  return (
    <div className='my-5 row'>

      {EventList.length == 0 ? <NotFound /> :  EventList.map((elm,ind)=><EventWhile key={ind} elm={elm}  ind={ind}/>)}
    </div>
  )
}

export default EventList