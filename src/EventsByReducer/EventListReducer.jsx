import React, { useContext } from 'react'
import { DataProviderReducer } from './ReducerStore'
import ReducerWhile from './ReducerWhile'
import NotFound from '../StoreEvent/NotFound'

const EventListReducer = () => {
  const {state:{EventList}} =useContext(DataProviderReducer)
  return (
    <div className='mt-5'>
       {EventList.length == 0 ? <NotFound/> :  EventList.map((elm,ind)=><ReducerWhile key={ind} elm={elm}  ind={ind}/>)}
    </div>
  )
}

export default EventListReducer