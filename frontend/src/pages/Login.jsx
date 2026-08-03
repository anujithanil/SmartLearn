import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../axios";
function Login() {
    
    const[username,setUsername]=useState("")
    const[password,setPassword]=useState("")
    const navigate = useNavigate();

    const handleLogin=async()=>{
        try{
            const response=await api.post("auth/login",{username,password})
            if(response.data.success){
                localStorage.setItem("token",response.data.token)
                localStorage.setItem("user_id",response.data.user_id)
                navigate("/dashboard")
            }
            else{
                alert(response.data.message)
            }
        }catch(error){
            console.error("Error logging in:", error);
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-white px-4 py-8 font-[Inter,_system-ui,_sans-serif]">
            
    <div className="w-full max-w-md rounded-[28px] border border-blue-100 bg-white p-8 shadow-[0_24px_60px_-28px_rgba(37,99,235,0.3)]">
        <div className="text-center mb-8">
            <div className="mb-4 inline-flex items-center rounded-full border border-blue-100 bg-blue-50 px-3.5 py-1.5">
                <span className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-700">SmartLearn</span>
            </div>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
                Welcome Back
            </h1>
            <p className="mt-2 text-sm text-slate-500">
                Login to continue your journey
            </p>
        </div>

        <div className="space-y-5">
            <div>
                <label
                    htmlFor="username"
                    className="mb-2 block text-sm font-medium text-slate-700"
                >
                    Username
                </label>
                <input
                    type="text"
                    id="username"
                    placeholder="Enter your username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-700 shadow-sm transition placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:shadow-[0_0_0_3px_rgba(59,130,246,0.12)]"
                />
            </div>

            <div>
                <label
                    htmlFor="password"
                    className="mb-2 block text-sm font-medium text-slate-700"
                >
                    Password
                </label>
                <input
                    type="password"
                    id="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-700 shadow-sm transition placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:shadow-[0_0_0_3px_rgba(59,130,246,0.12)]"
                />
            </div>

            <button
                onClick={handleLogin}
                className="w-full rounded-xl bg-blue-600 py-3.5 font-semibold text-white shadow-[0_10px_20px_-10px_rgba(37,99,235,0.45)] transition-all duration-200 hover:bg-blue-700 hover:shadow-[0_12px_24px_-10px_rgba(37,99,235,0.55)] active:scale-[0.98]"
            >
                Login
            </button>
        </div>

        <div className="mt-6 text-center text-sm text-slate-500">
            Don't have an account?{" "}
            <Link
                to="/register"
                className="font-semibold text-blue-600 underline-offset-2 transition-colors hover:text-blue-700 hover:underline"
            >
                Register
            </Link>
        </div>
    </div>
</div>
    );
}
export default Login