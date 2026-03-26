"use client";
import React from 'react';
import { TrendingDown, TrendingUp, AlertTriangle, ShieldCheck } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="p-8 space-y-8 bg-[#0D0D0D] border-t-4 border-accent mt-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Metric Card 1: Muscle Mass */}
        <div className="brutalist-border p-6 bg-[#1A1A1A]">
          <div className="flex justify-between items-start mb-4">
            <h4 className="text-sm font-black uppercase text-gray-400">Lean Muscle Mass</h4>
            <div className="flex items-center gap-1 text-danger font-bold text-xs uppercase">
              <TrendingDown size={14} /> -1.2kg (Critical)
            </div>
          </div>
          <div className="text-4xl font-black mb-2 tracking-tighter">64.5 <span className="text-xl">kg</span></div>
          <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
            <div className="w-[65%] h-full bg-danger"></div>
          </div>
          <p className="mt-4 text-xs text-danger uppercase font-bold flex items-center gap-2">
            <AlertTriangle size={14} /> Muscle loss detected. Increase Protein.
          </p>
        </div>

        {/* Metric Card 2: Fat Mass */}
        <div className="brutalist-border p-6 bg-[#1A1A1A]">
          <div className="flex justify-between items-start mb-4">
            <h4 className="text-sm font-black uppercase text-gray-400">Body Fat Mass</h4>
            <div className="flex items-center gap-1 text-safe font-bold text-xs uppercase">
              <TrendingDown size={14} /> -3.5kg (Optimal)
            </div>
          </div>
          <div className="text-4xl font-black mb-2 tracking-tighter">22.8 <span className="text-xl">kg</span></div>
          <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
            <div className="w-[45%] h-full bg-safe"></div>
          </div>
          <p className="mt-4 text-xs text-safe uppercase font-bold flex items-center gap-2">
            <TrendingDown size={14} /> Fat loss on track with GLP-1 protocol.
          </p>
        </div>

        {/* Metric Card 3: Muscle-to-Fat Ratio */}
        <div className="brutalist-border p-6 bg-[#1A1A1A]">
          <div className="flex justify-between items-start mb-4">
            <h4 className="text-sm font-black uppercase text-gray-400">Muscle-to-Fat Ratio</h4>
            <div className="flex items-center gap-1 text-accent font-bold text-xs uppercase">
              <TrendingUp size={14} /> 2.8x (Improving)
            </div>
          </div>
          <div className="text-4xl font-black mb-2 tracking-tighter">2.83 <span className="text-xl">ratio</span></div>
          <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
            <div className="w-[80%] h-full bg-accent"></div>
          </div>
          <p className="mt-4 text-xs text-accent uppercase font-bold">
            Target: 3.0x for GLP-1 users.
          </p>
        </div>
      </div>

      {/* AI Recommendations Section */}
      <div className="brutalist-border p-8 bg-[#FACC15] text-black">
        <h3 className="text-3xl font-black uppercase mb-6 flex items-center gap-3">
          <TrendingUp size={32} /> AI Protein & Preservation Protocol
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h4 className="text-xl font-black uppercase border-b-2 border-black pb-2">Immediate Action Required</h4>
            <ul className="space-y-2 text-sm font-bold uppercase list-disc pl-5">
              <li>Increase daily protein intake to 160g (+25g)</li>
              <li>Add 2x resistance training sessions this week</li>
              <li>GLP-1 dosage is effective, but muscle preservation is lagging</li>
              <li>Hydration level: 78% (Target: 85%)</li>
            </ul>
          </div>
          <div className="space-y-4 p-4 bg-black/10 rounded border border-black/20">
            <h4 className="text-xl font-black uppercase flex items-center gap-2">
              <ShieldCheck size={24} /> Privacy-First Verification
            </h4>
            <p className="text-xs font-bold uppercase leading-tight">
              All biometric data, including your 3D body scans and muscle density estimates, are processed locally on your device. We use on-device CoreML (iOS) and MediaPipe (Android) to ensure zero biometric images are ever uploaded to the cloud.
            </p>
            <button className="text-[10px] font-black uppercase underline">View Privacy Audit Log</button>
          </div>
        </div>
      </div>
    </div>
  );
}
