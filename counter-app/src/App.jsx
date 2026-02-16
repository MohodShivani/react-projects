import { useState } from 'react'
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
    <div id="counter">
      <p>Count is:{count}</p>
      <button onClick={increament}>Increament</button>
      <button onClick={decreament}>Decreament</button>
    </div>
    
  )
}

export default App
