import React from 'react'
import ReducerStore from './ReducerStore'
import EventAddReducer from './EventAddReducer'
import EventListReducer from './EventListReducer'

const ReducerEvent = () => {
  return (
    <ReducerStore>
       <div className='container my-5'> 
         <div className='border p-4 border-success'> 
         <h2 className='bg-success text-center py-2 text-uppercase text-white mb-4'>Office Events By Reducer</h2>
            <EventAddReducer/>
            <EventListReducer/>
          </div>
         
        

          </div>
    </ReducerStore>
  )
}

export default ReducerEvent