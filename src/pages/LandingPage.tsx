import React from 'react';
import { Shield, ArrowRight, Activity, Terminal, Lock, Globe, Cpu, ChevronRight, Zap, CheckCircle2, RefreshCw } from 'lucide-react';
import { CyberGlobe } from '../components/CyberGlobe';

interface LandingPageProps {
  onLaunch: () => void;
  onWatchDemo: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onLaunch, onWatchDemo }) => {
  return (
    <div className="min-h-screen bg-cyber-navy text-slate-100 font-sans relative overflow-hidden flex flex-col">
      {/* Background glowing mesh */}
      <div className="absolute inset-0 opacity-15 pointer-events-none">
        <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] rounded-full bg-cyan-500/20 blur-[120px] animate-aurora"></div>
        <div className="absolute bottom-[20%] right-[10%] w-[600px] h-[600px] rounded-full bg-purple-500/20 blur-[150px] animate-pulse-slow"></div>
        <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-full h-full cyber-grid"></div>
      </div>

      {/* Header */}
      <header className="border-b border-white/5 bg-cyber-navy/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="h-9 w-9 rounded-lg bg-gradient-to-tr from-cyan-500 to-purple-500 p-0.5 flex items-center justify-center">
              <div className="h-full w-full rounded-lg bg-cyber-navy flex items-center justify-center">
                <Shield className="h-5 w-5 text-cyan-400" />
              </div>
            </div>
            <div>
              <span className="text-base font-black tracking-wider text-glow-cyan text-white">QUANTUM<span className="text-cyan-400">SHIELD</span></span>
              <span className="block text-[8px] text-slate-400 tracking-widest font-mono">CYBER CORRELATION PLATFORM</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-8 text-xs font-mono uppercase tracking-wider text-slate-300">
            <a href="#threat-flow" className="hover:text-cyan-400 transition">Threat Flow</a>
            <a href="#integrations" className="hover:text-cyan-400 transition">Bank Integrations</a>
            <a href="#quantum" className="hover:text-cyan-400 transition">Quantum Era</a>
            <a href="#metrics" className="hover:text-cyan-400 transition">Live Metrics</a>
          </nav>

          <div className="flex items-center space-x-4">
            <button
              onClick={onLaunch}
              className="px-4 py-1.5 rounded bg-gradient-to-r from-cyan-500 to-cyber-blue hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-bold font-mono uppercase border border-cyan-400/30 shadow-[0_0_15px_rgba(0,240,255,0.25)] transition duration-300 hover:scale-105 active:scale-95 cursor-pointer"
            >
              Launch Dashboard
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-16 pb-20 md:pt-24 md:pb-28 px-6 max-w-7xl mx-auto w-full flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero text */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-[10px] font-mono uppercase tracking-wider animate-bounce">
              <Zap className="h-3 w-3 mr-1 text-cyan-400 animate-pulse" />
              <span>Next-Gen Cybersecurity & Fraud Fusion</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-tight text-white bg-clip-text">
              AI That Understands <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-cyber-blue to-purple-400 text-glow-cyan">
                Banking Threats
              </span> <br />
              Before They Become Breaches.
            </h1>

            <p className="text-sm md:text-base text-slate-300 leading-relaxed max-w-xl">
              QuantumShield is the first enterprise cyber intelligence platform fusing real-time multi-tier security telemetry with transactional ledger anomalies. Proactively defuse account takeover, session hijacking, zero-day malware, and post-quantum cryptographic risks before capital escapes.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={onLaunch}
                className="px-6 py-3.5 rounded-lg bg-gradient-to-r from-cyan-500 via-cyber-blue to-purple-500 text-white text-xs font-bold font-mono uppercase shadow-[0_0_30px_rgba(0,240,255,0.3)] hover:shadow-[0_0_40px_rgba(0,240,255,0.45)] hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span>Launch Enterprise Console</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={onWatchDemo}
                className="px-6 py-3.5 rounded-lg glass-panel hover:bg-white/10 hover:border-cyan-400/50 text-cyan-300 text-xs font-bold font-mono uppercase transition-all duration-300 flex items-center justify-center space-x-2 border-white/10 cursor-pointer"
              >
                <span>Watch Live Demo Simulation</span>
                <Activity className="h-4 w-4 text-cyan-400 animate-pulse" />
              </button>
            </div>

            {/* Micro badges */}
            <div className="pt-6 grid grid-cols-3 gap-4 border-t border-white/5">
              <div>
                <span className="block text-xl font-bold text-white font-mono">0.4ms</span>
                <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">Correlation Latency</span>
              </div>
              <div>
                <span className="block text-xl font-bold text-white font-mono">99.98%</span>
                <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">Model Accuracy</span>
              </div>
              <div>
                <span className="block text-xl font-bold text-white font-mono">PQC-Ready</span>
                <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">NIST Lattice Compliant</span>
              </div>
            </div>
          </div>

          {/* Hero Map Visualization */}
          <div className="lg:col-span-5 h-[340px] relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 via-purple-500/5 to-transparent rounded-2xl blur-[40px] pointer-events-none"></div>
            <div className="h-full w-full scale-105 relative">
              <CyberGlobe />
            </div>
          </div>
        </div>
      </section>

      {/* Threat Flow Pipeline Overview */}
      <section id="threat-flow" className="py-20 bg-black/40 border-t border-b border-white/5 relative">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="max-w-2xl mx-auto mb-16">
            <h2 className="text-xs font-bold font-mono tracking-widest text-cyan-400 uppercase mb-2">INTELLIGENT FUSION PIPELINE</h2>
            <h3 className="text-2xl md:text-3xl font-bold text-white">How QuantumShield Defuses Compromise</h3>
            <p className="text-xs text-slate-400 mt-2">Our AI agent instantly links low-level network signals with multi-million dollar capital wire transfers to construct multi-vector threat corridors.</p>
          </div>

          {/* Flow visual */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-left relative">
            {/* Stage 1 */}
            <div className="p-5 rounded-xl glass-panel relative group hover:border-cyan-500/30 transition">
              <div className="absolute top-3 right-3 text-[10px] font-mono text-cyan-400">01</div>
              <div className="h-9 w-9 rounded bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-4 border border-cyan-500/20">
                <Terminal className="h-4 w-4" />
              </div>
              <h4 className="text-xs font-bold text-white uppercase font-mono tracking-wider mb-2">Telemetry Harvest</h4>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Aggregates real-time SIEM, firewall headers, EDR logs, identity signatures (Okta), and device posture signals continuously.
              </p>
            </div>

            {/* Stage 2 */}
            <div className="p-5 rounded-xl glass-panel relative group hover:border-purple-500/30 transition">
              <div className="absolute top-3 right-3 text-[10px] font-mono text-purple-400">02</div>
              <div className="h-9 w-9 rounded bg-purple-500/10 flex items-center justify-center text-purple-400 mb-4 border border-purple-500/20">
                <Cpu className="h-4 w-4 animate-spin" style={{ animationDuration: '6s' }} />
              </div>
              <h4 className="text-xs font-bold text-white uppercase font-mono tracking-wider mb-2">AI Correlation</h4>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Clusters concurrent low-severity signals. Connects a Tor IP connection to a subsequent high-value SWIFT transaction.
              </p>
            </div>

            {/* Stage 3 */}
            <div className="p-5 rounded-xl glass-panel relative group hover:border-amber-500/30 transition">
              <div className="absolute top-3 right-3 text-[10px] font-mono text-amber-400">03</div>
              <div className="h-9 w-9 rounded bg-amber-500/10 flex items-center justify-center text-amber-400 mb-4 border border-amber-500/20">
                <Activity className="h-4 w-4" />
              </div>
              <h4 className="text-xs font-bold text-white uppercase font-mono tracking-wider mb-2">Behavior Synthesis</h4>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Appraises current device hardware fingerprint and transaction timing bounds against a 90-day moving customer profile.
              </p>
            </div>

            {/* Stage 4 */}
            <div className="p-5 rounded-xl glass-panel-glow border-emerald-500/30 relative group hover:border-emerald-500/50 transition">
              <div className="absolute top-3 right-3 text-[10px] font-mono text-emerald-400">04</div>
              <div className="h-9 w-9 rounded bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-4 border border-emerald-500/20">
                <Lock className="h-4 w-4" />
              </div>
              <h4 className="text-xs font-bold text-white uppercase font-mono tracking-wider mb-2">Decision Engine</h4>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Executes active mitigation: blocks anomalous ACH transfers, revokes browser sessions, and prompts biometrics immediately.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Integration Logos Showcase */}
      <section id="integrations" className="py-16 px-6 max-w-7xl mx-auto w-full text-center">
        <p className="text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-6">INTEGRATES WITH LEADING CYBERSECURITY & BANKING ECOSYSTEMS</p>
        <div className="flex flex-wrap items-center justify-center gap-6 opacity-60">
          {["AWS Security", "Google Cloud Security", "Azure Sentinel", "Splunk", "CrowdStrike Falcon", "Okta Identity", "Snowflake Data Lake", "Kafka Streams"].map((logo) => (
            <div key={logo} className="px-4 py-2 bg-white/5 border border-white/5 rounded-lg text-xs font-bold font-mono text-slate-400 tracking-wider hover:bg-white/10 hover:opacity-100 transition cursor-default">
              {logo}
            </div>
          ))}
        </div>
      </section>

      {/* Quantum Center Banner preview */}
      <section id="quantum" className="py-16 bg-gradient-to-r from-purple-900/10 via-cyber-navy to-cyan-900/10 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="px-2.5 py-1 rounded bg-purple-500/20 text-purple-300 text-[10px] font-mono uppercase border border-purple-500/30 tracking-widest">Quantum-Era Shield Active</span>
            <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight mt-3">Post-Quantum Cryptography Migration</h3>
            <p className="text-xs text-slate-300 leading-relaxed mt-4">
              Legacy financial encryptions (RSA, ECDH) are highly vulnerable to Shor's algorithm. QuantumShield helps banking institutions transition to lattice-based algorithms like ML-KEM and Dilithium, actively auditing encryption assets across corporate networks.
            </p>
            <div className="flex items-center space-x-6 mt-6">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span className="text-[10px] font-mono text-slate-400">ML-KEM Compatible</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span className="text-[10px] font-mono text-slate-400">Dilithium-3 Hybrid API</span>
              </div>
            </div>
          </div>
          <div className="p-6 rounded-xl glass-panel border-purple-500/30 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-2 bg-purple-500/10 text-purple-400 rounded-bl text-[9px] font-mono border-l border-b border-purple-500/20 uppercase">
              Migration Audit Log
            </div>
            <h4 className="text-[11px] font-mono text-purple-400 uppercase tracking-widest mb-4">Post-Quantum Encryption Compliance</h4>
            <div className="space-y-2 font-mono text-[9px] text-slate-300">
              <div className="flex justify-between border-b border-white/5 pb-1">
                <span>Core Transaction Ledger</span>
                <span className="text-emerald-400">Kyber-768 Compliant</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-1">
                <span>Retail Customer DB</span>
                <span className="text-red-400">RSA-4096 (VULNERABLE)</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-1">
                <span>Interbank SWIFT GW</span>
                <span className="text-emerald-400">Dilithium-3 Hybrid</span>
              </div>
              <div className="flex justify-between pb-1">
                <span>HSM Settlement Ledger</span>
                <span className="text-amber-400">Migrating (Falcon-512)</span>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-white/5 flex justify-between items-center text-[10px] text-slate-400">
              <span>Overall PQC Readiness</span>
              <span className="font-bold text-white">77% COMPLETE</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-white/5 bg-cyber-navy py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          <div className="flex items-center space-x-3">
            <Shield className="h-5 w-5 text-cyan-400" />
            <div className="text-left">
              <p className="text-xs font-bold text-white tracking-wider font-mono">QUANTUMSHIELD CONSOLE</p>
              <p className="text-[9px] text-slate-500">© 2026 QuantumShield Technologies. All rights reserved.</p>
            </div>
          </div>
          <div className="text-xs text-slate-400 font-mono flex space-x-6">
            <a href="#" className="hover:text-cyan-400">Privacy Policy</a>
            <a href="#" className="hover:text-cyan-400">SLA Agreement</a>
            <a href="#" className="hover:text-cyan-400">SOC 2 Type II</a>
          </div>
        </div>
      </footer>
    </div>
  );
};
