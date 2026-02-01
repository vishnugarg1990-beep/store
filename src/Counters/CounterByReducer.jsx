import React, { useContext } from 'react'
import { ReducerDataProvider } from './ReducerCounter'
 
const CounterByReducer = () => {
      const { state:{method,count}, dispatch } = useContext(ReducerDataProvider)

  return (
  <div className="container">
        <div className="row mt-5 ">
            <div className="col-md-7 mx-auto border p-0"> 
                <h2 className="text-center bg-success text-white py-2">Counter By Reducer</h2>
                <h3 className="text-center py-2 text-danger">Method : {method}</h3>
                <h3 className="countsBox ">Count: <span>{count}</span></h3>
                <div className="text-center mb-4 mt-3">
                    <button className="text-center  bg-danger text-white border-danger py-1" onClick={()=>dispatch({type:"Reset",payload:0})}>Reset</button>
                    <button className="text-center py-1 bg-warning  border-warning mx-2" onClick={()=>dispatch({type:"Decrement",payload:-1})}>Decrement</button>
                    <button className="text-center mr-3 bg-success text-white border-success py-1" onClick={()=>dispatch({type:"Increment",payload:1})}>Increment</button>

                </div>
            </div>
        </div>
    </div>
  )
}

export default CounterByReducer