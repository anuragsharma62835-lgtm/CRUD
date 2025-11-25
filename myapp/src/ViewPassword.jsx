import React from 'react'
import {  useLocation } from 'react-router-dom'

const ViewPassword = () => {
  const location = useLocation();
  const item = location.state.item;  
  
    if (!item) {
    return <h2>No data found.</h2>;
  }

  return (
    <div>
      <h2>name: {item.name}</h2>
      <h2>password: {item.password}</h2>
    </div>
  )
}

export default ViewPassword

