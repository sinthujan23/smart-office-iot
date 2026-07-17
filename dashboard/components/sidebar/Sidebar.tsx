"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, History, LogOut, Cpu } from "lucide-react";

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "History", href: "/history", icon: History },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="flex h-full w-64 flex-col bg-[#090d16]/95 backdrop-blur-xl border-r border-white/5 text-slate-200 z-10">
      {/* Brand Header */}
      <div className="flex h-16 items-center px-6 border-b border-white/5 gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-tr from-blue-600 to-teal-400 text-white shadow-lg shadow-blue-500/20 animate-float-slow">
          <Cpu className="h-5 w-5" />
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-bold tracking-wider uppercase text-white leading-none">SmartOffice</span>
          <span className="text-[10px] text-teal-405 font-semibold tracking-widest uppercase">IoT Platform</span>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto py-6">
        <nav className="space-y-1.5 px-4">
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`group flex items-center rounded-xl px-4 py-3 text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-to-r from-blue-500/15 to-transparent text-blue-400 border-l-2 border-blue-500 shadow-[inset_0_0_12px_rgba(59,130,246,0.08)]"
                    : "text-slate-400 hover:bg-white/5 hover:text-slate-100"
                }`}
              >
                <item.icon
                  className={`mr-3.5 h-5 w-5 flex-shrink-0 transition-transform duration-300 group-hover:scale-110 ${
                    isActive ? "text-blue-400 glow-blue" : "text-slate-400 group-hover:text-slate-200"
                  }`}
                />
                <span className="tracking-wide">{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Logout Footer */}
      <div className="border-t border-white/5 p-4">
        <Link
          href="/login"
          onClick={() => localStorage.removeItem("isLoggedIn")}
          className="group flex items-center rounded-xl px-4 py-3 text-sm font-medium text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-all duration-300"
        >
          <LogOut className="mr-3.5 h-5 w-5 flex-shrink-0 text-slate-400 group-hover:text-red-400 transition-transform group-hover:translate-x-0.5" />
          <span className="tracking-wide">Sign Out</span>
        </Link>
      </div>
    </div>
  );
}
