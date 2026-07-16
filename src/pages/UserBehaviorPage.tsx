import React, { useState } from 'react';
import { User, ShieldCheck, Activity, Award, TrendingUp, Sliders, Globe, Clock, Smartphone, ShieldAlert } from 'lucide-react';

export const UserBehaviorPage: React.FC = () => {
  const [selectedUser, setSelectedUser] = useState("Alexander Wright");

  const users: Record<string, any> = {
    "Alexander Wright": {
      id: "CUST-4912",
      role: "CEO, Wright Holdings",
      score: 34, // lower is better risk? Or score = 34/100 (Safe). Wait, behavioral score = 34 (High risk score) or let's say "Behavior Integrity Score": 12/100 (Diverged/Bad)
      integrityScore: 18, // 18% integrity (extreme anomaly)
      normalHours: "08:00 - 18:00 CET",
      currentHour: "22:15 CET (Out of Bounds)",
      normalLocations: "Zurich, Geneva, London",
      currentLocation: "New York, US (Commercial VPN)",
      normalDevice: "MacBook Pro M3, iPhone 15 Pro",
      currentDevice: "Generic Linux VM Node",
      avgTx: "$5,000.00 - $12,000.00",
      currentTx: "$145,000.00 (SWIFT Wire)",
      features: [
        { label: "IP Geolocation Divergence", variance: "98% Anomaly", status: "CRITICAL" },
        { label: "Transaction Size Spike", variance: "12x Standard Cap", status: "CRITICAL" },
        { label: "Device Canvas Footprint", variance: "Mismatched Signature", status: "CRITICAL" },
        { label: "Operating System Alteration", variance: "Darwin to headless Linux", status: "WARNING" }
      ]
    },
    "Sophia Martinez": {
      id: "CUST-8831",
      role: "Retail Gold Client",
      integrityScore: 54, // Medium integrity
      normalHours: "07:00 - 23:00 GMT",
      currentHour: "14:28 GMT (Standard Window)",
      normalLocations: "London, Brighton, Leeds",
      currentLocation: "London, UK",
      normalDevice: "Samsung Galaxy S23 Ultra",
      currentDevice: "Rooted Android 13 Host",
      avgTx: "$20.00 - $500.00",
      currentTx: "$1,250.00 (ATM Withdrawal)",
      features: [
        { label: "IP Geolocation Divergence", variance: "Normal range", status: "NORMAL" },
        { label: "Transaction Size Spike", variance: "1.5x typical ATM cap", status: "WARNING" },
        { label: "Device Integrity Check", variance: "su binaries detected on OS", status: "CRITICAL" },
        { label: "MFA Authentication State", variance: "Biometrics bypassed", status: "WARNING" }
      ]
    }
  };

  const user = users[selectedUser];

  return (
    <div className="space-y-6 font-sans text-left">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest text-cyan-400 font-mono">Cognitive Behavior Profiling</h3>
          <h2 className="text-xl font-bold text-white mt-1">User Behaviour Analytics (UBA)</h2>
          <p className="text-xs text-slate-400">Deep digital baselining. Compare active parameters with 90-day moving historical composites.</p>
        </div>

        {/* User Selection */}
        <div className="flex items-center space-x-2">
          {Object.keys(users).map((name) => (
            <button
              key={name}
              onClick={() => setSelectedUser(name)}
              className={`px-3 py-1 text-[10px] font-mono font-bold uppercase rounded border transition duration-200 cursor-pointer ${
                selectedUser === name
                  ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 shadow-[0_0_10px_rgba(0,240,255,0.15)]'
                  : 'bg-white/5 text-slate-400 border-white/5 hover:bg-white/10'
              }`}
            >
              {name.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: Left side Behavioral Baseline comparison, Right side Radar Visualization */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: Historical Baseline Comparison Cards (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          
          {/* Integrity Score header */}
          <div className="glass-panel p-5 rounded-xl border-white/5 flex items-center justify-between">
            <div className="flex items-center space-x-3.5">
              <div className="h-10 w-10 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <User className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">{selectedUser}</h4>
                <span className="text-[10px] font-mono text-slate-400">{user.id} • {user.role}</span>
              </div>
            </div>

            <div className="text-right">
              <span className="block text-[8px] font-mono text-slate-500 uppercase">Behavior Integrity Score</span>
              <span className={`text-xl font-black font-mono ${user.integrityScore > 50 ? 'text-amber-400' : 'text-red-400 animate-pulse'}`}>
                {user.integrityScore}% INTEGRITY
              </span>
              <span className="block text-[8px] text-slate-400 font-mono">Diverging from baseline</span>
            </div>
          </div>

          {/* Deep baseline parameters list (Normal vs Active) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Hour comparison */}
            <div className="p-4 rounded-lg bg-black/30 border border-white/5 space-y-1">
              <div className="flex items-center space-x-1.5 text-slate-400">
                <Clock className="h-3.5 w-3.5 text-cyan-400" />
                <span className="text-[10px] font-mono uppercase tracking-wider">Access Timing Profile</span>
              </div>
              <div className="pt-2">
                <span className="block text-[9px] text-slate-500 font-mono">90-DAY BASELINE:</span>
                <span className="text-xs text-slate-300 font-bold font-mono">{user.normalHours}</span>
                <span className="block text-[9px] text-red-400 font-mono mt-1.5">ACTIVE SESSION TIME:</span>
                <span className="text-xs text-red-300 font-bold font-mono">{user.currentHour}</span>
              </div>
            </div>

            {/* Geolocation comparison */}
            <div className="p-4 rounded-lg bg-black/30 border border-white/5 space-y-1">
              <div className="flex items-center space-x-1.5 text-slate-400">
                <Globe className="h-3.5 w-3.5 text-purple-400" />
                <span className="text-[10px] font-mono uppercase tracking-wider">Geographic Baselines</span>
              </div>
              <div className="pt-2">
                <span className="block text-[9px] text-slate-500 font-mono">90-DAY BASELINE:</span>
                <span className="text-xs text-slate-300 font-bold font-mono">{user.normalLocations}</span>
                <span className="block text-[9px] text-red-400 font-mono mt-1.5">ACTIVE SESSION GEOLOC:</span>
                <span className="text-xs text-red-300 font-bold font-mono">{user.currentLocation}</span>
              </div>
            </div>

            {/* Device Hardware comparison */}
            <div className="p-4 rounded-lg bg-black/30 border border-white/5 space-y-1">
              <div className="flex items-center space-x-1.5 text-slate-400">
                <Smartphone className="h-3.5 w-3.5 text-amber-400" />
                <span className="text-[10px] font-mono uppercase tracking-wider">Device Hardware Baseline</span>
              </div>
              <div className="pt-2">
                <span className="block text-[9px] text-slate-500 font-mono">90-DAY BASELINE:</span>
                <span className="text-xs text-slate-300 font-bold font-mono">{user.normalDevice}</span>
                <span className="block text-[9px] text-red-400 font-mono mt-1.5">ACTIVE SESSION DEVICE:</span>
                <span className="text-xs text-red-300 font-bold font-mono">{user.currentDevice}</span>
              </div>
            </div>

            {/* Transaction Size comparison */}
            <div className="p-4 rounded-lg bg-black/30 border border-white/5 space-y-1">
              <div className="flex items-center space-x-1.5 text-slate-400">
                <Activity className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-[10px] font-mono uppercase tracking-wider">Capital Value Band</span>
              </div>
              <div className="pt-2">
                <span className="block text-[9px] text-slate-500 font-mono">90-DAY BASELINE:</span>
                <span className="text-xs text-slate-300 font-bold font-mono">{user.avgTx}</span>
                <span className="block text-[9px] text-red-400 font-mono mt-1.5">ACTIVE TRANSACTION VALUE:</span>
                <span className="text-xs text-red-300 font-bold font-mono">{user.currentTx}</span>
              </div>
            </div>

          </div>
        </div>

        {/* Right Side: AI Behavioral Deviation Chart Vector (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="glass-panel-glow border-cyan-500/30 p-5 rounded-xl flex flex-col h-full justify-between relative overflow-hidden min-h-[300px]">
            <div className="scanner-laser"></div>
            
            <div className="flex items-center justify-between border-b border-white/5 pb-3">
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">AI Feature Deviation Analysis</h4>
                <p className="text-[9px] text-slate-400">Variance percentage from historical index</p>
              </div>
              <span className="px-1.5 py-0.5 text-[8px] bg-red-500/20 text-red-400 border border-red-500/25 rounded font-mono font-bold animate-pulse">
                DEVIATED
              </span>
            </div>

            <div className="space-y-4 py-3">
              {user.features.map((feat: any, idx: number) => {
                const statusColor = feat.status === 'CRITICAL' ? 'text-red-400' : feat.status === 'WARNING' ? 'text-amber-400' : 'text-emerald-400';
                return (
                  <div key={idx} className="space-y-1 text-left text-[11px]">
                    <div className="flex justify-between font-mono">
                      <span className="text-slate-300 font-bold">{feat.label}</span>
                      <span className={`font-black uppercase text-[10px] ${statusColor}`}>{feat.variance}</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <div 
                        className={`h-full bg-gradient-to-r rounded-full transition-all duration-1000 ${
                          feat.status === 'CRITICAL' ? 'from-red-500 to-amber-500' : feat.status === 'WARNING' ? 'from-amber-400 to-yellow-300' : 'from-emerald-500 to-cyan-400'
                        }`}
                        style={{ width: feat.status === 'CRITICAL' ? '92%' : feat.status === 'WARNING' ? '65%' : '12%' }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="p-3 bg-black/40 rounded border border-white/5 mt-auto flex items-start space-x-2 text-[10px]">
              <ShieldAlert className="h-4 w-4 text-red-400 shrink-0 mt-0.5" />
              <p className="text-slate-400 leading-normal">
                <span className="font-bold text-slate-200 uppercase block mb-0.5">Automated Risk Countermeasure:</span>
                Core security rules suggest revoking this session immediately. Device does not comply with established biometrics or geographic limits.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
