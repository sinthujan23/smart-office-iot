"use client";

import React, { createContext, useContext, useState, useEffect, useRef } from "react";
import { ref, onValue, update, push, set } from "firebase/database";
import { db } from "@/lib/firebase";
import { OfficeData } from "@/types/office";

export interface LogEvent {
  id: string;
  timestamp: number;
  type: "sensor" | "control";
  message: string;
}

export interface TempHistoryItem {
  time: string;
  temperature: number;
}

export interface ControlData {
  autoMode: boolean;
  light: boolean;
  fan: boolean;
}

interface WorkspaceContextProps {
  data: OfficeData | null;
  loading: boolean;
  error: any;
  tempHistory: TempHistoryItem[];
  eventLogs: LogEvent[];
  control: ControlData;
  updateControl: (newControl: Partial<ControlData>) => Promise<void>;
  clearLogs: () => Promise<void>;
}

const WorkspaceContext = createContext<WorkspaceContextProps | undefined>(undefined);

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<OfficeData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<any>(null);

  // Strictly real-time data arrays
  const [tempHistory, setTempHistory] = useState<TempHistoryItem[]>([]);
  const [eventLogs, setEventLogs] = useState<LogEvent[]>([]);
  
  const [control, setControl] = useState<ControlData>({
    autoMode: true,
    light: false,
    fan: false,
  });

  const prevDataRef = useRef<OfficeData | null>(null);

  // 1. Subscribe to Live ESP32 Status on Firebase
  useEffect(() => {
    setLoading(true);
    const officeRef = ref(db, "office/status");

    const unsubscribe = onValue(
      officeRef,
      (snapshot) => {
        if (snapshot.exists()) {
          const val = snapshot.val() as OfficeData;
          setData(val);
        } else {
          setData(null);
        }
        setLoading(false);
      },
      (err) => {
        setError(err);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  // 2. Subscribe to Real Firebase Event Logs
  useEffect(() => {
    const historyRef = ref(db, "office/history");
    const unsubscribe = onValue(historyRef, (snapshot) => {
      if (snapshot.exists()) {
        const val = snapshot.val();
        // Convert Firebase object/map to sorted list
        const list: LogEvent[] = Object.keys(val).map((key) => {
          const item = val[key];
          return {
            id: key,
            timestamp: Number(item.timestamp || 0),
            type: (item.type === "sensor" || item.type === "control") ? item.type : "sensor" as "sensor" | "control",
            message: String(item.message || ""),
          };
        });
        // Sort chronologically (newest first)
        list.sort((a, b) => b.timestamp - a.timestamp);
        setEventLogs(list);
      } else {
        setEventLogs([]);
      }
    });
    return () => unsubscribe();
  }, []);

  // 3. Subscribe to Real Temperature History
  useEffect(() => {
    const tempHistRef = ref(db, "office/temperature_history");
    const unsubscribe = onValue(tempHistRef, (snapshot) => {
      if (snapshot.exists()) {
        const val = snapshot.val();
        const list: TempHistoryItem[] = Object.keys(val).map((key) => ({
          time: val[key].time,
          temperature: val[key].temperature,
        }));
        setTempHistory(list);
      } else {
        setTempHistory([]);
      }
    });
    return () => unsubscribe();
  }, []);

  // 4. Subscribe to Live Control states on Firebase
  useEffect(() => {
    const controlRef = ref(db, "office/control");
    const unsubscribe = onValue(controlRef, (snapshot) => {
      if (snapshot.exists()) {
        setControl(snapshot.val() as ControlData);
      } else {
        // Automatically create it if it does not exist
        set(controlRef, {
          autoMode: true,
          light: false,
          fan: false,
        });
      }
    });
    return () => unsubscribe();
  }, []);

  // 5. Detect changes in state and push to Firebase 'office/history'
  useEffect(() => {
    if (!data) return;

    const prev = prevDataRef.current;

    if (prev) {
      // Trigger log pushes to Firebase only on real sensor state transitions
      const sensorChanged = prev.temperature !== data.temperature ||
                            prev.humidity !== data.humidity ||
                            prev.motionDetected !== data.motionDetected;

      if (sensorChanged) {
        const historyRef = ref(db, "office/history");
        const timestamp = Math.floor(Date.now() / 1000);
        const motionStr = data.motionDetected ? "Motion Detected" : "No Motion";
        push(historyRef, {
          timestamp,
          type: "sensor",
          message: `Temperature: ${data.temperature}°C, Humidity: ${data.humidity}%, Motion: ${motionStr}`,
        });
      }
    }

    prevDataRef.current = data;
  }, [data]);

  // 6. Write Control states back to Firebase
  const updateControl = async (newControl: Partial<ControlData>) => {
    try {
      const controlRef = ref(db, "office/control");
      await update(controlRef, newControl);

      // Push history event
      const historyRef = ref(db, "office/history");
      const timestamp = Math.floor(Date.now() / 1000);

      if (newControl.autoMode !== undefined) {
        await push(historyRef, {
          timestamp,
          type: "control",
          message: newControl.autoMode ? "Auto Mode enabled" : "Auto Mode disabled",
        });
      }
      if (newControl.light !== undefined) {
        await push(historyRef, {
          timestamp,
          type: "control",
          message: `Light switched ${newControl.light ? "ON" : "OFF"} manually`,
        });
      }
      if (newControl.fan !== undefined) {
        await push(historyRef, {
          timestamp,
          type: "control",
          message: `Fan switched ${newControl.fan ? "ON" : "OFF"} manually`,
        });
      }
    } catch (err) {
      console.error("Could not sync controls to Firebase:", err);
    }
  };

  const clearLogs = async () => {
    try {
      const historyRef = ref(db, "office/history");
      await set(historyRef, null);
    } catch (err) {
      console.error("Could not clear Firebase history logs:", err);
    }
  };

  return (
    <WorkspaceContext.Provider value={{
      data,
      loading,
      error,
      tempHistory,
      eventLogs,
      control,
      updateControl,
      clearLogs,
    }}>
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const context = useContext(WorkspaceContext);
  if (context === undefined) {
    throw new Error("useWorkspace must be used within a WorkspaceProvider");
  }
  return context;
}
