import React from 'react'
import './Spinner.css'

function Spinner() {
  return (
    <div className='flex flex-col  items-center mt-48'>
      <div className='spinner'></div>
      <div>Loading.....</div>
    </div>
  )
}

export default Spinner