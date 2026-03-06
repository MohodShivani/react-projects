import { useEffect,useState } from 'react'
import './index.css'

function App() {
  const [city, setCity] = useState("Pune")
  const [weather,setWeather] = useState(null)
   const [query, setQuery] = useState("") 
  const [error,setError] = useState(null)

  const API_KEY = '227034bc4b01eca7d4446657264691bf'

  useEffect(() => {
  if (!city) return; 
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`)
    
    .then((res)=>{
      if(!res.ok) throw new Error("City not found")
      return res.json()
    })
    
    .then((data)=>{
      setWeather(data)
      setError(null)
    })
    
    .catch((err)=>{
       setWeather(null)
       setError(err.message)
    })
  },[city])

  const handleSearch = () => {
    if (query.trim() !== "") {
      setCity(query.trim())
      setQuery("")   // clear input
    }
  }

  return (
    <div className='min-h-screen flex flex-col items-center justify-center bg-blue-100 p-6'>
      <h1 className="text-3xl font-bold mb-6">Weather App</h1>

      <div>
        <input 
          type="text"
          value={query} 
          placeholder='Enter city name'
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          className='border-2 p-2 mr-4 rounded-lg w-64'
        />

        <button onClick={handleSearch} className='bg-blue-500 text-white px-4 py-2 rounded'>Search</button>
      </div>

      {error && <p className='text-red-500'>{error}</p>}
      {weather && (
        <div className='bg-white  p-6 mt-4 rounded shadow w-72 text-center'>
          <h2 className="text-2xl font-semibold mb-2">{weather.name}</h2>
          <p className='text-3xl font-bold'>{weather.main.temp}</p>
          <p className='text-md font-semibold capitalize'>{weather.weather[0].description}</p>
        </div>
      )}
    </div>
  )
}

export default App
