import React from 'react'
import GrandParent from './GrandParent'
import { DataProviders } from './Stores'

const Context = () => {
    let land = "100 Bega";
    let gold = "50 Kg";
    let name = "Vishnu";
  return (
    <DataProviders value={{land,gold,name}}>
    <div className='container my-5'>
    <div className='row justify-content-center'>
    <div className='col-md-6'>
        <GrandParent land={land} gold={gold} name={name}/>
        
    </div>
    </div>
    </div>
    </DataProviders>
  )
}

export default Context