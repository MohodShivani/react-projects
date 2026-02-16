import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [seconds, setSeconds] = useState(0)

  useEffect(()=>{
    const interval = setInterval(()=>{
        setSeconds(prev=>prev+1)
    },1000)

    return () => clearInterval(interval);

  }, [])

  

  return (
    <>
      <div class="timer">Timer : {seconds}</div>
      
    </>
  )
}

export default App
