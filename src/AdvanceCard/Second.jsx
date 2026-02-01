import React from 'react'

const Second = ({title,des,type}) => {
  return (
    <>
    <div class="card-body">
    <h5 class="card-title text-center text-danger">{type}</h5>
    <h2 class="card-title text-center text-success">{title}</h2>
    <p class="card-text text-center">{des}</p>
  </div>
    </>
  )
}

export default Second