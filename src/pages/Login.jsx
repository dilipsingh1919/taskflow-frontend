import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../api/axios"

const Login =  () => {
    const [email ,setEmail]= useState("")
    const [password,SetPassword]= useState("")
    const [error,SetError]= useState("")

    const {login}= useAuth()
    const navigate =useNavigate()

    const handleLogin = async () =>{
        try{
            const res = await api.post("/auth/login", {email,password})
            login(res.data.user,res.data.token)
            navigate("/dashboard")
        }
        catch(error){
            SetError("Email ya password galat hai!")
        }

    }





    return(
        <>
     <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md">
        
        <h2 className="text-10xl font-bold text-blue-500">Login</h2>
        {error && <p className="text-red-500 text-sm text-center mb-4" style={{color:"red"}}>{error}</p>}
        <div className="flex flex-col gap-4">
        <input type="email" placeholder="Enter the email " value={email} onChange={(e)=> setEmail(e.target.value)}
        className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400" />
        </div>
        <div className="flex flex-col gap-4">
        <input className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400"type="password" placeholder="Enter  the Password" value={password} onChange={(e)=>SetPassword(e.target.value)} >
        </input>
        
        </div>
        <div className="flex flex-col gap-4">
        <button className=" bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition" onClick={handleLogin}>Login</button>
        </div>
        <p className="text-center text-sm text-gray-500 mt-4">Accoutn nai hai ? <a href="/register">Register </a></p>


      </div>
      </div>
    
        </>
    )
}
export  default Login;