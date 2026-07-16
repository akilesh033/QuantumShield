import React from 'react';
import { Layers, Database, ShieldAlert, Cpu, Lock, Network, Share2, Activity, Terminal } from 'lucide-react';

export const ArchitecturePage: React.FC = () => {
  const integrationLogos = [
    "AWS KMS", "GCP Sentinel", "Azure EventHub", "Splunk HEC", "CrowdStrike Falcon", "Okta SCIM", "Kafka Pipelines", "Snowflake Ledger", "IBM QRadar"
  ];

  return (
    <div className="space-y-6 font-sans text-left">
      <div>
        <h3 className="text-xs font-bold uppercase tracking-widest text-cyan-400 font-mono">Core Topology Systems</h3>
        <h2 className="text-xl font-bold text-white mt-1">QuantumShield Platform Architecture</h2>
        <p className="text-xs text-slate-400">Map and review the automated data paths feeding from banking ledgers down to defense actuators.</p>
      </div>

      {/* Row 1: The Interactive Layer Diagram */}
      <div className="glass-panel-glow border-cyan-500/20 rounded-2xl p-6 relative overflow-hidden">
        <div className="scanner-laser"></div>

        <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
          <div className="flex items-center space-x-2">
            <Layers className="h-5 w-5 text-cyan-400" />
            <h4 className="text-sm font-black text-slate-200 uppercase tracking-widest font-mono">End-To-End Security Pipeline Topology</h4>
          </div>
          <span className="text-[9px] font-mono text-cyan-400 font-bold uppercase animate-pulse">Flowing Data Streams Active</span>
        </div>

        {/* 4 layer block stack, showing flow from left-to-right (or top-to-bottom on mobile) */}
        <div className="space-y-4">
          {[
            {
              layer: "Layer 01 - Data Harvest Layer (Ingress Gateway)",
              icon: <Database className="h-5 w-5 text-purple-400" />,
              details: "Direct webhook and gRPC hooks into Core Banking SWIFT networks, SIEM syslog forwarders, EDR process audit queues, and Okta identity authentication brokers.",
              engines: ["Apache Kafka", "AWS EventBridge", "Splunk Forwarder"]
            },
            {
              layer: "Layer 02 - Real-Time AI Correlation Engine",
              icon: <Cpu className="h-5 w-5 text-cyan-400 animate-spin" style={{ animationDuration: '8s' }} />,
              details: "Performs real-time entity matching. Clusters concurrent logs under a single unified risk trace. Calculates spatial and temporal anomalies within milliseconds.",
              engines: ["QuantumShield Core Model", "Isolation Forests", "Ensemble XGBoost"]
            },
            {
              layer: "Layer 03 - Post-Quantum Cryptographic Verification Center",
              icon: <Lock className="h-5 w-5 text-amber-400 animate-pulse" />,
              details: "Secures in-transit database links. Translates traditional certificates into lattice-based post-quantum cryptography algorithms (Kyber-768/Dilithium).",
              engines: ["Kyber-768 FIPS", "Dilithium-3 Hybrid Core"]
            },
            {
              layer: "Layer 04 - Automated Actuator & Visualization Deck",
              icon: <Terminal className="h-5 w-5 text-emerald-400" />,
              details: "Executes automated risk mitigation. Invokes core banking API blocks, revokes OAuth JWT tokens, pushes step-up biometric verification, and serves the SOC console.",
              engines: ["FastAPI Ready Outbound", "Websockets Inbound", "Core Bank Gateways"]
            }
          ].map((item, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-black/40 border border-white/5 hover:border-cyan-500/20 transition flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start space-x-4">
                <div className="p-2.5 rounded bg-white/5 border border-white/10 shrink-0">
                  {item.icon}
                </div>
                <div>
                  <h5 className="text-xs font-black text-white font-mono uppercase tracking-wide">{item.layer}</h5>
                  <p className="text-[11px] text-slate-400 leading-relaxed mt-1">{item.details}</p>
                </div>
              </div>

              {/* Engine badges */}
              <div className="flex flex-wrap gap-1.5 shrink-0 md:justify-end">
                {item.engines.map((eng) => (
                  <span key={eng} className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[8px] font-mono text-slate-400 uppercase">
                    {eng}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Row 2: Integrations Grid */}
      <div className="glass-panel rounded-xl p-5 border-white/5 space-y-4">
        <div>
          <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Compatible Security & Banking Systems</h4>
          <p className="text-[10px] text-slate-400">QuantumShield features out-of-the-box native API connectors into major clouds and security databases.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {integrationLogos.map((logo) => (
            <div key={logo} className="p-3 bg-black/30 border border-white/5 rounded-lg text-center font-mono text-[10px] text-slate-400 hover:text-white hover:border-cyan-500/25 transition cursor-default">
              {logo}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
