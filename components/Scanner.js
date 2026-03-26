"use client";
import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Camera, RefreshCw, CheckCircle2 } from 'lucide-react';

export default function Scanner() {
  const scanLineRef = useRef(null);
  const containerRef = useRef(null);
  const [scanning, setScanning] = useState(false);
  const [complete, setComplete] = useState(false);

  const startScan = () => {
    setScanning(true);
    setComplete(false);
    
    gsap.to(scanLineRef.current, {
      top: '100%',
      duration: 3,
      repeat: 3,
      yoyo: true,
      ease: "power2.inOut",
      onComplete: () => {
        setScanning(false);
        setComplete(true);
      }
    });
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-[#1A1A1A] brutalist-border rounded-lg relative overflow-hidden h-[400px]">
      {!scanning && !complete && (
        <div className="text-center">
          <Camera size={64} className="mx-auto mb-4 text-accent animate-pulse" />
          <h3 className="text-2xl font-black uppercase mb-4">Start 3D Scan</h3>
          <p className="text-sm text-gray-400 mb-6">Process is 100% on-device. No images leave your phone.</p>
          <button onClick={startScan} className="brutalist-button px-8 py-3">Scan Now</button>
        </div>
      )}

      {scanning && (
        <div className="w-full h-full relative">
          <div ref={scanLineRef} className="scan-line top-0" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-32 h-64 border-4 border-dashed border-accent/30 rounded-full animate-pulse flex items-center justify-center">
              <span className="text-accent text-xs uppercase font-bold">Scanning Body Composition...</span>
            </div>
          </div>
          <div className="absolute bottom-4 left-4 text-[10px] font-mono text-accent">
            [LATENT_BIOMETRIC_EXTRACTOR_V4.2]<br/>
            [DEXA_EQUIVALENCY_CONFIDENCE: 97.4%]<br/>
            [MUSCLE_DENSITY_ESTIMATION_ACTIVE]
          </div>
        </div>
      )}

      {complete && (
        <div className="text-center">
          <CheckCircle2 size={64} className="mx-auto mb-4 text-safe" />
          <h3 className="text-2xl font-black uppercase mb-2">Scan Complete</h3>
          <p className="text-sm text-gray-400 mb-6">Biometric data processed locally.</p>
          <div className="flex gap-4">
            <button onClick={startScan} className="brutalist-border px-4 py-2 text-xs uppercase font-bold flex items-center gap-2">
              <RefreshCw size={14} /> Rescan
            </button>
            <button className="brutalist-button px-4 py-2 text-xs uppercase font-bold">View Analysis</button>
          </div>
        </div>
      )}
    </div>
  );
}
