import React, { useState } from 'react'

const Counter = () => {
    let [count,setCount] = useState(20);


    
//   const handleInc = ()=>
//     {

//       setCount(++count) 

 
//     }

    
//   const handleDec = ()=>
//     {

//       setCount(--count) 

 
//     }

// const Reset = ()=>
// {
//   setCount(25)
// }

  return (
 <>
 <div className='wrapper mt-5'>
    <div className='container'>
    <div className='row justify-content-center'>
    <div className='col-md-8'>
    <div className='card p-3'>
     <h1 className="bg-success text-center mb-0 py-1 text-white">Counter APP</h1>
     <h2 className="mt-4 text-center">Count : {count}</h2>
     
     <div className="d-flex gap-2 mt-3 mb-4 justify-content-center">
        
    
     <button className='mr-2 py-2 bg-danger text-white px-4 border-danger' onClick={()=>setCount(0)}>Reset</button>
     <button  className='mr-2 py-2 text-white px-3 border-primary bg-primary rst1' onClick={()=>count>0?setCount(--count):setCount(count)}>Decrement</button>
     <button className='px-3 py-2 bg-success border-success text-white' onClick={()=>count<25?setCount(++count):setCount(count)}>Increment</button>


     </div>


    </div>
    </div>
    </div>
    </div>
    </div>
 </>
  )
}

export default Counter