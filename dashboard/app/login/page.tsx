"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Zap, Eye, EyeOff, Lock, Mail, ChevronRight, AlertCircle } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    // Validate admin credentials
    if (email.toLowerCase() === "admin@smartoffice.com" && password === "admin1234") {
      localStorage.setItem("isLoggedIn", "true");
      router.push("/");
    } else {
      setErrorMsg("Invalid security email or access key.");
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-[#f8fafc] px-4 py-12 overflow-hidden font-sans">
      
      {/* Background Decorative Mesh & Glows */}
      <div className="absolute top-[20%] left-[20%] h-[350px] w-[350px] rounded-full bg-blue-500/5 blur-[90px] pointer-events-none animate-float-slow" />
      <div className="absolute bottom-[20%] right-[20%] h-[400px] w-[400px] rounded-full bg-teal-500/5 blur-[100px] pointer-events-none animate-pulse" />

      {/* Glassmorphic Form Card */}
      <div className="relative w-full max-w-md space-y-6 bg-white/70 backdrop-blur-xl p-8 sm:p-10 rounded-3xl border border-slate-200/60 shadow-xl shadow-slate-200/50 z-10">
        
        {/* Header Branding */}
        <div className="flex flex-col items-center justify-center text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-tr from-blue-600 to-teal-400 text-white shadow-md shadow-blue-500/10 mb-4 animate-float-slow">
            <Zap className="h-7 w-7 text-white fill-white/10" />
          </div>
          <h2 className="text-2xl font-black tracking-wide text-slate-900">
            Access Command Platform
          </h2>
          <p className="mt-2 text-xs text-slate-500 font-semibold max-w-[280px]">
            Authenticate your token credentials to monitor and regulate the workspace.
          </p>
        </div>

        {/* Error Alert Box */}
        {errorMsg && (
          <div className="flex items-center gap-2 rounded-xl bg-rose-50 border border-rose-100/80 p-3.5 text-xs text-rose-600 transition-all duration-300">
            <AlertCircle className="h-4.5 w-4.5 flex-shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Form Controls */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-4">
            
            {/* Email Field */}
            <div className="relative">
              <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500 ml-1">
                Security Email
              </label>
              <div className="mt-1 relative rounded-xl border border-slate-200 bg-slate-50 focus-within:border-blue-500/40 transition-all duration-300">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Mail className="h-4 w-4" />
                </div>
                <input
                  id="email-address"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full bg-transparent pl-10 pr-4 py-3 text-slate-800 placeholder-slate-400 focus:outline-none text-sm rounded-xl"
                  placeholder="name@company.com"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="relative">
              <div className="flex justify-between items-center ml-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Access Key
                </label>
              </div>
              <div className="mt-1 relative rounded-xl border border-slate-200 bg-slate-50 focus-within:border-blue-500/40 transition-all duration-300">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Lock className="h-4 w-4" />
                </div>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full bg-transparent pl-10 pr-10 py-3 text-slate-800 placeholder-slate-400 focus:outline-none text-sm rounded-xl"
                  placeholder="••••••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-650"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

          </div>

          {/* Remember me & Forget Key */}
          <div className="flex items-center justify-between text-xs px-1">
            <label className="flex items-center gap-2 cursor-pointer text-slate-500 hover:text-slate-800">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 rounded border-slate-200 bg-slate-50 text-blue-600 focus:ring-0 focus:ring-offset-0"
              />
              <span>Retain Session</span>
            </label>
            <a href="#" className="font-semibold text-blue-600 hover:text-blue-500 transition-colors">
              Recover Credentials?
            </a>
          </div>

          {/* Submit Action */}
          <div className="pt-2">
            <button 
              type="submit"
              className="group relative flex w-full justify-center items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 py-3 text-sm font-bold text-white shadow-md shadow-blue-500/10 hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 cursor-pointer"
            >
              <span>Initialize Command</span>
              <ChevronRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </form>

        <div className="text-[10px] text-center text-slate-450 border-t border-slate-100 pt-4 leading-normal">
          Demo Access: <span className="font-semibold text-slate-700">admin@smartoffice.com</span> / <span className="font-semibold text-slate-700">admin1234</span>
        </div>

      </div>
    </div>
  );
}
