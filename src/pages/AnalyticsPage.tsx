import React, { useState } from 'react';
import { Download, Cpu, Activity, TrendingUp, Sliders, Shield, Award, CheckSquare, Loader2, ArrowRight } from 'lucide-react';

export const AnalyticsPage: React.FC = () => {
  const [reportState, setReportState] = useState<'idle' | 'compiling' | 'ready'>('idle');
  const [reportProgress, setReportProgress] = useState('');
  const [reportType, setReportType] = useState('Fraud Intelligence Executive Report');

  const triggers = [
    "Fraud Intelligence Executive Report",
    "SOC Regulatory Compliance Assessment (SOC2)",
    "Quantum Era Encryption Audit Checklist"
  ];

  const handleCompile = (title: string) => {
    setReportType(title);
    setReportState('compiling');
    setReportProgress('COLLECTING BEHAVIOR BASELINE METRICS...');
    
    setTimeout(() => {
      setReportProgress('AGGREGATING SIEM/EDR CORRELATION SEVERITY MATRICES...');
      setTimeout(() => {
        setReportProgress('COMPILE COMPLETED. DECRYPTING FOR EXPORT...');
        setTimeout(() => {
          setReportState('ready');
        }, 1000);
      }, 1000);
    }, 1200);
  };

  return (
    <div className="space-y-6 font-sans text-left">
      <div>
        <h3 className="text-xs font-bold uppercase tracking-widest text-cyan-400 font-mono">Statistical Aggregations</h3>
        <h2 className="text-xl font-bold text-white mt-1">Analytics & Automated Reporting Console</h2>
        <p className="text-xs text-slate-400">Generate compliance packets, view macro volume metrics, and analyze forecasting trends.</p>
      </div>

      {/* Row 1: Heavy charts representation via inline custom SVG curves */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Chart 1: Cyber-Anomaly Volume trends (glowing line chart) */}
        <div className="glass-panel rounded-xl p-5 border-white/5 space-y-4 flex flex-col h-[320px]">
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">7-Day Threat Propagation Volume</h4>
            <p className="text-[9px] text-slate-400">Correlated anomaly spikes per hour</p>
          </div>

          <div className="flex-1 relative flex items-end justify-center py-4">
            {/* Draw a gorgeous SVG neon wave representing spikes */}
            <svg className="w-full h-full min-h-[140px]" viewBox="0 0 400 150">
              <defs>
                <linearGradient id="chart-glow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#00f0ff" stopOpacity="0" />
                </linearGradient>
              </defs>
              
              {/* Grid guide lines */}
              <line x1="0" y1="30" x2="400" y2="30" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
              <line x1="0" y1="70" x2="400" y2="70" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
              <line x1="0" y1="110" x2="400" y2="110" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />

              {/* Area fill */}
              <path
                d="M 0 110 Q 60 40 120 80 T 240 20 T 360 90 L 400 120 L 400 150 L 0 150 Z"
                fill="url(#chart-glow)"
              />

              {/* Glowing Line */}
              <path
                d="M 0 110 Q 60 40 120 80 T 240 20 T 360 90 L 400 120"
                fill="none"
                stroke="#00f0ff"
                strokeWidth="2.5"
                className="animate-pulse"
              />

              {/* Data points */}
              <circle cx="120" cy="80" r="4" fill="#00f0ff" />
              <circle cx="240" cy="20" r="4" fill="#ff375f" />
              <circle cx="360" cy="90" r="4" fill="#00f0ff" />

              <text x="230" y="12" fill="#ff375f" fontSize="7" fontWeight="bold" fontFamily="monospace">ATO ATTACK SPIKE</text>
            </svg>
          </div>

          <div className="flex justify-between text-[9px] font-mono text-slate-500">
            <span>MON (07/10)</span>
            <span>WED (07/12)</span>
            <span>FRI (07/14)</span>
            <span>TODAY (07/16)</span>
          </div>
        </div>

        {/* Chart 2: Fraud distribution breakdown (glowing bar style) */}
        <div className="glass-panel rounded-xl p-5 border-white/5 space-y-4 flex flex-col h-[320px]">
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Fraud Vector Classification Distribution</h4>
            <p className="text-[9px] text-slate-400">Comparing relative frequencies for Q2 2026</p>
          </div>

          <div className="flex-1 flex flex-col justify-center space-y-4">
            {[
              { type: "Account Takeover (ATO)", pct: 45, color: "from-red-500 to-purple-500" },
              { type: "Malware Injection overlays", pct: 28, color: "from-amber-400 to-yellow-300" },
              { type: "Credential Stuffing", pct: 15, color: "from-blue-500 to-cyan-400" },
              { type: "Post-Quantum Intercept Decrypts", pct: 12, color: "from-purple-500 to-pink-400" }
            ].map((bar, i) => (
              <div key={i} className="space-y-1.5 text-[11px]">
                <div className="flex justify-between font-mono">
                  <span className="text-slate-300 font-bold">{bar.type}</span>
                  <span className="text-slate-400">{bar.pct}% of logs</span>
                </div>
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className={`h-full bg-gradient-to-r ${bar.color} rounded-full transition-all duration-1000`}
                    style={{ width: `${bar.pct}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Row 2: Automated Reporting compiler engine */}
      <div className="glass-panel-glow border-cyan-500/30 p-6 rounded-xl border-white/5 space-y-5">
        <div>
          <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">SecOps On-Demand Report Builder</h4>
          <p className="text-[10px] text-slate-400">Generate fully compliant financial forensic and risk logs compiled instantly.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {triggers.map((title) => (
            <button
              key={title}
              onClick={() => handleCompile(title)}
              className="p-4 rounded-lg bg-black/40 hover:bg-cyan-500/10 border border-white/5 hover:border-cyan-500/30 text-left transition space-y-2 group cursor-pointer"
            >
              <CheckSquare className="h-5 w-5 text-cyan-400 group-hover:scale-105 transition" />
              <h5 className="text-xs font-bold text-slate-200 group-hover:text-white transition uppercase font-mono tracking-wide">{title}</h5>
              <p className="text-[9px] text-slate-400 leading-normal">Ready for localized crypt-compiling and download.</p>
            </button>
          ))}
        </div>

        {reportState === 'compiling' && (
          <div className="p-4 bg-cyan-500/10 border border-cyan-500/30 rounded-lg flex items-center space-x-3.5 text-xs text-cyan-300 font-mono animate-pulse">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span>{reportProgress}</span>
          </div>
        )}

        {reportState === 'ready' && (
          <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-lg flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono">
            <div className="flex items-center space-x-3 text-emerald-300">
              <Award className="h-5 w-5 animate-bounce" />
              <div>
                <p className="font-bold uppercase">Report Crypt-Compiled Successfully!</p>
                <p className="text-[10px] text-slate-400">{reportType} ready as secure package.</p>
              </div>
            </div>

            <div className="flex space-x-2 w-full md:w-auto">
              <a 
                href="data:text/plain;charset=utf-8,QuantumShield Security Audit Report" 
                download={`${reportType.replace(/ /g, '_')}_2026.xlsx`}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded text-[10px] uppercase transition text-center flex-1 md:flex-initial"
              >
                Download XLSX
              </a>
              <a 
                href="data:application/pdf,QuantumShield Security Audit Report" 
                download={`${reportType.replace(/ /g, '_')}_2026.pdf`}
                className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded text-[10px] uppercase transition text-center flex-1 md:flex-initial"
              >
                Download PDF
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
