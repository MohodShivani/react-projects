
import { useState } from 'react'


function App() {
  const [task, setTask] = useState("")
  const [tasks,setTasks] = useState([])

  function addTodo(){
      if(task.trim() !== ""){
        setTasks([...tasks,task])
      }
      setTask("")
  }

  function deleteTodo(index){
    const newTasks = tasks.filter((__,i)=> i !== index)
    setTasks(newTasks)
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
      <h1 className='text-3xl font-bold mb-4'>To Do List</h1>
      <div className='flex gap-2 mb-4'>
        <input type="text" placeholder="Enter Task" value={task} onChange={(e) => setTask(e.target.value)} className="border p-2 rounded w-64" />
        <button onClick={addTodo} className="bg-blue-500 text-white px-4 py-2 rounded">Add</button>
      </div>

      <ul className='w-72'>
        {tasks.map( (task,index) =>
          <li key={index} className='flex justify-between items-center bg-white p-2 mb-2 rounded shadow'>
            {task}
            <button className="text-red-500 hover:underline" onClick={() => deleteTodo(index)}>Delete</button>
          </li>
        )}
        
      </ul>
    </div>
  )
}

export default App
