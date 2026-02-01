import React from 'react'
import First from './First'
import Second from './Second'
import Third from './Third'

const Cards = ({elm:{imgAdd,title,des,type,foot,color}}) => {
  
     
    return (
     <>
       <div className='col-md-4 mb-4'>
              <div class="card">
                
         <First imgAdd={imgAdd} title={title}/>
         <Second title={title} des={des} type={type} color={color}/>
         <Third foot={foot} color={color}/>
    </div>
    </div>
     </>
  )
}

export default Cards