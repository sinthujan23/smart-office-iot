"use client";

import { Calendar } from "lucide-react";

export default function Navbar() {
  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <header className="relative flex h-16 w-full items-center justify-between border-b border-slate-200/60 bg-white/30 backdrop-blur-md px-8 z-30 text-slate-800">
      <div className="flex items-center gap-2">
        <h1 className="text-lg font-bold tracking-wide bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
          Command Center
        </h1>
        <span className="hidden sm:inline-flex items-center rounded-full bg-blue-500/10 px-2 py-0.5 text-xs font-semibold text-blue-600 border border-blue-500/20">
          Live Feed
        </span>
      </div>

      <div className="flex items-center space-x-5">
        {/* Date Display */}
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 bg-slate-100 border border-slate-200/40 rounded-lg px-3 py-1.5">
          <Calendar className="h-3.5 w-3.5 text-teal-600" />
          <span>{currentDate}</span>
        </div>

        {/* User Badge */}
        <div className="flex items-center gap-3 pl-2 border-l border-slate-200">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-md font-bold text-sm">
            AD
          </div>
          <div className="hidden md:flex flex-col">
            <span className="text-xs font-bold text-slate-900 leading-tight">Admin User</span>
            <span className="text-[10px] text-teal-600 font-bold uppercase tracking-wider">Manager</span>
          </div>
        </div>
      </div>
    </header>
  );
}
