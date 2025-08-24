import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="navbar gradiant">
  <div className="container">
    <Link to='/' className="navbar-brand gradianText" style={{fontSize:'30px'}} >
    <i className="fa-regular fa-calendar-check"></i>
      <span className='mx-2  h2'>TODO</span>
    </Link>
  </div>
</nav>
  )
}
