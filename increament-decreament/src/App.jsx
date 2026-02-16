import React, { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  function increament(){
    setCount(count+1)
  }

  function decreament(){
    setCount(count-1)
  }

  return (
      <div className='container'>
        <h1 className='title'>Counter : {count}</h1>
        <button className='btn' onClick={increament}>Increament</button>
        <button className='btn' onClick={decreament}>Decreament</button>
      </div>
      
  
  )
}

export default App
