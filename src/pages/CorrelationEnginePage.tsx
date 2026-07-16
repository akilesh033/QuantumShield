import React, { useState } from 'react';
import { 
  Terminal, Cpu, Activity, ShieldCheck, HeartHandshake, Eye, Lock, Zap, ChevronDown, ChevronRight, AlertTriangle 
} from 'lucide-react';

export const CorrelationEnginePage: React.FC = () => {
  const [activeStage, setActiveStage] = useState<number>(1);

  const stages = [
    {
      id: 0,
      title: "Telemetry Harvest",
      icon: <Terminal className="h-5 w-5" />,
      tagline: "High-Frequency Log Convergence",
      description: "Aggregates multi-tier corporate log telemetry, including EDR core processes, Okta authentication handshakes, WAF header signatures, and cloud SIEM clusters.",
      dataStreams: [
        "Inbound firewall packet audit: API-Gateway, port 443",
        "EDR telemetry check: Root/Emulator flags on mobile client",
        "Authentication context: Session JWT signature, physical location"
      ],
      features: [
        { name: "Raw Packet Frequency", value: "9,842 e/s", status: "NORMAL" },
        { name: "Device Root Vector", value: "Flagged (Android-7.0)", status: "WARNING" },
        { name: "SSL/TLS Fingerprint", value: "JA3-e98df81ac7", status: "VERIFIED" }
      ],
      shapValues: [
        { label: "IP Anomaly Ratio", weight: 0.15 },
        { label: "OS System Alteration", weight: 0.35 },
        { label: "Login Velocity", weight: 0.05 }
      ]
    },
    {
      id: 1,
      title: "AI Correlation Engine",
      icon: <Cpu className="h-5 w-5 animate-pulse-slow" />,
      tagline: "Dynamic Cross-Entity Linking",
      description: "Applies unsupervised clustering models to correlate disjointed events. For instance, linking a VPN exit-node login to a subsequent ACH transaction requested 45 seconds later.",
      dataStreams: [
        "Cross-analyzing IP 192.42.116.12 with corporate VPN lists",
        "Assembling alert ALT-704: Linking Session Hijack to TX-9402",
        "Evaluating multi-vector correlation coefficient: score 0.94"
      ],
      features: [
        { name: "Temporal Distance", value: "14.2 seconds", status: "CRITICAL" },
        { name: "Subnet Overlap Factor", value: "0.82 (High Match)", status: "WARNING" },
        { name: "Correlated Nodes Count", value: "3 entities linked", status: "NORMAL" }
      ],
      shapValues: [
        { label: "Time-Delta Connection", weight: 0.45 },
        { label: "Subnet Threat Profile", weight: 0.30 },
        { label: "Session Signature", weight: 0.15 }
      ]
    },
    {
      id: 2,
      title: "Behavioral Analytics",
      icon: <Activity className="h-5 w-5" />,
      tagline: "Dynamic Baselining against History",
      description: "Establishes a 90-day multi-dimensional behavioral baseline for every customer. Analyzes transaction timings, normal physical locations, device footprints, and transfer sizes.",
      dataStreams: [
        "Retrieving 90-day moving average volume matrix for customer",
        "Computing geographic distance velocity: New York to Zurich",
        "Comparing active device hardware footprint to historical index"
      ],
      features: [
        { name: "Volume Deviation Score", value: "430% above median", status: "CRITICAL" },
        { name: "Geographic Velocity", value: "3,200 km/hr", status: "CRITICAL" },
        { name: "Transaction Timing Bound", value: "Normal window", status: "NORMAL" }
      ],
      shapValues: [
        { label: "Geographical Travel Impossible", weight: 0.55 },
        { label: "Volume Spike vs Average", weight: 0.35 },
        { label: "Timing Divergence", weight: 0.05 }
      ]
    },
    {
      id: 3,
      title: "Risk Engine Scoring",
      icon: <ShieldCheck className="h-5 w-5" />,
      tagline: "Probability & Impact Quantification",
      description: "Processes correlated parameters through an ensemble model (LightGBM & Deep Autoencoders) to assign a unified risk probability metric from 0 to 100.",
      dataStreams: [
        "Feeding correlated feature vectors to Autoencoder layers",
        "Evaluating Reconstruction Error: score 4.88 (threshold exceeded)",
        "Compiling absolute risk probability distribution: score 89/100"
      ],
      features: [
        { name: "Reconstruction Error", value: "4.88 (Critical)", status: "CRITICAL" },
        { name: "Ensemble Confidence", value: "94% Agreement", status: "NORMAL" },
        { name: "Weighted Anomaly Score", value: "89 / 100", status: "CRITICAL" }
      ],
      shapValues: [
        { label: "Autoencoder Loss Ratio", weight: 0.40 },
        { label: "Unsupervised Isolation", weight: 0.35 },
        { label: "Deterministic Bounds", weight: 0.15 }
      ]
    },
    {
      id: 4,
      title: "Fraud Prediction",
      icon: <AlertTriangle className="h-5 w-5" />,
      tagline: "Vector Attack Classification",
      description: "Classifies the specific fraud category. Maps threat patterns to known signatures like Account Takeover (ATO), Insider Compromise, Malware Injection, or Post-Quantum Intercept.",
      dataStreams: [
        "Mapping parameters to MITRE ATT&CK vectors",
        "Classifying threat vector signature: ATO (Account Takeover)",
        "Evaluating confidence threshold: high-risk fraud confirmed"
      ],
      features: [
        { name: "MITRE Attack T-Code", value: "T1078 - Valid Accounts", status: "CRITICAL" },
        { name: "ATO Signature Match", value: "97% Probability", status: "CRITICAL" },
        { name: "Phishing Vector Match", value: "14% Overlap", status: "NORMAL" }
      ],
      shapValues: [
        { label: "ATO Signature Weight", weight: 0.60 },
        { label: "Phishing Template Overlap", weight: 0.10 },
        { label: "Zero-Day Heuristics", weight: 0.20 }
      ]
    },
    {
      id: 5,
      title: "Decisioning Matrix",
      icon: <Lock className="h-5 w-5" />,
      tagline: "Automated Policy Assessment",
      description: "Evaluates the calculated risk score against the bank's active risk appetites, regulatory limits (SOC 2, Basel III), and customized compliance parameters.",
      dataStreams: [
        "Evaluating policy rule: Single transaction limit > $100K",
        "Flagging compliance breach: Risk score 89 exceeds SLA maximum of 75",
        "Routing incident payload to active blocking sequence"
      ],
      features: [
        { name: "SLA Risk Cap", value: "75 (Breached)", status: "CRITICAL" },
        { name: "Capital Limit Check", value: "$145K triggers MFA", status: "WARNING" },
        { name: "Compliance Override", value: "Disabled", status: "NORMAL" }
      ],
      shapValues: [
        { label: "SLA Threshold Breached", weight: 0.70 },
        { label: "Corporate Asset Tier", weight: 0.20 },
        { label: "Regulator Framework", weight: 0.05 }
      ]
    },
    {
      id: 6,
      title: "Action Recommendation",
      icon: <HeartHandshake className="h-5 w-5" />,
      tagline: "Proactive Defense Dispatcher",
      description: "Triggers real-time countermeasures. Automatically halts transfers, revokes user active session JWTs, alerts active security operations, and prepares a forensic docket.",
      dataStreams: [
        "Executing core banking API: FREEZE_TRANSACTION_TX9402",
        "Dispatching webhook event: Okta revoke active web sessions",
        "Transmitting push confirmation to verified customer device"
      ],
      features: [
        { name: "Transaction Action", value: "AUTO-BLOCKED", status: "CRITICAL" },
        { name: "OAuth Token Revocation", value: "SUCCESSFUL", status: "NORMAL" },
        { name: "Biometric Challenge Sent", value: "YES (Awaiting)", status: "WARNING" }
      ],
      shapValues: [
        { label: "Active Countermeasure Speed", weight: 0.80 },
        { label: "Session Destruction Loss", weight: 0.10 },
        { label: "Secondary Verification", weight: 0.05 }
      ]
    }
  ];

  const current = stages[activeStage];

  return (
    <div className="space-y-6 font-sans text-left">
      <div>
        <h3 className="text-xs font-bold uppercase tracking-widest text-cyan-400 font-mono">QuantumShield Heart</h3>
        <h2 className="text-xl font-bold text-white mt-1">Real-Time AI Correlation Pipeline</h2>
        <p className="text-xs text-slate-400">Track and dissect telemetry signals as they cascade through our automated decision layers.</p>
      </div>

      {/* Grid: Left Pipeline nodes, Right Explainable AI breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: Pipeline Stages Flow (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col space-y-3">
          {stages.map((stage) => {
            const isActive = activeStage === stage.id;
            const borderGlow = isActive ? 'border-cyan-500 bg-cyan-500/10 shadow-[0_0_15px_rgba(0,240,255,0.15)]' : 'border-white/5 bg-black/20 hover:border-white/10';

            return (
              <button
                key={stage.id}
                onClick={() => setActiveStage(stage.id)}
                className={`w-full text-left p-3.5 rounded-xl border transition-all duration-300 flex items-center justify-between group cursor-pointer ${borderGlow}`}
              >
                <div className="flex items-center space-x-3.5 min-w-0">
                  <div className={`p-2.5 rounded-lg transition duration-300 ${
                    isActive ? 'bg-cyan-500 text-black' : 'bg-white/5 text-slate-400 group-hover:text-cyan-300'
                  }`}>
                    {stage.icon}
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[8px] font-mono text-slate-400 uppercase tracking-widest">Stage 0{stage.id + 1}</span>
                    <h4 className="text-xs font-black text-slate-200 uppercase tracking-wider group-hover:text-white transition mt-0.5">{stage.title}</h4>
                    <p className="text-[10px] text-slate-400 group-hover:text-slate-300 transition truncate">{stage.tagline}</p>
                  </div>
                </div>
                <ChevronRight className={`h-4 w-4 transition duration-300 ${
                  isActive ? 'text-cyan-400 transform translate-x-1' : 'text-slate-600'
                }`} />
              </button>
            );
          })}
        </div>

        {/* Right Side: Deep Explainable AI View (7 Cols) */}
        <div className="lg:col-span-7 space-y-5">
          
          {/* Holographic Expanded Panel */}
          <div className="rounded-2xl glass-panel-glow border-cyan-500/30 p-6 space-y-6 relative overflow-hidden flex flex-col min-h-[480px]">
            <div className="scanner-laser"></div>
            
            {/* Stage Summary */}
            <div className="flex items-start justify-between">
              <div>
                <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 text-[9px] font-mono border border-cyan-500/30 uppercase tracking-widest">Active Inspection Node</span>
                <h3 className="text-lg font-black text-white uppercase tracking-wider mt-2.5">{current.title}</h3>
                <p className="text-xs text-cyan-400 font-mono mt-0.5">{current.tagline}</p>
              </div>
              <div className="h-10 w-10 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-300">
                {current.icon}
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed font-sans border-b border-white/5 pb-4">
              {current.description}
            </p>

            {/* Simulated Live Processing Streams */}
            <div className="space-y-2">
              <span className="block text-[9px] font-mono text-slate-400 uppercase tracking-widest">Current Stream Parsing Logs</span>
              <div className="bg-black/50 border border-white/5 rounded-lg p-3 font-mono text-[9px] text-slate-300 space-y-1.5">
                {current.dataStreams.map((stream, idx) => (
                  <div key={idx} className="flex items-center space-x-2">
                    <span className="text-cyan-400">❯</span>
                    <span className="truncate">{stream}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Extracted Features Panel */}
            <div className="space-y-3">
              <span className="block text-[9px] font-mono text-slate-400 uppercase tracking-widest">Extracted Weights Matrix</span>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {current.features.map((feat, idx) => {
                  const badgeColor = feat.status === 'CRITICAL' ? 'text-red-400 border-red-500/20 bg-red-500/10' :
                                     feat.status === 'WARNING' ? 'text-amber-400 border-amber-500/20 bg-amber-500/10' :
                                     'text-emerald-400 border-emerald-500/20 bg-emerald-500/10';

                  return (
                    <div key={idx} className="p-2.5 rounded bg-white/5 border border-white/5 text-left">
                      <span className="block text-[8px] text-slate-400 font-mono uppercase truncate">{feat.name}</span>
                      <span className="block text-xs font-black text-slate-200 font-mono mt-1">{feat.value}</span>
                      <span className={`inline-block px-1 py-0.5 text-[7px] font-bold rounded border font-mono mt-1.5 ${badgeColor}`}>
                        {feat.status}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Explainable AI SHAP values (Horizontal Bar Chart) */}
            <div className="space-y-2 pt-2 border-t border-white/5 mt-auto">
              <span className="block text-[9px] font-mono text-slate-400 uppercase tracking-widest flex items-center justify-between">
                <span>Feature Importance Attribution (SHAP Model)</span>
                <span className="text-cyan-400 uppercase">Influence Weight</span>
              </span>
              <div className="space-y-2">
                {current.shapValues.map((shap, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between text-[10px] font-mono text-slate-300">
                      <span>{shap.label}</span>
                      <span className="font-bold text-cyan-400">{(shap.weight * 100).toFixed(0)}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-cyan-500 to-cyber-blue rounded-full transition-all duration-1000" 
                        style={{ width: `${shap.weight * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
