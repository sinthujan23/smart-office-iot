"use client";

import { useWorkspace } from '@/context/WorkspaceContext';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ThermometerSnowflake } from "lucide-react";

export default function TemperatureChart() {
  const { tempHistory } = useWorkspace();

  if (!tempHistory || tempHistory.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center text-center p-6 space-y-3 h-full w-full">
        <div className="p-3.5 rounded-full bg-slate-105 text-slate-400">
          <ThermometerSnowflake className="h-6 w-6" />
        </div>
        <div>
          <h4 className="text-sm font-bold text-slate-700">No Temperature History</h4>
          <p className="text-xs text-slate-450 mt-1 max-w-[280px] leading-normal">
            No historical temperature data available.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={tempHistory} margin={{ top: 10, right: 10, bottom: 5, left: -20 }}>
          <defs>
            <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.2}/>
              <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0, 0, 0, 0.05)" />
          <XAxis 
            dataKey="time" 
            stroke="#64748b" 
            fontSize={11} 
            tickLine={false} 
            axisLine={false} 
            dy={8}
          />
          <YAxis 
            stroke="#64748b" 
            fontSize={11} 
            tickLine={false} 
            axisLine={false} 
            tickFormatter={(value) => `${value}°C`} 
            dx={-8}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#ffffff', 
              borderRadius: '12px', 
              border: '1px solid rgba(0, 0, 0, 0.06)', 
              boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.08)',
              color: '#0f172a',
              fontSize: '12px'
            }}
            itemStyle={{ color: '#f43f5e', fontWeight: 'bold' }}
            labelStyle={{ color: '#64748b' }}
            formatter={(value) => [`${value}°C`, 'Temperature']}
          />
          <Area 
            type="monotone" 
            dataKey="temperature" 
            stroke="#f43f5e" 
            strokeWidth={3} 
            fillOpacity={1} 
            fill="url(#tempGradient)"
            dot={{ r: 4, stroke: '#ffffff', strokeWidth: 2, fill: '#f43f5e' }}
            activeDot={{ r: 6, stroke: '#ffffff', strokeWidth: 2, fill: '#f43f5e' }} 
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
