import React from 'react'
import Navbar from './Navbar'
import { Outlet } from 'react-router-dom'

const MainPage = () => {
  return (
    
<>
        <Navbar/>
        <div className='container'>
<Outlet/>

    </div>
    </>
  )
}

export default MainPage