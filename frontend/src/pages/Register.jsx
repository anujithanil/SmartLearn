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
        <div className="min-h-screen flex flex-col bg-white font-[Inter,_system-ui,_sans-serif]">

    {/* Header */}
    <header className="flex w-full items-center justify-center border-b border-blue-100 bg-white px-6 py-6 sm:px-10">
        <h1 className="text-3xl font-semibold uppercase tracking-[0.3em] text-blue-700">
            SmartLearn
        </h1>
    </header>

    {/* Register Card */}
    <div className="flex flex-1 items-center justify-center px-4 py-8">
        <div className="w-full max-w-md rounded-[28px] border border-blue-100 bg-white p-8 shadow-[0_24px_60px_-28px_rgba(37,99,235,0.3)]">

            <div className="mb-8 text-center">
                <h2 className="text-3xl font-semibold tracking-tight text-slate-900">
                    Create Account
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                    Join SmartLearn and start learning today.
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
                        placeholder="Choose a username"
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
                        placeholder="Create a password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-700 shadow-sm transition placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:shadow-[0_0_0_3px_rgba(59,130,246,0.12)]"
                    />
                </div>

                <button
                    onClick={handleRegister}
                    className="w-full rounded-xl bg-blue-600 py-3.5 font-semibold text-white shadow-[0_10px_20px_-10px_rgba(37,99,235,0.45)] transition-all duration-200 hover:bg-blue-700 hover:shadow-[0_12px_24px_-10px_rgba(37,99,235,0.55)] active:scale-[0.98]"
                >
                    Register
                </button>

            </div>

            <div className="mt-6 text-center text-sm text-slate-500">
                Already have an account?{" "}
                <Link
                    to="/"
                    className="font-semibold text-blue-600 underline-offset-2 transition-colors hover:text-blue-700 hover:underline"
                >
                    Login
                </Link>
            </div>

        </div>
    </div>
</div>
    );
}   
export default Register   