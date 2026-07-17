"use client";

import { useState, useEffect, useRef } from "react";
import { 
  Search, 
  Sliders, 
  Zap, 
  AlertTriangle, 
  Clock,
  History
} from "lucide-react";
import { useWorkspace } from "@/context/WorkspaceContext";

export default function HistoryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const { eventLogs, clearLogs } = useWorkspace();
  const feedRef = useRef<HTMLDivElement>(null);

  // Filter event logs
  const filteredLogs = eventLogs.filter(log => {
    const matchesSearch = log.message.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = activeFilter === "all" || log.type === activeFilter;
    return matchesSearch && matchesFilter;
  });

  // Auto-scroll to top when a new event arrives
  useEffect(() => {
    if (feedRef.current) {
      feedRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [eventLogs]);

  const getEventIcon = (type: "sensor" | "control") => {
    switch (type) {
      case "sensor":
        return <Sliders className="h-4 w-4 text-blue-500" />;
      case "control":
        return <Zap className="h-4 w-4 text-emerald-500" />;
    }
  };

  const getBadgeStyle = (type: "sensor" | "control") => {
    switch (type) {
      case "sensor":
        return "bg-blue-500/10 text-blue-550 border-blue-500/20";
      case "control":
        return "bg-emerald-500/10 text-emerald-550 border-emerald-500/20";
    }
  };

  const formatTimestamp = (ts: number) => {
    if (!ts) return "N/A";
    const date = new Date(ts * 1000);
    return date.toLocaleString();
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-white rounded-2xl p-6 border border-slate-200/60 shadow-sm backdrop-blur-xl">
        <div>
          <h2 className="text-2xl font-bold tracking-wide text-slate-900">Event Log History</h2>
          <p className="text-xs text-slate-500 mt-1">Review real-time sensor updates and control system telemetry logs.</p>
        </div>
        <div className="flex items-center gap-3">
          {eventLogs.length > 0 && (
            <button 
              onClick={clearLogs}
              className="px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-rose-600 bg-rose-50 hover:bg-rose-100 border border-rose-100 rounded-xl transition-all duration-300 cursor-pointer"
            >
              Clear Logs
            </button>
          )}
          <div className="flex items-center gap-2 bg-slate-100 border border-slate-200/40 rounded-xl px-4 py-2 text-xs font-semibold text-slate-700">
            <History className="h-4 w-4 text-blue-600" />
            <span>Total: {eventLogs.length} Events</span>
          </div>
        </div>
      </div>

      {/* Filters & Search Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Search Input */}
        <div className="md:col-span-1 relative rounded-xl border border-slate-200 bg-white focus-within:border-blue-500/40 transition-all duration-300">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <Search className="h-4 w-4" />
          </div>
          <input
            type="text"
            placeholder="Search descriptions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="block w-full bg-transparent pl-9 pr-4 py-2.5 text-slate-800 placeholder-slate-400 focus:outline-none text-xs rounded-xl"
          />
        </div>

        {/* Filter Badges */}
        <div className="md:col-span-2 flex flex-wrap items-center gap-2">
          {["all", "sensor", "control"].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 border cursor-pointer ${
                activeFilter === filter
                  ? "bg-blue-500/10 border-blue-500/20 text-blue-650 shadow-sm"
                  : "bg-slate-100 border-transparent text-slate-550 hover:bg-slate-200/60 hover:text-slate-800"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Timeline Output List */}
      <div className="glass-panel rounded-2xl border border-slate-200/60 overflow-hidden shadow-sm">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-sm font-bold tracking-wide text-slate-900">Telemetry Feed</h3>
          <span className="text-[10px] text-slate-400">Updates live from Firebase</span>
        </div>

        <div ref={feedRef} className="p-6 max-h-[600px] overflow-y-auto scrollbar-thin">
          {eventLogs.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-slate-400 gap-2">
              <AlertTriangle className="h-8 w-8 text-slate-350" />
              <p className="text-xs font-semibold">No events recorded yet.</p>
            </div>
          ) : filteredLogs.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-slate-400 gap-2">
              <AlertTriangle className="h-8 w-8 text-slate-350" />
              <p className="text-xs font-semibold">No events matching the active filters/search query.</p>
            </div>
          ) : (
            <div className="relative border-l border-slate-200 ml-3 pl-6 space-y-6">
              {filteredLogs.map((log) => (
                <div key={log.id} className="relative group transition-all duration-300">
                  {/* Timeline bullet dot */}
                  <div className="absolute -left-[35px] top-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-white border border-slate-200 group-hover:border-blue-500/40 transition-colors">
                    {getEventIcon(log.type)}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 bg-white/50 border border-slate-200/40 rounded-xl p-4 hover:bg-white hover:border-slate-250 transition-all duration-300">
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-slate-800">{log.message}</p>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="text-[9px] text-slate-400 font-semibold flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {formatTimestamp(log.timestamp)}
                        </span>
                      </div>
                    </div>

                    <div className="sm:text-right">
                      <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider ${getBadgeStyle(log.type)}`}>
                        {log.type}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
