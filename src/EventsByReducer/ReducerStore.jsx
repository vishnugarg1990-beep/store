import React, { createContext, useReducer } from 'react' 
export const DataProviderReducer = createContext();

let initialState = {
  EventList:[
    {
    Event:"Go to ATM",
    EventDate:"05/05/2025"
    },

  ],

EventDetail:{
  Event:"",
  EventDate:""
},

EventEmpty:{
  Event:"",
  EventDate:""
},


};


const reducerFun=(state,action)=>
{
 let updatedState=state
  if(action.type=="inpVal")
  {
 updatedState={...state,EventDetail:{...state.EventDetail,...action.payload}}
  }
  else if(action.type=="addEvent")
  {
 updatedState={...state,EventList:[...state.EventList,action.payload],EventDetail:state.EventEmpty}

  }
  else if(action.type=="deleteEvent")
  {
    let afterFilter=  state.EventList.filter((elm,ind)=> ind!=action.payload)
 updatedState={...state,EventList:afterFilter}

  }
  
return updatedState
 
}


const ReducerStore = ({children}) => {
     const [state,dispatch]=useReducer(reducerFun,initialState)
 const handleEvent =(obj)=>
  {
dispatch({type:"inpVal",payload:obj})
  }
  const handleAdd = ()=>
  {
    dispatch({type:"addEvent",payload:state.EventDetail})
  }

  const handleDelete=(id)=>
  {
dispatch({type:"deleteEvent",payload:id})
  }


  return (
    <DataProviderReducer  value={{ state, handleEvent, handleAdd, handleDelete }}>  
        {children}
    </DataProviderReducer>
  )
}

export default ReducerStore 