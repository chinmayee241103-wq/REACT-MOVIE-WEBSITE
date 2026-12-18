import React from 'react'

const Test = () => {
  return (
    <div>
      <div>
         Test 
      </div>
      <p>this is my api key {process.env.REACT_APP_SECRET_KEY} </p>
    </div>
  )
}

export default Test
