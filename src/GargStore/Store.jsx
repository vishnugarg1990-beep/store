import React, { useRef, useState } from 'react'
import { data } from './Data.js'
import Products from './Products.jsx'

const Store = () => {
    const [productList, setProductList] = useState(data)
const [inpVal, setInpVal] = useState("")
  const inputVal =useRef("")


      const handleKey= ()=>
      {
 let afterFilter =  data.filter((elm)=>elm.title.toLocaleLowerCase().includes(inputVal.current.value.toLocaleLowerCase())) 
setProductList(afterFilter)
      }

      
const handleSearch = ()=>
{
 
 let afterFilter =  data.filter((elm)=>elm.title.toLocaleLowerCase().includes(inputVal.current.value.toLocaleLowerCase())) 
setProductList(afterFilter)
 
}


  return ( 
<div className='productContainer my-5'>
  <div className="container">

<div className="searchBox d-flex mb-4">

          <input
            type="text"
            className="inpt" 
       value={inpVal}
        onChange={(e)=>setInpVal(e.target.value)}
        ref={inputVal}
          onKeyUp={handleKey}
          />

          <button
            className="btn btn-primary inpt1"
            onClick={handleSearch}
          >
            Search
          </button>
        </div>


    <div className="row">
    {productList.map((elm,ind)=><Products key={ind} elm={elm}/>)}
    </div>
  </div>
  </div>
 
  )
}

export default Store