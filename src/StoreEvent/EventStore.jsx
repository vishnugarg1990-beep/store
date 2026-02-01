import React, { createContext, useState } from 'react'
export const EventDataProvider = createContext();

const EventStore = ({children}) => {
    const [EventList,setEventList]=useState([]);
   const [EventObj,setEventObj] = useState({
  Event:"",
  EventDate:""
})
 
  const DeleteEvent = (id)=>
     {
       let afterDelete=EventList.filter((elm,ind)=> ind!=id);
       setEventList(afterDelete)
     };


const handleAdd = ()=>
{
const myDate = new Date()
const comdate= `${myDate.getFullYear()}-0${myDate.getMonth()+1}-${myDate.getDate()}`
  
if(EventObj.EventDate>=comdate)
{
 setEventList([...EventList,EventObj]);
setEventObj({
  Event:"",
  EventDate:""
}); 
}
else 
{
alert("Don't use Back Date")
}



}

  return (
   <EventDataProvider value={{EventList,DeleteEvent,setEventObj,handleAdd,EventObj}}>
        {children}
    </EventDataProvider>
  )
}

export default EventStore