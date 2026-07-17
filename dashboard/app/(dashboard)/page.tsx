"use client";

import { useWorkspace } from "@/context/WorkspaceContext";
import { 
  Thermometer, 
  Activity, 
  Lightbulb, 
  Fan, 
  Zap, 
  Clock, 
  AlertTriangle, 
  Loader2, 
  Cpu,
  Droplets,
  ShieldCheck,
  ShieldAlert
} from "lucide-react";
import TemperatureChart from "@/components/charts/TemperatureChart";
import EnergyChart from "@/components/charts/EnergyChart";

export default function Dashboard() {
  const { data, loading, error, control, updateControl } = useWorkspace();

  const empty = !loading && !error && !data;

  if (loading) {
    return (
      <div className="flex h-[80vh] items-center justify-center">
        <div className="flex flex-col items-center space-y-4 p-8 rounded-2xl glass-panel text-slate-500 border border-slate-200/50 shadow-lg">
          <Loader2 className="h-10 w-10 animate-spin text-blue-600" />
          <p className="text-sm font-semibold tracking-wide">Syncing with Smart Office Platform...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-[80vh] items-center justify-center">
        <div className="flex flex-col items-center space-y-4 rounded-2xl bg-red-50 p-8 text-center shadow-lg border border-red-200 max-w-md">
          <AlertTriangle className="h-12 w-12 text-red-600 animate-bounce" />
          <div>
            <h3 className="text-lg font-bold text-red-800">Connection Error</h3>
            <p className="mt-2 text-sm text-red-600/80">{error.message || "Failed to establish real-time socket connection."}</p>
          </div>
        </div>
      </div>
    );
  }

  if (empty || !data) {
    return (
      <div className="flex h-[80vh] items-center justify-center">
        <div className="flex flex-col items-center space-y-4 rounded-2xl bg-amber-50 p-8 text-center shadow-lg border border-amber-200 max-w-md">
          <AlertTriangle className="h-12 w-12 text-amber-600 animate-pulse" />
          <div>
            <h3 className="text-lg font-bold text-amber-800">Database Empty</h3>
            <p className="mt-2 text-sm text-amber-600/80">Waiting for micro-controller transmission payload from ESP32...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 pb-4">
      {/* Welcome & System Status Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-white rounded-2xl p-4 border border-slate-200/60 shadow-sm backdrop-blur-xl">
        <div>
          <h2 className="text-xl font-bold tracking-wide text-slate-900 leading-tight">Smart Workspace Overview</h2>
          <p className="text-[10px] text-slate-500 mt-0.5">Real-time status indicators direct from ESP32 sensor platform.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {/* Status Badge */}
          <div className="flex items-center gap-1.5 rounded-xl bg-slate-100 border border-slate-200/40 px-3.5 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${data.systemOnline ? 'bg-emerald-400' : 'bg-rose-400'} opacity-75`}></span>
              <span className={`relative inline-flex rounded-full h-2 w-2 ${data.systemOnline ? 'bg-emerald-500' : 'bg-rose-500'}`}></span>
            </span>
            <span className="text-[10px] font-bold text-slate-700">
              System: {data.systemOnline ? "Online" : "Offline"}
            </span>
          </div>

          {/* Sync Time */}
          <div className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-500 bg-slate-100 border border-slate-200/40 rounded-xl px-3.5 py-1.5">
            <Clock className="h-3.5 w-3.5 text-blue-600" />
            <span>
              Updated: {data.lastUpdated
                ? new Date(data.lastUpdated * 1000).toLocaleTimeString()
                : "N/A"}
            </span>
          </div>
        </div>
      </div>

      {/* Main Grid: Status/Controls Left, Charts Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        
        {/* Left Column: Status Indicators & Controls (col-span-7) */}
        <div className="lg:col-span-7 space-y-4">
          
          {/* Status Indicators Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {/* Temperature Card */}
            <div className="glass-panel p-4 rounded-xl border border-slate-200/60 shadow-sm flex items-center justify-between">
              <div className="space-y-0.5">
                <p className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Temperature</p>
                <h3 className="text-xl font-black text-slate-900">{data.temperature}°C</h3>
              </div>
              <div className="p-2.5 rounded-xl bg-rose-500/10 text-rose-600">
                <Thermometer className="h-5 w-5" />
              </div>
            </div>

            {/* Humidity Card */}
            <div className="glass-panel p-4 rounded-xl border border-slate-200/60 shadow-sm flex items-center justify-between">
              <div className="space-y-0.5">
                <p className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Humidity</p>
                <h3 className="text-xl font-black text-slate-900">{data.humidity}%</h3>
              </div>
              <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-600">
                <Droplets className="h-5 w-5" />
              </div>
            </div>

            {/* Motion Sensor Card */}
            <div className="glass-panel p-4 rounded-xl border border-slate-200/60 shadow-sm flex items-center justify-between">
              <div className="space-y-0.5">
                <p className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Motion Detector</p>
                <h3 className={`text-sm font-black ${data.motionDetected ? 'text-rose-600' : 'text-slate-800'}`}>
                  {data.motionDetected ? "Motion" : "No Motion"}
                </h3>
              </div>
              <div className={`p-2.5 rounded-xl ${data.motionDetected ? 'bg-rose-500/10 text-rose-600' : 'bg-slate-100 text-slate-400'}`}>
                {data.motionDetected ? <ShieldAlert className="h-5 w-5" /> : <ShieldCheck className="h-5 w-5" />}
              </div>
            </div>

            {/* Fan Relay Status Card */}
            <div className="glass-panel p-4 rounded-xl border border-slate-200/60 shadow-sm flex items-center justify-between">
              <div className="space-y-0.5">
                <p className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Fan Controller</p>
                <h3 className={`text-sm font-black ${data.fanOn ? 'text-teal-600' : 'text-slate-500'}`}>
                  {data.fanOn ? "ON" : "OFF"}
                </h3>
              </div>
              <div className={`p-2.5 rounded-xl ${data.fanOn ? 'bg-teal-500/10 text-teal-600' : 'bg-slate-100 text-slate-350'}`}>
                <Fan className="h-5 w-5" />
              </div>
            </div>

            {/* Light Relay Status Card */}
            <div className="glass-panel p-4 rounded-xl border border-slate-200/60 shadow-sm flex items-center justify-between">
              <div className="space-y-0.5">
                <p className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Luminosity Grid</p>
                <h3 className={`text-sm font-black ${data.lightOn ? 'text-amber-600' : 'text-slate-500'}`}>
                  {data.lightOn ? "ON" : "OFF"}
                </h3>
              </div>
              <div className={`p-2.5 rounded-xl ${data.lightOn ? 'bg-amber-500/10 text-amber-600' : 'bg-slate-100 text-slate-350'}`}>
                <Lightbulb className="h-5 w-5" />
              </div>
            </div>

            {/* Energy Saving Status Card */}
            <div className="glass-panel p-4 rounded-xl border border-slate-200/60 shadow-sm flex items-center justify-between">
              <div className="space-y-0.5">
                <p className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Eco Regulator</p>
                <h3 className={`text-sm font-black ${data.energySavingMode ? 'text-emerald-650' : 'text-slate-400'}`}>
                  {data.energySavingMode ? "Active" : "Inactive"}
                </h3>
              </div>
              <div className={`p-2.5 rounded-xl ${data.energySavingMode ? 'bg-emerald-500/10 text-emerald-600' : 'bg-slate-100 text-slate-350'}`}>
                <Zap className="h-5 w-5" />
              </div>
            </div>
          </div>

          {/* System Control Console */}
          <div className="glass-panel p-4 rounded-xl border border-slate-200/60 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-slate-100 pb-2 gap-2">
              <div>
                <h3 className="text-xs font-bold tracking-wide text-slate-900">System Control Console</h3>
                <p className="text-[9px] text-slate-500 mt-0.5">
                  {control.autoMode ? "Automatic Control" : "Manual Control"}
                </p>
              </div>
              <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[9px] font-semibold ${
                control.autoMode 
                  ? 'bg-blue-50 text-blue-700 border border-blue-200' 
                  : 'bg-amber-50 text-amber-700 border border-amber-200'
              }`}>
                {control.autoMode ? "Auto Mode Active" : "Manual Override"}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Auto Mode Control */}
              <div className="flex flex-col justify-between p-3 rounded-lg border border-slate-200/60 bg-slate-50/50 min-h-[100px]">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wider">Operation Mode</span>
                    <h4 className="text-xs font-bold text-slate-800">Auto Mode</h4>
                  </div>
                  <button 
                    onClick={() => updateControl({ autoMode: !control.autoMode })}
                    className={`relative inline-flex h-5 w-9 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                      control.autoMode ? 'bg-blue-600' : 'bg-slate-200'
                    }`}
                  >
                    <span className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                      control.autoMode ? 'translate-x-4' : 'translate-x-0'
                    }`} />
                  </button>
                </div>
                <p className="text-[9px] text-slate-500 leading-tight mt-2">
                  Automates relays based on sensor thresholds.
                </p>
              </div>

              {/* Light Override Control */}
              <div className={`flex flex-col justify-between p-3 rounded-lg border border-slate-200/60 bg-slate-50/50 min-h-[100px] transition-all duration-300 ${
                control.autoMode ? 'opacity-65' : ''
              }`}>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wider">Actuator</span>
                    <h4 className="text-xs font-bold text-slate-800">Light Switch</h4>
                  </div>
                  <button 
                    onClick={() => !control.autoMode && updateControl({ light: !control.light })}
                    disabled={control.autoMode}
                    className={`relative inline-flex h-5 w-9 flex-shrink-0 rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                      control.light ? 'bg-amber-500' : 'bg-slate-200'
                    } ${control.autoMode ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
                  >
                    <span className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                      control.light ? 'translate-x-4' : 'translate-x-0'
                    }`} />
                  </button>
                </div>
                <p className="text-[9px] text-slate-500 leading-tight mt-2">
                  {control.autoMode ? "Automatic control enabled." : "Manually toggle office lights."}
                </p>
              </div>

              {/* Fan Override Control */}
              <div className={`flex flex-col justify-between p-3 rounded-lg border border-slate-200/60 bg-slate-50/50 min-h-[100px] transition-all duration-300 ${
                control.autoMode ? 'opacity-65' : ''
              }`}>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wider">Actuator</span>
                    <h4 className="text-xs font-bold text-slate-800">Fan Switch</h4>
                  </div>
                  <button 
                    onClick={() => !control.autoMode && updateControl({ fan: !control.fan })}
                    disabled={control.autoMode}
                    className={`relative inline-flex h-5 w-9 flex-shrink-0 rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                      control.fan ? 'bg-teal-500' : 'bg-slate-200'
                    } ${control.autoMode ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
                  >
                    <span className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                      control.fan ? 'translate-x-4' : 'translate-x-0'
                    }`} />
                  </button>
                </div>
                <p className="text-[9px] text-slate-500 leading-tight mt-2">
                  {control.autoMode ? "Automatic control enabled." : "Manually toggle cooling fan."}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Telemetry & Analytics Charts (col-span-5) */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Temperature chart */}
          <div className="glass-panel p-4 rounded-xl border border-slate-200/60 shadow-sm h-[220px] flex flex-col">
            <div className="flex items-center justify-between mb-2.5 border-b border-slate-100 pb-1.5">
              <h3 className="text-xs font-bold tracking-wide text-slate-900">Telemetry Logs: Temperature Profile</h3>
              <span className="text-[8px] text-rose-600 font-bold bg-rose-500/10 px-1.5 py-0.5 rounded border border-rose-500/20">Live Stream</span>
            </div>
            <div className="flex-1 w-full min-h-0">
              <TemperatureChart />
            </div>
          </div>

          {/* Energy chart placeholder */}
          <div className="glass-panel p-4 rounded-xl border border-slate-200/60 shadow-sm h-[220px] flex flex-col">
            <div className="flex items-center justify-between mb-2.5 border-b border-slate-100 pb-1.5">
              <h3 className="text-xs font-bold tracking-wide text-slate-900">Weekly Energy Consumption</h3>
              <span className="text-[8px] text-slate-400 font-bold bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200/40">Not Configured</span>
            </div>
            <div className="flex-1 w-full min-h-0 flex items-center justify-center text-center p-2">
              <EnergyChart />
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
