import React from 'react'
import { Link } from 'react-router-dom'
import Footer from './Footer'

const Navbar = () => {
  return (
    <div>
      <nav>
        <h2 style={{ textAlign: 'center' }}><u>MyApp</u></h2>

        <div style={{ display: 'flex', justifyContent: 'space-between', backgroundColor: 'lightblue', textDecoration: 'none' }}>
          <Link to="/" >signup form</Link>
          <Link to="/home" >Home</Link>
          <Link to="/user" >users</Link>
          <Link to="/login" >login</Link>
        </div>
      </nav>
    </div>
  )
}

export default Navbar
