import React from 'react';
import { Smartphone, MonitorCheck, ShieldCheck, ShieldAlert, Cpu, HardDrive, HelpCircle, Activity } from 'lucide-react';

export const DeviceIntelPage: React.FC = () => {
  const currentAnalyses = [
    { os: "macOS 14.4 (Sonoma)", browser: "Safari 17.2", hash: "canvas_df9876a8b7c6c4", vpn: "Active (Mullvad VPN)", rooted: "No", emulator: "No", trustScore: 32, label: "Alexander Wright" },
    { os: "Android 13.0 (LineageOS)", browser: "Chrome Mobile 120", hash: "canvas_df3456a1b2c3d4", vpn: "Disabled (Residential IP)", rooted: "Yes (su binary, Magisk)", emulator: "No", trustScore: 44, label: "Sophia Martinez" },
    { os: "Windows 11 Enterprise", browser: "Headless Chromium v121", hash: "canvas_df8844f2e1a5c6", vpn: "Disabled (Enterprise IP)", rooted: "No", emulator: "Yes (Puppeteer VM)", trustScore: 12, label: "Marcus Vance" }
  ];

  return (
    <div className="space-y-6 font-sans text-left">
      <div>
        <h3 className="text-xs font-bold uppercase tracking-widest text-cyan-400 font-mono">Hardware & Browser Enclaves</h3>
        <h2 className="text-xl font-bold text-white mt-1">Device Intelligence Dashboard</h2>
        <p className="text-xs text-slate-400">Perform cryptographic device fingerprint audits, inspect OS system layers, and identify emulator/headless bot signatures.</p>
      </div>

      {/* Row 1: Hardware overview grids */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {currentAnalyses.map((dev, idx) => {
          const isCrit = dev.trustScore < 40;
          const scoreColor = isCrit ? 'text-red-400' : 'text-amber-400';
          const shadowStyle = isCrit ? 'glass-panel-red-glow border-red-500/30' : 'glass-panel border-white/5';

          return (
            <div key={idx} className={`p-5 rounded-xl space-y-4 relative overflow-hidden flex flex-col ${shadowStyle}`}>
              {isCrit && <div className="scanner-laser"></div>}
              
              <div className="flex justify-between items-start">
                <div>
                  <span className="block text-[8px] font-mono text-slate-400 uppercase tracking-widest">Active Client Session</span>
                  <h4 className="text-xs font-black text-slate-200 mt-1 uppercase tracking-wider">{dev.label}</h4>
                </div>
                <div className="text-right">
                  <span className="block text-[8px] font-mono text-slate-500 uppercase">Trust Score</span>
                  <span className={`text-sm font-black font-mono ${scoreColor}`}>{dev.trustScore} / 100</span>
                </div>
              </div>

              {/* Hardware specifications list */}
              <div className="space-y-2 pt-3 border-t border-white/5 font-mono text-[10px] text-slate-300">
                <div className="flex justify-between">
                  <span className="text-slate-500">Host OS:</span>
                  <span className="text-slate-200 font-bold">{dev.os}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Web Browser:</span>
                  <span className="text-slate-200">{dev.browser}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Canvas Hash:</span>
                  <span className="text-cyan-400 font-bold truncate max-w-[120px]">{dev.hash}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">VPN / Proxy:</span>
                  <span className={dev.vpn.includes("Active") ? 'text-red-400 font-bold' : 'text-slate-400'}>{dev.vpn}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">OS Rooted Flag:</span>
                  <span className={dev.rooted === 'Yes' ? 'text-red-400 font-bold' : 'text-slate-400'}>{dev.rooted}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Emulator VM:</span>
                  <span className={dev.emulator === 'Yes' ? 'text-red-400 font-bold animate-pulse' : 'text-slate-400'}>{dev.emulator}</span>
                </div>
              </div>

              <div className="pt-2.5 border-t border-white/5 mt-auto text-[9px] text-slate-400 leading-normal flex items-start space-x-1.5">
                <ShieldAlert className="h-3.5 w-3.5 text-amber-500 shrink-0 mt-0.5" />
                <span>
                  {dev.emulator === 'Yes' ? 'Headless browser automation signature detected. Security recommends immediate session destruction.' :
                   dev.rooted === 'Yes' ? 'Application sandbox compromised. High risk of local Trojan overlay capture.' :
                   'VPN usage is anomalous vs customer location habits.'}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Row 2: Deep specifications explanations */}
      <div className="glass-panel rounded-xl p-5 border-white/5 space-y-4">
        <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Our Device Attestation Methodology</h4>
        <p className="text-xs text-slate-300 leading-relaxed">
          QuantumShield correlates client-side hardware attestation via HTML5 canvas, WebGL hardware renderer metadata, audio context latency profiles, and network-level TLS handshake packet sequences. This composite profile cannot be faked, allowing immediate detection of virtual emulators, automated headless browsers (Puppeteer, Selenium), or localized overlay malware injection on jailbroken OS layers.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-left font-mono text-[10px]">
          <div className="p-3 bg-black/40 rounded border border-white/5">
            <span className="block text-cyan-400 font-bold mb-1">Canvas Fingerprint</span>
            <p className="text-slate-400">Generates unique 2D drawing signatures to identify GPU chipsets & driver quirks.</p>
          </div>
          <div className="p-3 bg-black/40 rounded border border-white/5">
            <span className="block text-purple-400 font-bold mb-1">WebGL Attestation</span>
            <p className="text-slate-400">Extracts direct GPU manufacturer vendor codes and pixel shader compiler logs.</p>
          </div>
          <div className="p-3 bg-black/40 rounded border border-white/5">
            <span className="block text-amber-400 font-bold mb-1">Audio Latency</span>
            <p className="text-slate-400">Measures audio oscillator waveforms to fingerprint native system audio chips.</p>
          </div>
          <div className="p-3 bg-black/40 rounded border border-white/5">
            <span className="block text-emerald-400 font-bold mb-1">TCP/IP JA3 Handshake</span>
            <p className="text-slate-400">Matches TLS packet structures against known operating system handshakes.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
