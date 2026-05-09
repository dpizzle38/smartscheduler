
import React from 'react'
import { useState } from 'react';

export default function App(){
  const[tasks, setTasks]= useState([{
    id:1, title: "work meeting", type: "work", time: "09:00"},
   {id:2, title: "family dinner", type: "family", time: "18:00"},
   {id:3, title: "Study session", type: "Study", time: "20:00"}  
  
  ])

  const[newTask, setNewTask] = useState("");
  const[time, setTime] = useState("");
  const[type, setType] = useState("work")


  const addTask = () =>{
    if(!newTask || !time) return;
  setTasks([...tasks, {id: Date.now(), title: newTask, time, type},])
  setNewTask("");
  setTime("");
  
  }
  return (
    <div className='min-h-screen bg-gray-100 p-4 '>
        <h1 className='text-2xl mb-4 font-bold text-center'>Smart Scheduler</h1>
        <div className='bg-white p-4 rounded-2xl shadow mb-4'>
          <h2 className='font-semibold mb-2'>Add Task</h2>
          <input className='w-full border p-2 mb-2 rounded' value={newTask} placeholder='Task name'
          onChange={(e)=>setNewTask(e.target.value)}
          />
          <div className='flex gap-2 mb-2'>
            <select className='border p-2 rounded w-1/2'>
              <option>work</option>
              <option>family</option>
              <option>study</option>
            </select>
             <input type="t" />
          </div>
        </div>
    </div>
  )
}


