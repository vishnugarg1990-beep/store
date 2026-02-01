import React, { useContext } from 'react'
import { EventDataProvider } from './EventStore';

const EventAdd = () => {
const {addEvent,setEventObj,EventObj,handleAdd} = useContext(EventDataProvider)  
const {Event,EventDate} =EventObj

const myDate = new Date();

  const comdate = `${myDate.getFullYear()}-${String(
    myDate.getMonth() + 1
  ).padStart(2, "0")}-${String(myDate.getDate()).padStart(2, "0")}`;




  return (
    <>
    <div className="row mt-4">
<div className="col-md-5">
  <input 
  type="text"
  className="form-control"  
  name="Event" 
  value={Event}
  onChange={(e)=> setEventObj({...EventObj, [e.target.name]: e.target.value})}
  />
  </div>
<div className="col-md-5">
  <input type="date"
  className="form-control" 
  name="EventDate" 
  value={EventDate}
  onChange={(e)=> setEventObj({...EventObj, [e.target.name]: e.target.value})}
  />
  </div>
<div className="col-md-2"><button className="btn btn-success w-100" onClick={handleAdd}>Add</button></div>

    </div>
    </>
  )
}

export default EventAdd