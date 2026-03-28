import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { ShopContext } from "../context/ShopContext";

const Login = () => {
    const { setToken } = useContext(ShopContext);
    const [state, setState] = React.useState("login")
    const navigate = useNavigate();
    const [formData, setFormData] = React.useState({
        name: '',
        email: '',
        password: ''
    })

    const handleSubmit = async (e) => {
        e.preventDefault()
        
        // Simulating an API call
        if (state === "login") {
            const mockToken = "fake-jwt-token";
            setToken(mockToken);
            localStorage.setItem('token', mockToken);
            toast.success(`Welcome back, ${formData.email}!`);
        } else {
            const mockToken = "fake-jwt-token";
            setToken(mockToken);
            localStorage.setItem('token', mockToken);
            toast.success("Account created successfully!");
        }
        
        // Redirect to home after a small delay
        setTimeout(() => {
            navigate('/');
        }, 1000);
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    return (
        <div className="flex items-center justify-center min-h-[80vh] px-4 py-20 bg-gray-50/50">
            <div className="w-full max-w-[420px] bg-white rounded-3xl shadow-xl p-8 sm:p-10 border border-gray-100">
                
                <div className="text-center mb-10">
                    <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
                        {state === "login" ? "Welcome Back" : "Create Account"}
                    </h1>
                    <p className="text-gray-500 text-sm mt-3 font-medium">
                        {state === "login" ? "Enter your details to access your account" : "Join us to start shopping for fresh groceries"}
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    {state !== "login" && (
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Full Name</label>
                            <div className="flex items-center w-full bg-gray-50 border border-gray-200 h-14 rounded-2xl overflow-hidden px-5 gap-3 focus-within:ring-2 focus-within:ring-green-500/20 focus-within:border-green-500 transition-all">
                                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                                <input type="text" name="name" placeholder="John Doe" className="w-full bg-transparent border-none outline-none text-gray-700 font-medium placeholder:text-gray-300" value={formData.name} onChange={handleChange} required />
                            </div>
                        </div>
                    )}

                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Email Address</label>
                        <div className="flex items-center w-full bg-gray-50 border border-gray-200 h-14 rounded-2xl overflow-hidden px-5 gap-3 focus-within:ring-2 focus-within:ring-green-500/20 focus-within:border-green-500 transition-all">
                            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                            <input type="email" name="email" placeholder="email@example.com" className="w-full bg-transparent border-none outline-none text-gray-700 font-medium placeholder:text-gray-300" value={formData.email} onChange={handleChange} required />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <div className="flex justify-between items-center ml-1">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Password</label>
                            <button type="button" className="text-xs font-bold text-green-600 hover:text-green-700">Forgot?</button>
                        </div>
                        <div className="flex items-center w-full bg-gray-50 border border-gray-200 h-14 rounded-2xl overflow-hidden px-5 gap-3 focus-within:ring-2 focus-within:ring-green-500/20 focus-within:border-green-500 transition-all">
                            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 118 0v4H7z"></path></svg>
                            <input type="password" name="password" placeholder="••••••••" className="w-full bg-transparent border-none outline-none text-gray-700 font-medium placeholder:text-gray-300" value={formData.password} onChange={handleChange} required />
                        </div>
                    </div>

                    <button type="submit" className="w-full h-14 mt-4 rounded-2xl text-white bg-green-600 hover:bg-green-700 font-bold transition-all shadow-lg shadow-green-200 hover:shadow-xl hover:shadow-green-300 active:scale-[0.98]">
                        {state === "login" ? "Sign In" : "Create Account"}
                    </button>
                </form>

                <div className="mt-10 pt-6 border-t border-gray-100 text-center">
                    <p className="text-gray-500 text-sm font-medium">
                        {state === "login" ? "New to Grocers?" : "Already have an account?"} 
                        <button 
                            onClick={() => setState(prev => prev === "login" ? "register" : "login")} 
                            className="ml-2 text-green-600 font-bold hover:underline"
                        >
                            {state === "login" ? "Create an account" : "Sign in now"}
                        </button>
                    </p>
                </div>
            </div>
        </div>
    )
}
export default Login;
