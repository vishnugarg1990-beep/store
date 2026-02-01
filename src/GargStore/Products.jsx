import React from 'react'

const Products = ({elm:{title,category,description,image,price}}) => {
  return (
    <div className="col-md-6 "> 
   <div className="card px-2 py-3 mb-3">
   <div className="row align-items-center m-0"> 
    <div className="col-md-8"> 
       <h5 className='catText'> Cat : {category} </h5>
        <h2 className="prTitle">{title}</h2> 
        
        <h3 className="mb-2 text-primary">Rs.{price}</h3> 
        <p className="card-text1">{description}</p> 
        <a href="#" className="btn btn-primary mt-2 text-uppercase mb-2">Continue reading </a>
 </div> 
 <div className="col-md-4">
<img src={image} alt="" className='w-100'/>
 </div>
  </div>
   </div>
   </div>
  )
}

export default Products