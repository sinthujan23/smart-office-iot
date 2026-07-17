"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/sidebar/Sidebar";
import Navbar from "@/components/navbar/Navbar";
import { WorkspaceProvider } from "@/context/WorkspaceContext";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn") === "true";
    if (!loggedIn) {
      router.push("/login");
    } else {
      setIsAuthenticated(true);
    }
  }, [router]);

  if (isAuthenticated === null) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center space-y-3 p-6 text-slate-400">
          <span className="text-sm font-semibold tracking-wide animate-pulse">Checking credentials...</span>
        </div>
      </div>
    );
  }

  return (
    <WorkspaceProvider>
      <div className="relative flex h-screen overflow-hidden bg-white text-slate-800 font-sans">
        {/* Dynamic Background Glow Spheres */}
        <div className="absolute top-[-10%] right-[-10%] h-[500px] w-[500px] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-10%] h-[500px] w-[500px] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />
        <div className="absolute top-[40%] left-[30%] h-[300px] w-[300px] rounded-full bg-teal-500/3 blur-[100px] pointer-events-none" />

        {/* Sidebar Navigation */}
        <Sidebar />

        {/* Main Content Area */}
        <div className="relative flex flex-1 flex-col overflow-hidden">
          <Navbar />
          <main className="flex-1 overflow-y-auto p-6 scrollbar-thin">
            <div className="mx-auto max-w-7xl space-y-6">
              {children}
            </div>
          </main>
        </div>
      </div>
    </WorkspaceProvider>
  );
}
