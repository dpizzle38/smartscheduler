
import React from 'react'

export default function App(){
  const[tasks, setTasks]= useState([{
    id:1, title: "work meeting", type: "work", time: "09:00"},
   {id:2, title: "family dinner", type: "family", time: "18:00"},
   {id:3, title: "Study session", type: "Study", time: "20:00"}  
  
  ])

  const[newTask, setNewTask] = useState("");
  const[time, setTime] = useState("");
  const[type, setType] = useState("work")

  if(!newTask || !time) return ;
    setTasks([...tasks, {id:Date.now(), title:newTask, time, type}]);
    setNewTask("");
    setTime("");
  return (
    <div className='min-h-screen bg-gray-100 p-4 '>
        <h1>Smart Scheduler</h1>
    </div>
  )
}


