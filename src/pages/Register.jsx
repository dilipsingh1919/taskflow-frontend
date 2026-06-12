import React from "react";
import api from "../api/axios";
import { useState } from "react";
import {useNavigate } from "react-router-dom";



const Register =()=>{

const [name ,setName]= useState("")
const [email,setEmail]=useState("")
const[password,setPassword]=useState("")
const[error,setError]= useState()
const navigate = useNavigate()

const handleRegister= async()=>{
    try{
         await api.post("/auth/register",{name,email,password})
         navigate("/")
        
    }
    catch(error){
        setError("try again")
    }
}


    return(
        <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md">
  
          <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">
            Register
          </h2>
  
          {error && (
            <p className="text-red-500 text-sm text-center mb-4">{error}</p>
          )}
  
          <div className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button
              onClick={handleRegister}
              className="bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Register
            </button>
          </div>
  
          <p className="text-center text-sm text-gray-500 mt-4">
            Account hai?{" "}
            <a href="/" className="text-blue-600 font-medium hover:underline">
              Login karo
            </a>
          </p>
  
        </div>
      </div>
    )
}
export default Register;