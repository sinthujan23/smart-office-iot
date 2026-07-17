"use client";

import { ZapOff } from "lucide-react";

export default function EnergyChart() {
  return (
    <div className="flex flex-col items-center justify-center text-center p-6 space-y-3 h-full w-full">
      <div className="p-3.5 rounded-full bg-slate-100 text-slate-400">
        <ZapOff className="h-6 w-6" />
      </div>
      <div>
        <h4 className="text-sm font-bold text-slate-700">Analytics Unavailable</h4>
        <p className="text-xs text-slate-400 mt-1 max-w-[280px] leading-normal">
          Energy analytics require historical consumption data.
        </p>
      </div>
    </div>
  );
}
