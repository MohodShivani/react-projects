import  { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [seconds, setSeconds] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(()=>{
    let interval = null

    if(isRunning && !isPaused){
      interval = setInterval(()=>{
        setSeconds(prev => prev+1)
      },1000)
    }else{
      clearInterval(interval)
    }

    return () => clearInterval(interval)
  }, [isRunning , isPaused])


  const startTimer = () =>{
      setIsRunning(true)
      setIsPaused(false)
  }

  const stopTimer = () =>{
    setIsRunning(false)
    setIsPaused(false)
    setSeconds(0)
  }

  const pauseTimer = () =>{
    setIsPaused(true)
  }

  const resumeTimer = () =>{
    setIsPaused(false)
  }

  const formatTime = () =>{
    const mins = Math.floor(seconds/60)
    const secs = seconds % 60

    return `${mins.toString().padStart(2, "0")} : ${secs.toString().padStart(2, "0")}`
  }
    
  
  return (
    <>
      <h1>{formatTime()}</h1>
      
      <div>
        {!isRunning && <button onClick={startTimer}>Start</button>}
        {isRunning && !isPaused && <button onClick={pauseTimer}>Pause</button>}
        {isRunning && isPaused && <button onClick={resumeTimer}>Resume</button>}
        {isRunning && <button onClick={stopTimer}>Stop</button>}
      </div>
    </>
  )
}

export default App
