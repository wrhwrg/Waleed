import React from "react";
import { Laptop, Smartphone, HelpCircle } from "lucide-react";

interface DeviceFrameProps {
  device: "desktop" | "mobile";
  setDevice: (device: "desktop" | "mobile") => void;
  children: React.ReactNode;
}

export default function DeviceFrame({ device, setDevice, children }: DeviceFrameProps) {
  return (
    <div className="flex flex-col h-full bg-stone-100 rounded-2xl border border-stone-200 overflow-hidden shadow-sm">
      {/* Device Toggle Header */}
      <div className="bg-white border-b border-stone-150 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-red-400"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
          <span className="text-2xs font-bold text-stone-400 font-mono ml-2 uppercase">Live Preview Frame</span>
        </div>

        <div className="flex bg-stone-100 p-0.5 rounded-xl border border-stone-200">
          <button
            onClick={() => setDevice("desktop")}
            className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 text-2xs font-display font-semibold cursor-pointer transition-all ${
              device === "desktop"
                ? "bg-white text-stone-900 shadow-xs"
                : "text-stone-500 hover:text-stone-700"
            }`}
          >
            <Laptop className="w-3.5 h-3.5" />
            <span>Desktop</span>
          </button>
          <button
            onClick={() => setDevice("mobile")}
            className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 text-2xs font-display font-semibold cursor-pointer transition-all ${
              device === "mobile"
                ? "bg-white text-stone-900 shadow-xs"
                : "text-stone-500 hover:text-stone-700"
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Mobile View</span>
          </button>
        </div>
      </div>

      {/* Frame body */}
      <div className="flex-1 overflow-auto bg-stone-100 flex items-center justify-center p-4">
        {device === "desktop" ? (
          <div className="w-full h-full bg-white rounded-xl border border-stone-200 overflow-hidden shadow-2xs">
            {children}
          </div>
        ) : (
          /* Realistic iPhone Frame Mockup */
          <div className="relative mx-auto border-[12px] border-stone-900 rounded-[44px] shadow-2xl bg-white w-[375px] h-[720px] overflow-hidden flex flex-col">
            {/* Camera Notch */}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-40 h-6 bg-stone-900 rounded-b-2xl z-50 flex items-center justify-center gap-1">
              <span className="w-3 h-3 rounded-full bg-stone-950 border border-stone-800"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-stone-950 border border-stone-800"></span>
            </div>
            
            {/* Phone screen inside */}
            <div className="flex-1 w-full h-full overflow-y-auto overflow-x-hidden pt-4 relative scrollbar-thin scrollbar-track-stone-50 select-text">
              {children}
            </div>

            {/* Home indicator bar at bottom */}
            <div className="absolute bottom-1.5 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-stone-900 rounded-full z-50"></div>
          </div>
        )}
      </div>
    </div>
  );
}
