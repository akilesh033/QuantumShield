import React from 'react';
import { Shield, ShieldAlert, Cpu, Terminal, Layers, Eye, RefreshCw, AlertTriangle, AlertCircle } from 'lucide-react';

export const ThreatIntelPage: React.FC = () => {
  // Static lists for high visual impact
  const liveCampaigns = [
    { title: "G0128 (Lazarus Variant)", status: "ACTIVE SCANNING", target: "ACH Clearings SWIFT", vectors: "T1588, T1078", color: "text-red-400 bg-red-500/10 border-red-500/20" },
    { title: "UNC2847 (TeaBot / Anubis)", status: "MOBILE INJECTS", target: "Retail Android Ports", vectors: "T1456, T1539", color: "text-amber-400 bg-amber-500/10 border-amber-500/20" },
    { title: "CozyBear (API Hijack)", status: "SESSION EXFILTRATE", target: "Core Wealth Auth Token", vectors: "T1539", color: "text-purple-400 bg-purple-500/10 border-purple-500/20" }
  ];

  const iocs = [
    { type: "IP Address", value: "185.220.101.44 (Tor Node)", severity: "CRITICAL", status: "BLACKLISTED", date: "2026-07-16" },
    { type: "IP Address", value: "192.42.116.12 (Commercial Proxy)", severity: "HIGH", status: "FLAGGED", date: "2026-07-16" },
    { type: "Browser Signature", value: "UA: HeadlessChromium_2408c", severity: "CRITICAL", status: "BLOCKED", date: "2026-07-15" },
    { type: "File Hash SHA-256", value: "ae8df1a7709cf886d4bcf8912e77b", severity: "MEDIUM", status: "QUARANTINED", date: "2026-07-14" },
    { type: "SSL/TLS Cert Hash", value: "JA3: 3b50593b4ff441fdb89", severity: "HIGH", status: "INTERCEPTED", date: "2026-07-14" }
  ];

  const darkWebAlerts = [
    { source: "RaidForums Dump", details: "Leaked credentials matching domain employee logins (@quantumshield.bank)", priority: "CRITICAL", date: "2 Hours ago" },
    { source: "HackerOne Disclosure", details: "Zero-day vulnerability disclosed on generic HSM API middleware", priority: "HIGH", date: "1 Day ago" },
    { source: "Exploit.in", details: "Corporate wealth account holder coordinates being sold in batches", priority: "HIGH", date: "2 Days ago" }
  ];

  return (
    <div className="space-y-6 font-sans text-left">
      <div>
        <h3 className="text-xs font-bold uppercase tracking-widest text-cyan-400 font-mono">MITRE ATT&CK Alignments</h3>
        <h2 className="text-xl font-bold text-white mt-1">Threat Intelligence Matrix</h2>
        <p className="text-xs text-slate-400">Track cyber threat actor profiles, Indicators of Compromise (IOC), and continuous Dark Web leak audits.</p>
      </div>

      {/* Row 1: Attack campaigns (3 Columns) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {liveCampaigns.map((camp, idx) => (
          <div key={idx} className="glass-panel p-5 rounded-xl flex flex-col space-y-3 relative overflow-hidden border-white/5">
            <div className="flex justify-between items-center">
              <span className={`px-2 py-0.5 text-[8px] font-mono font-bold rounded border ${camp.color}`}>
                {camp.status}
              </span>
              <span className="text-[10px] text-slate-500 font-mono uppercase">Campaign #{idx + 1}</span>
            </div>
            <h4 className="text-sm font-black text-slate-200 uppercase tracking-wider">{camp.title}</h4>
            <div className="space-y-1 text-[10px] font-mono">
              <div className="flex justify-between">
                <span className="text-slate-500">Asset Target:</span>
                <span className="text-slate-300">{camp.target}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">MITRE Vectors:</span>
                <span className="text-red-400 font-bold">{camp.vectors}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Row 2: MITRE ATT&CK Interactive View */}
      <div className="glass-panel rounded-xl p-5 border-white/5 space-y-4">
        <div className="flex items-center justify-between border-b border-white/5 pb-3">
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">MITRE ATT&CK Matrix Core Framework</h4>
            <p className="text-[10px] text-slate-400">Current detection matrix coverage status aligned to enterprise security controls</p>
          </div>
          <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[9px] font-mono">
            Active Shield Compliance: 91%
          </span>
        </div>

        {/* Flat abstract layout representation of MITRE steps */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          {[
            { phase: "Initial Access", technique: "T1190 - Exploit Facing App", covered: true, details: "WAF rate limiting & TLS signature validations active." },
            { phase: "Execution", technique: "T1204 - User Execution", covered: true, details: "EDR process verification triggers high risk score limits." },
            { phase: "Credential Access", technique: "T1110 - Brute Force Clusters", covered: true, details: "Okta Multi-tier authentication challenge enforced." },
            { phase: "Collection", technique: "T1539 - Session Cookie Theft", covered: true, details: "Hardware canvas fingerprinting & active TLS validation." },
            { phase: "Exfiltration", technique: "T1048 - Capital SWIFT Transfer", covered: false, warning: true, details: "Requires continuous transactional ledger correlation." }
          ].map((item, i) => {
            const borderStyle = item.warning ? 'border-amber-500/30 bg-amber-500/5' : 'border-emerald-500/30 bg-emerald-500/5';
            const statusText = item.warning ? 'SLA DEFLECTION CAP' : 'SECURELY COVERED';
            const statusColor = item.warning ? 'text-amber-400' : 'text-emerald-400';

            return (
              <div key={i} className={`p-3 rounded-lg border text-left flex flex-col justify-between min-h-[140px] ${borderStyle}`}>
                <div>
                  <span className="block text-[8px] font-mono text-slate-400 uppercase tracking-widest">Phase 0{i + 1} • {item.phase}</span>
                  <span className="block text-[11px] font-bold text-slate-200 font-mono mt-1">{item.technique}</span>
                  <p className="text-[9px] text-slate-400 leading-relaxed mt-2">{item.details}</p>
                </div>
                <span className={`block text-[8px] font-mono font-bold uppercase mt-3 ${statusColor}`}>
                  ● {statusText}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Row 3: IOC Database (6 Cols) + Dark Web Alerts (6 Cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Indicators of Compromise (IOC) */}
        <div className="lg:col-span-7 glass-panel rounded-xl p-5 flex flex-col h-[340px] border-white/5">
          <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-3">
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Active IOC Database</h4>
              <p className="text-[9px] text-slate-400">Blocked and flagged parameters updated globally</p>
            </div>
            <button className="p-1 text-slate-400 hover:text-white transition">
              <RefreshCw className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto space-y-2 text-[10px] font-mono">
            {iocs.map((ioc, idx) => {
              const badge = ioc.severity === 'CRITICAL' ? 'bg-red-500/10 text-red-400 border-red-500/20' : 'bg-amber-500/10 text-amber-400 border-amber-500/20';
              const statusStyle = ioc.status === 'BLACKLISTED' || ioc.status === 'BLOCKED' ? 'text-red-400' : 'text-slate-400';

              return (
                <div key={idx} className="p-2.5 bg-black/30 border border-white/5 rounded flex items-center justify-between">
                  <div>
                    <span className="text-slate-500 mr-2">[{ioc.type}]</span>
                    <span className="text-slate-200 font-bold">{ioc.value}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className={`px-1 rounded text-[8px] font-bold border ${badge}`}>{ioc.severity}</span>
                    <span className={`font-bold uppercase text-[9px] ${statusStyle}`}>{ioc.status}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Dark Web Audits */}
        <div className="lg:col-span-5 glass-panel rounded-xl p-5 flex flex-col h-[340px] border-white/5">
          <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-3">
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Dark Web Leak Feeds</h4>
              <p className="text-[9px] text-slate-400">Monitoring underground database dumps & paste sites</p>
            </div>
            <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse"></span>
          </div>

          <div className="flex-1 overflow-y-auto space-y-3">
            {darkWebAlerts.map((leak, idx) => (
              <div key={idx} className="p-3 bg-red-500/5 border border-red-500/10 hover:border-red-500/20 rounded-lg text-left flex items-start space-x-3 transition">
                <AlertCircle className="h-4 w-4 text-red-400 shrink-0 mt-0.5 animate-pulse" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-mono font-bold text-red-400 uppercase tracking-widest">{leak.source}</span>
                    <span className="text-[8px] font-mono text-slate-500">{leak.date}</span>
                  </div>
                  <p className="text-[11px] text-slate-300 mt-1 leading-normal">
                    {leak.details}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
