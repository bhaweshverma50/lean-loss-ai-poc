"use client";
import React from 'react';
import { TrendingUp, ShieldCheck, Activity, Menu, Bell } from 'lucide-react';
import Scanner from '../components/Scanner';
import Dashboard from '../components/Dashboard';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0D0D0D] text-[#F2F2F2] font-mono">
      {/* Navbar */}
      <nav className="border-b-4 border-foreground p-6 flex justify-between items-center sticky top-0 bg-[#0D0D0D] z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-accent border-2 border-black flex items-center justify-center">
            <TrendingUp size={18} className="text-black" />
          </div>
          <h1 className="text-2xl font-black uppercase tracking-tighter">LeanLoss <span className="text-accent">AI</span></h1>
        </div>
        <div className="flex items-center gap-6">
          <Bell size={24} className="hover:text-accent cursor-pointer" />
          <Menu size={24} className="hover:text-accent cursor-pointer" />
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-8 space-y-12">
        {/* Hero Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-block bg-accent text-black px-4 py-1 text-xs font-black uppercase tracking-widest brutalist-border">
              GLP-1 Muscle Preservation Protocol
            </div>
            <h2 className="text-6xl font-black uppercase leading-[0.9] tracking-tighter">
              Lose Fat, <br />
              <span className="text-accent">Keep Muscle.</span>
            </h2>
            <p className="text-xl font-bold uppercase text-gray-400 max-w-lg">
              3D Body Scanning and AI Monitoring specifically designed for Ozempic, Mounjaro, and Wegovy users.
            </p>
            <div className="flex flex-wrap gap-6">
              <button className="brutalist-button px-10 py-4 text-xl">Get Started</button>
              <div className="flex items-center gap-3 text-safe font-black uppercase text-sm">
                <ShieldCheck size={24} /> 100% On-Device Privacy
              </div>
            </div>
            <div className="flex gap-12 pt-8 border-t-2 border-gray-800">
              <div>
                <div className="text-3xl font-black uppercase">97.4%</div>
                <div className="text-[10px] text-gray-500 uppercase font-bold">DEXA Accuracy</div>
              </div>
              <div>
                <div className="text-3xl font-black uppercase">12s</div>
                <div className="text-[10px] text-gray-500 uppercase font-bold">Scan Time</div>
              </div>
              <div>
                <div className="text-3xl font-black uppercase">24/7</div>
                <div className="text-[10px] text-gray-500 uppercase font-bold">AI Monitoring</div>
              </div>
            </div>
          </div>

          {/* Scanner Component */}
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-12 h-12 border-t-4 border-l-4 border-accent"></div>
            <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-4 border-right-4 border-accent"></div>
            <Scanner />
          </div>
        </section>

        {/* Dashboard Section */}
        <section className="space-y-8">
          <div className="flex justify-between items-end">
            <div>
              <h3 className="text-3xl font-black uppercase flex items-center gap-3">
                <Activity size={32} className="text-accent" /> Your Biometric Dashboard
              </h3>
              <p className="text-sm text-gray-500 uppercase font-bold mt-2">Last Scan: 2 minutes ago</p>
            </div>
            <button className="brutalist-border px-6 py-2 text-xs uppercase font-black hover:bg-accent hover:text-black">
              Export DEXA Report
            </button>
          </div>
          <Dashboard />
        </section>

        {/* Footer */}
        <footer className="pt-24 pb-12 border-t-2 border-gray-800 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <TrendingUp size={24} className="text-accent" />
            <h1 className="text-xl font-black uppercase tracking-tighter">LeanLoss <span className="text-accent">AI</span></h1>
          </div>
          <div className="flex gap-8 text-[10px] font-black uppercase text-gray-500">
            <a href="#" className="hover:text-accent">Privacy Protocol</a>
            <a href="#" className="hover:text-accent">DEXA Methodology</a>
            <a href="#" className="hover:text-accent">Clinical Validation</a>
            <a href="#" className="hover:text-accent">Support</a>
          </div>
          <div className="text-[10px] font-black uppercase text-gray-600">
            &copy; 2026 PicoClaw Autonomous Labs. All Rights Reserved.
          </div>
        </footer>
      </main>
    </div>
  );
}
