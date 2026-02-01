import React from 'react'

const Footer = ({elm:{count,countText}}) => {
  return (
    <>
        <div className="col-md-4 text-white ">
                <h4>{count}</h4>
                <h3 className='mb-0'>{countText}</h3>
            </div>
       
    </>
  )
}

export default Footer