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
        <div className="flex min-h-screen items-center justify-center bg-[linear-gradient(135deg,_#f4fbfe_0%,_#e8f7fb_100%)] px-4 py-8">
            <div className="w-full max-w-md rounded-[32px] border border-[#B0EDF9]/80 bg-white/90 p-8 shadow-[0_24px_70px_-30px_rgba(4,52,76,0.35)] backdrop-blur-sm">
                <div className="mb-8 text-center">
                    <div className="mb-4 inline-flex items-center rounded-full border border-[#B0EDF9] bg-[#f2fcff] px-3.5 py-1.5">
                        <span className="text-sm font-semibold uppercase tracking-[0.25em] text-[#04344C]">SmartLearn</span>
                    </div>
                    <h1 className="text-3xl font-semibold tracking-tight text-[#04344C]">
                        Welcome Back
                    </h1>
                    <p className="mt-2 text-sm text-[#5b8092]">
                        Login to continue your journey
                    </p>
                </div>

                <div className="space-y-5">
                    <div>
                        <label htmlFor="username" className="mb-2 block text-sm font-medium text-[#04344C]">
                            Username
                        </label>
                        <input
                            type="text"
                            id="username"
                            placeholder="Enter your username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="w-full rounded-xl border border-[#B0EDF9] bg-[#f7fcfe] px-4 py-3.5 text-[#04344C] shadow-sm transition placeholder:text-[#7ea0ad] focus:border-[#04344C] focus:outline-none focus:ring-2 focus:ring-[#B0EDF9]"
                        />
                    </div>

                    <div>
                        <label htmlFor="password" className="mb-2 block text-sm font-medium text-[#04344C]">
                            Password
                        </label>
                        <input
                            type="password"
                            id="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full rounded-xl border border-[#B0EDF9] bg-[#f7fcfe] px-4 py-3.5 text-[#04344C] shadow-sm transition placeholder:text-[#7ea0ad] focus:border-[#04344C] focus:outline-none focus:ring-2 focus:ring-[#B0EDF9]"
                        />
                    </div>

                    <button
                        onClick={handleLogin}
                        className="w-full rounded-xl bg-[#04344C] py-3.5 font-semibold text-white shadow-[0_10px_24px_-12px_rgba(4,52,76,0.45)] transition-all duration-200 hover:bg-[#0a5876] active:scale-[0.98]"
                    >
                        Login
                    </button>
                </div>

                <div className="mt-6 text-center text-sm text-[#5b8092]">
                    Don't have an account?{" "}
                    <Link to="/register" className="font-semibold text-[#04344C] underline-offset-2 transition-colors hover:text-[#0a5876] hover:underline">
                        Register
                    </Link>
                </div>
            </div>
        </div>
    );
}
export default Login