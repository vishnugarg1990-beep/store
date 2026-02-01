import React, { createContext, useReducer } from 'react'
import CounterByReducer from './CounterByReducer'
export const ReducerDataProvider = createContext()
const initialState = {method:"Default",count:0}

   const reducerCount=(state,action)=>
   {
//  return {method:"Increment",count:20} 
//       console.log(action);
   let updatedState = state

     if(action.type=="Increment") {

     updatedState={...state,method:"increment", count:state.count+action.payload}
      }
    else if(action.type=="Decrement") 
      {
     updatedState={...state,method:"Decrement", count:state.count+action.payload}
     
      }
      else if(action.type=="Reset") 
      {
     updatedState={...state,method:"Reset", count:action.payload}
     
      }
           return updatedState


           
   }


const ReducerCounter = () => {
        const [state, dispatch] = useReducer(reducerCount, initialState)

  return (
    <ReducerDataProvider value={{state, dispatch}}>
     <CounterByReducer/>   
    </ReducerDataProvider>
  )
}

export default ReducerCounter