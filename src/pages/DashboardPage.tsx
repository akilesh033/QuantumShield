import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, ShieldCheck, Activity, Terminal, Lock, Globe, Cpu, Zap, 
  ArrowUpRight, AlertTriangle, TrendingUp, Monitor, CheckCircle, RefreshCw 
} from 'lucide-react';
import { CyberGlobe } from '../components/CyberGlobe';
import { Transaction, TelemetryEvent, SecurityAlert } from '../mockData';

interface DashboardPageProps {
  transactions: Transaction[];
  telemetry: TelemetryEvent[];
  alerts: SecurityAlert[];
  onNavigate: (page: string) => void;
  onSelectEntity: (entityType: string, value: string) => void;
  demoActive: boolean;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ 
  transactions, 
  telemetry, 
  alerts, 
  onNavigate,
  onSelectEntity,
  demoActive
}) => {
  const [bankHealth, setBankHealth] = useState(98.6);
  const [aiRiskScore, setAiRiskScore] = useState(64);

  // Slowly drift bank health & risk score to look dynamic
  useEffect(() => {
    if (!demoActive) return;
    const interval = setInterval(() => {
      setBankHealth(prev => {
        const drift = (Math.random() - 0.5) * 0.1;
        return parseFloat(Math.min(100, Math.max(92, prev + drift)).toFixed(2));
      });
      setAiRiskScore(prev => {
        const drift = Math.random() > 0.6 ? Math.floor((Math.random() - 0.5) * 6) : 0;
        return Math.min(98, Math.max(15, prev + drift));
      });
    }, 4000);
    return () => clearInterval(interval);
  }, [demoActive]);

  // Total funds monitored simulated ticker
  const [monitoredFunds, setMonitoredFunds] = useState(4810245000);
  useEffect(() => {
    const timer = setInterval(() => {
      setMonitoredFunds(prev => prev + Math.floor(Math.random() * 800) + 10);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const totalAnomalies = alerts.filter(a => a.status === 'OPEN').length;
  const criticalThreats = alerts.filter(a => a.severity === 'CRITICAL' && a.status === 'OPEN').length;

  return (
    <div className="space-y-6 font-sans">
      {/* Top Banner Ticker */}
      <div className="flex flex-col md:flex-row md:items-center justify-between p-4 glass-panel border-cyan-500/20 rounded-xl gap-4">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 rounded bg-cyan-500/10 flex items-center justify-center text-cyan-400 border border-cyan-500/20">
            <Activity className="h-4.5 w-4.5 animate-pulse" />
          </div>
          <div>
            <span className="block text-[9px] font-mono text-slate-400 uppercase tracking-widest">Global Monitored Transactions</span>
            <span className="text-sm font-black font-mono text-glow-cyan text-cyan-300">
              ${monitoredFunds.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-6">
          <div className="text-right">
            <span className="block text-[9px] font-mono text-slate-400 uppercase tracking-widest">Active Quantum Shielding</span>
            <span className="text-xs font-mono font-bold text-purple-400 flex items-center justify-end">
              <Lock className="h-3 w-3 mr-1 animate-pulse" /> 77% Lattice Agility
            </span>
          </div>
          <div className="text-right border-l border-white/10 pl-6">
            <span className="block text-[9px] font-mono text-slate-400 uppercase tracking-widest">SOC Telemetry Flow</span>
            <span className="text-xs font-mono font-bold text-emerald-400 flex items-center justify-end">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 mr-1.5 animate-ping"></span>
              9,842 eps (Secure)
            </span>
          </div>
        </div>
      </div>

      {/* Main Grid: Row 1 Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Stat 1: AI Risk Score */}
        <div className="glass-panel-glow border-cyan-500/30 p-4 rounded-xl flex items-center justify-between relative overflow-hidden group">
          <div className="space-y-1 z-10">
            <span className="block text-[9px] font-mono text-cyan-400 uppercase tracking-widest">AI Threat Risk Factor</span>
            <span className="text-2xl font-black font-mono text-white text-glow-cyan">{aiRiskScore}%</span>
            <span className="block text-[10px] text-slate-400 font-mono">Dynamic Core Probability</span>
          </div>
          <div className="relative h-14 w-14 flex items-center justify-center">
            {/* SVG circle indicator */}
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="28" cy="28" r="22" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="4" />
              <circle 
                cx="28" 
                cy="28" 
                r="22" 
                fill="none" 
                stroke="#00f0ff" 
                strokeWidth="4" 
                strokeDasharray={`${2 * Math.PI * 22}`}
                strokeDashoffset={`${2 * Math.PI * 22 * (1 - aiRiskScore / 100)}`}
                className="transition-all duration-1000"
              />
            </svg>
            <Cpu className="h-5 w-5 text-cyan-400 absolute animate-pulse-slow" />
          </div>
        </div>

        {/* Stat 2: Active Incidents */}
        <div className="glass-panel-red-glow border-red-500/30 p-4 rounded-xl flex items-center justify-between relative overflow-hidden">
          <div className="space-y-1">
            <span className="block text-[9px] font-mono text-red-400 uppercase tracking-widest">Sec Anomalies Triggered</span>
            <span className="text-2xl font-black font-mono text-white text-glow-red">{totalAnomalies} Open</span>
            <span className="block text-[10px] text-slate-400 font-mono flex items-center text-red-400/80">
              <AlertTriangle className="h-3 w-3 mr-1" /> {criticalThreats} Critical Risk vectors
            </span>
          </div>
          <div className="p-3 rounded bg-red-500/10 border border-red-500/20 text-red-400">
            <ShieldAlert className="h-6 w-6 animate-pulse" />
          </div>
        </div>

        {/* Stat 3: Bank Health */}
        <div className="glass-panel-green-glow border-emerald-500/20 p-4 rounded-xl flex items-center justify-between">
          <div className="space-y-1">
            <span className="block text-[9px] font-mono text-emerald-400 uppercase tracking-widest">Bank Ledger Posture</span>
            <span className="text-2xl font-black font-mono text-white text-glow-emerald">{bankHealth}%</span>
            <span className="block text-[10px] text-slate-400 font-mono">Zero Trust Compliance Score</span>
          </div>
          <div className="p-3 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
            <ShieldCheck className="h-6 w-6" />
          </div>
        </div>

        {/* Stat 4: Fast Navigation Widget */}
        <div className="glass-panel hover:border-cyan-500/30 transition p-4 rounded-xl flex flex-col justify-between cursor-pointer" onClick={() => onNavigate('correlation-engine')}>
          <div className="flex justify-between items-start">
            <div>
              <span className="block text-[9px] font-mono text-purple-400 uppercase tracking-widest">AI Correlation Tunnel</span>
              <span className="text-sm font-bold text-white mt-1 block">Inspect Model</span>
            </div>
            <ArrowUpRight className="h-4 w-4 text-slate-500" />
          </div>
          <div className="pt-2 border-t border-white/5 mt-2 flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>Correlation Stages</span>
            <span className="text-cyan-400 font-bold">7 active layers</span>
          </div>
        </div>
      </div>

      {/* Row 2: Cyber Map + Telemetry Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Cyber Threat Globe Map (8 Cols) */}
        <div className="lg:col-span-8 h-[360px]">
          <CyberGlobe />
        </div>

        {/* Live Threat Alert Feed (4 Cols) */}
        <div className="lg:col-span-4 glass-panel rounded-xl p-5 flex flex-col h-[360px] border-white/5">
          <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-3">
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Real-Time Alerts Feed</h4>
              <p className="text-[9px] text-slate-400">Continuous risk evaluation updates</p>
            </div>
            <span className="px-1.5 py-0.5 text-[8px] bg-red-500/20 text-red-400 border border-red-500/30 rounded font-mono font-bold animate-pulse">
              LIVE BROADCAST
            </span>
          </div>

          <div className="flex-1 overflow-y-auto space-y-2.5">
            {alerts.length === 0 ? (
              <div className="h-full flex items-center justify-center text-slate-500 text-xs font-mono">
                No active security warnings
              </div>
            ) : (
              alerts.map((alt) => {
                const isCrit = alt.severity === 'CRITICAL' || alt.severity === 'HIGH';
                const sevColor = isCrit ? 'text-red-400 bg-red-500/10 border-red-500/20' : 'text-amber-400 bg-amber-500/10 border-amber-500/20';

                return (
                  <div 
                    key={alt.id}
                    onClick={() => {
                      onSelectEntity('customer', alt.affectedEntities[0] || '');
                      onNavigate('investigation');
                    }}
                    className="p-2.5 rounded bg-white/5 border border-white/5 hover:border-cyan-500/20 transition group flex flex-col text-left space-y-1 cursor-pointer"
                  >
                    <div className="flex items-center justify-between">
                      <span className={`px-1.5 py-0.5 text-[8px] font-mono font-bold rounded border ${sevColor}`}>
                        {alt.id} / {alt.severity}
                      </span>
                      <span className="text-[8px] text-slate-500 font-mono">{new Date(alt.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span>
                    </div>
                    <p className="text-[11px] font-bold text-slate-200 group-hover:text-cyan-300 transition duration-150">
                      {alt.title}
                    </p>
                    <p className="text-[9px] text-slate-400 truncate leading-normal">
                      {alt.description}
                    </p>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Row 3: Live Telemetry Stream + High-Risk Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Telemetry Log Stream (6 Cols) */}
        <div className="lg:col-span-6 glass-panel rounded-xl p-5 flex flex-col h-[350px] border-white/5">
          <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-3">
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono flex items-center">
                <Terminal className="h-3.5 w-3.5 mr-2 text-cyan-400 animate-pulse" />
                CYBER TELEMETRY STACK
              </h4>
              <p className="text-[9px] text-slate-400">SIEM / EDR / Auth audit gateways</p>
            </div>
            <span className="text-[10px] font-mono text-cyan-400 font-bold flex items-center">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 mr-1.5 animate-ping"></span>
              Streaming logs
            </span>
          </div>

          <div className="flex-1 overflow-y-auto space-y-1.5 font-mono text-[10px] text-slate-300">
            {telemetry.map((tel) => {
              const srcColors = {
                SIEM: 'text-purple-400',
                EDR: 'text-red-400',
                FIREWALL: 'text-amber-400',
                VPN: 'text-blue-400',
                API_GATEWAY: 'text-cyan-400',
                OKTA: 'text-pink-400',
                CORE_BANKING: 'text-emerald-400'
              };

              const sevBg = tel.severity === 'CRITICAL' ? 'bg-red-500/15 text-red-300 border border-red-500/30' : 
                            tel.severity === 'HIGH' ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30' :
                            'bg-white/5 text-slate-400';

              return (
                <div key={tel.id} className="p-2 bg-black/30 border border-white/5 hover:border-white/10 rounded flex items-start space-x-2">
                  <span className={`font-bold shrink-0 w-[80px] ${(srcColors as any)[tel.source] || 'text-cyan-400'}`}>
                    [{tel.source}]
                  </span>
                  <div className="flex-1 min-w-0">
                    <span className="text-slate-400 text-[9px] mr-2">
                      {new Date(tel.timestamp).toLocaleTimeString()}
                    </span>
                    <span className={`px-1 rounded text-[8px] mr-2 uppercase ${sevBg}`}>
                      {tel.severity}
                    </span>
                    <p className="mt-0.5 text-slate-200 leading-normal truncate">{tel.details}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Dynamic Ledger Transactions (6 Cols) */}
        <div className="lg:col-span-6 glass-panel rounded-xl p-5 flex flex-col h-[350px] border-white/5">
          <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-3">
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono flex items-center">
                <TrendingUp className="h-3.5 w-3.5 mr-2 text-cyan-400" />
                DIVERGENT FINANCIAL LEDGER
              </h4>
              <p className="text-[9px] text-slate-400">High-risk capital moves & correlation anomalies</p>
            </div>
            <span className="text-[10px] font-mono text-slate-400">Updated seconds ago</span>
          </div>

          <div className="flex-1 overflow-y-auto space-y-2">
            {transactions.map((tx) => {
              const isHighRisk = tx.riskScore > 70;
              const riskColor = isHighRisk ? 'text-red-400 font-bold bg-red-500/10' : 'text-slate-300';
              const statusStyle = tx.status === 'APPROVED' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25' :
                                  tx.status === 'BLOCKED' ? 'bg-red-500/10 text-red-400 border-red-500/25' :
                                  'bg-amber-500/10 text-amber-400 border-amber-500/25';

              return (
                <div 
                  key={tx.id} 
                  onClick={() => {
                    onSelectEntity('customer', tx.customerName);
                    onNavigate('investigation');
                  }}
                  className="p-2.5 bg-black/20 border border-white/5 hover:border-cyan-500/15 rounded-lg flex items-center justify-between group transition cursor-pointer"
                >
                  <div className="flex items-center space-x-3 min-w-0">
                    <div className={`p-2 rounded bg-white/5 group-hover:bg-cyan-500/10 group-hover:text-cyan-300 transition duration-150`}>
                      <span className="text-[10px] font-bold font-mono text-slate-400 group-hover:text-cyan-400">{tx.id}</span>
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-200 truncate group-hover:text-white transition duration-150">{tx.customerName}</p>
                      <p className="text-[10px] text-slate-400 font-mono mt-0.5 flex items-center truncate">
                        {tx.type} • {tx.location.split('(')[0]}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 shrink-0 text-right font-mono">
                    <div>
                      <span className={`text-xs ${riskColor}`}>${tx.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                      <div className="text-[8px] text-slate-500 mt-0.5 flex items-center justify-end">
                        Risk Factor: <span className={`ml-1 font-bold ${tx.riskScore > 70 ? 'text-red-400' : 'text-slate-400'}`}>{tx.riskScore}%</span>
                      </div>
                    </div>
                    <span className={`px-2 py-0.5 text-[8px] rounded border font-bold ${statusStyle}`}>
                      {tx.status}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
