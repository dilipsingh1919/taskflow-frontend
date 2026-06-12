import React, { useState,useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

const  Dashboard = ()=>{

    const{user,logout}= useAuth()
    const navigate = useNavigate()
    const[tasks,setTasks]=useState([])
    const[title,setTitle]=useState("")
    const [description ,setdescription]= useState("")

    useEffect(()=>{
        fetchTask()
    },[])

    const fetchTask= async ()=>{
        try{
        const res= await api.get("/tasks")
        setTasks(res.data)
    } 
    catch(err){
        console.log(err)
    }
}

const creatTask= async()=>{
    try{
        await api.post("/tasks",{title,description})
        setTitle("")
        setdescription("")
        fetchTask()
    }
    catch(err){
        console.log(err)
    }
}

const updateStauts = async(id,status)=>{
    try{
        await api.put(`/tasks/${id}/status?status=${status}`)
        fetchTask()
    }
    catch(err){
        console.log(err)
    }
}
const deleteTask =async (id)=>{
    try{
        await api.delete(`/tasks/${id}`)
        fetchTask()

    }catch(err){
        console.log(err)
    }
}


    const handlelogout= ()=>{
        logout()
        navigate("/")
    }
    return(
        <div className="min-h-screen bg-gray-100 p-6">
        <div className="max-w-3xl mx-auto">

          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-blue-600">
              Welcome, {user?.name}!
            </h2>
            <button
              onClick={handlelogout}
              className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
            >
              Logout
            </button>
          </div>
  
        
          <div className="bg-white p-4 rounded-2xl shadow mb-6">
            <h3 className="text-lg font-semibold mb-3">Nayi Task Banao</h3>
            <input
              type="text"
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="border rounded-lg px-4 py-2 w-full mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <input
              type="text"
              placeholder="Description"
              value={description}
              onChange={(e) =>setdescription(e.target.value)}
              className="border rounded-lg px-4 py-2 w-full mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button
              onClick={creatTask}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
            >
              Add Task
            </button>
          </div>
  
    
     <div className="flex flex-col gap-3">
  {tasks.map((task) => (
    <div key={task.id} className="bg-white p-4 rounded-2xl shadow flex justify-between items-center">
      <div>
        <h4 className="font-semibold">{task.title}</h4>
        <p className="text-gray-500 text-sm">{task.description}</p>
      </div>
      <div className="flex flex-col items-end gap-2">
        <span className={`text-sm px-3 py-1 rounded-full font-medium
          ${task.status === "TODO" ? "bg-yellow-100 text-yellow-700" : ""}
          ${task.status === "IN_PROGRESS" ? "bg-blue-100 text-blue-700" : ""}
          ${task.status === "DONE" ? "bg-green-100 text-green-700" : ""}
        `}>
          {task.status}
        </span>
        <div className="flex gap-2">
          <select
            value={task.status || "TODO"}
            onChange={(e) => updateStauts(task.id, e.target.value)}
            className="text-sm border rounded-lg px-2 py-1"
          >
            <option value="TODO">TODO</option>
            <option value="IN_PROGRESS">IN PROGRESS</option>
            <option value="DONE">DONE</option>
          </select>
          <button
            onClick={() => deleteTask(task.id)}
            className="bg-red-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-red-600"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
    
  ))}
  </div>
  </div>
  </div>
    )
}
  
export default Dashboard;