import React, { useContext } from 'react'
import { DataProviderReducer } from './ReducerStore'

const ReducerWhile = ({elm:{Event,EventDate},ind}) => {
   const {handleDelete}=useContext(DataProviderReducer)
  return (
   <div className="row border-top m-0 py-2">
   <div className="col-md-5">{Event}</div>
   <div className="col-md-5">{EventDate}</div>
   <div className="col-md-2"><p className='text-right mb-0'><button className='border-danger bg-danger text-white px-3'  onClick={()=>handleDelete(ind)}>Delete</button></p></div>
</div> 
 
 
  )
}

export default ReducerWhile