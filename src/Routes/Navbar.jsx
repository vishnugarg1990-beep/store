import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <>
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
  <div className="container">
    
    <Link className="navbar-brand" to="/">
      Navbar
    </Link>
    <button
      className="navbar-toggler"
      type="button"
      data-toggle="collapse"
      data-target="#navbarSupportedContent"
      aria-controls="navbarSupportedContent"
      aria-expanded="false"
      aria-label="Toggle navigation"
    >
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse justify-content-end" id="navbarSupportedContent">
      <ul className="navbar-nav ml-auto">
        <li className="nav-item active">
          <Link className="nav-link" to="/">
            Home 
          </Link>
        </li>
        
        <li className="nav-item">
          <Link className="nav-link" to="/event">
          Event
          </Link>
        </li>

         <li className="nav-item">
          <Link className="nav-link" to="/reducer">
          Event By Reducer
          </Link>
        </li>
      
 <li className="nav-item">
          <Link className="nav-link" to="/context">
          Event By Context
          </Link>
        </li>
      

      
      
      
        <li className="nav-item">
          <Link className="nav-link" to="/counter">
           Counter
          </Link>
        </li>
      

        <li className="nav-item">
          <Link className="nav-link" to="/counter-reducer">
           Counter By Reducer
          </Link>
        </li>
      
      
        <li className="nav-item">
          <Link className="nav-link" to="/store">
          Store
          </Link>
        </li>
      

      
        <li className="nav-item">
          <Link className="nav-link" to="/counter">
           Counter
          </Link>
        </li>
      
      </ul>
    </div>
  </div>
</nav>
   
    </>
  )
}

export default Navbar