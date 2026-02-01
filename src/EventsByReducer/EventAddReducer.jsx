import React, { useContext } from 'react'
import { DataProviderReducer } from './ReducerStore'
 
const EventAddReducer = () => {

const{state:{EventDetail},dispatch,handleEvent,handleAdd} = useContext(DataProviderReducer)
 const {Event,EventDate}=EventDetail


  return (
    <div className="row mt-4">
<div className="col-md-5">
  <input 
  type="text"
  className="form-control"  
  name='Event' 
  value={Event}
  onChange={(e)=>handleEvent({[e.target.name]:e.target.value}) }
  />
  </div>
<div className="col-md-5">
  <input type="date"
  className="form-control"  
  name="EventDate"
  value={EventDate}
  onChange={(e)=>handleEvent({[e.target.name]:e.target.value}) }
  />
  </div>
<div className="col-md-2"><button className="btn btn-success w-100" onClick={handleAdd}>Add</button></div>
    </div>
  )
}

export default EventAddReducer