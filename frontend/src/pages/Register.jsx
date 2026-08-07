import {useState} from "react"
import {Link, useNavigate } from "react-router-dom";
import api from "../axios";

function Register() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleRegister = async () => {
        try {
            const response = await api.post("auth/register", { username, password });
            if (response.data.success) {
                navigate("/");
            }
            else{
                alert(response.data.message)
            }
        } catch (error) {
            console.error("Error registering:", error);
        }
    };

    return (
        <div className="flex min-h-screen flex-col bg-[linear-gradient(135deg,_#f4fbfe_0%,_#e8f7fb_100%)]">
            <header className="flex w-full items-center justify-center border-b border-[#B0EDF9] bg-white/80 px-6 py-6 sm:px-10">
                <h1 className="text-3xl font-semibold uppercase tracking-[0.3em] text-[#04344C]">
                    SmartLearn
                </h1>
            </header>

            <div className="flex flex-1 items-center justify-center px-4 py-8">
                <div className="w-full max-w-md rounded-[32px] border border-[#B0EDF9]/80 bg-white/90 p-8 shadow-[0_24px_70px_-30px_rgba(4,52,76,0.35)] backdrop-blur-sm">
                    <div className="mb-8 text-center">
                        <h2 className="text-3xl font-semibold tracking-tight text-[#04344C]">
                            Create Account
                        </h2>
                        <p className="mt-2 text-sm text-[#5b8092]">
                            Join SmartLearn and start learning today.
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
                                placeholder="Choose a username"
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
                                placeholder="Create a password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full rounded-xl border border-[#B0EDF9] bg-[#f7fcfe] px-4 py-3.5 text-[#04344C] shadow-sm transition placeholder:text-[#7ea0ad] focus:border-[#04344C] focus:outline-none focus:ring-2 focus:ring-[#B0EDF9]"
                            />
                        </div>

                        <button
                            onClick={handleRegister}
                            className="w-full rounded-xl bg-[#04344C] py-3.5 font-semibold text-white shadow-[0_10px_24px_-12px_rgba(4,52,76,0.45)] transition-all duration-200 hover:bg-[#0a5876] active:scale-[0.98]"
                        >
                            Register
                        </button>
                    </div>

                    <div className="mt-6 text-center text-sm text-[#5b8092]">
                        Already have an account?{" "}
                        <Link to="/" className="font-semibold text-[#04344C] underline-offset-2 transition-colors hover:text-[#0a5876] hover:underline">
                            Login
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}   
export default Register   