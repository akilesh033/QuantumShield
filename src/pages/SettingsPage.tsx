import React, { useState } from 'react';
import { Key, Shield, Eye, Bell, Layers, Lock, Cpu, Check } from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const [apiKey, setApiKey] = useState('qs_live_3b50593b4ff441fdb89de0a87a8b6883');
  const [showKey, setShowKey] = useState(false);
  const [copied, setCopied] = useState(false);

  const triggerCopy = () => {
    navigator.clipboard.writeText(apiKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const auditLogs = [
    { action: "API_KEY_ROTATED", operator: "analyst@quantumshield.bank", ip: "192.168.1.42", date: "2026-07-16 12:40" },
    { action: "POLICY_OVERRIDE_DISABLED", operator: "ciso@quantumshield.bank", ip: "10.0.4.15", date: "2026-07-15 16:32" },
    { action: "MFA_BYPASS_ATTEMPT_BLOCKED", operator: "SYSTEM_DECISION", ip: "72.14.213.99", date: "2026-07-15 11:15" },
    { action: "SWIFT_GATEWAY_COMPLIANCE_PASS", operator: "SYSTEM_DECISION", ip: "CORE_LEGER", date: "2026-07-15 08:00" }
  ];

  return (
    <div className="space-y-6 font-sans text-left">
      <div>
        <h3 className="text-xs font-bold uppercase tracking-widest text-cyan-400 font-mono">Platform Configurations</h3>
        <h2 className="text-xl font-bold text-white mt-1">Platform Settings & Audit Logs</h2>
        <p className="text-xs text-slate-400">Control active defense profiles, manage API credentials, and review administrative audit trails.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: API and Security Configurations (6 Cols) */}
        <div className="lg:col-span-6 space-y-6">
          {/* API Key Management */}
          <div className="glass-panel p-5 rounded-xl border-white/5 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono flex items-center">
              <Key className="h-4 w-4 mr-2 text-cyan-400" />
              API Integration Access Credentials
            </h4>
            <p className="text-xs text-slate-400 leading-normal">
              Utilize this cryptographically secure bearer token to integrate QuantumShield's real-time risk verdicts into your custom edge API gateways or backends.
            </p>

            <div className="space-y-2">
              <label className="block text-[9px] font-mono text-slate-500 uppercase tracking-widest">Active API Key</label>
              <div className="flex items-center space-x-2">
                <input
                  type={showKey ? "text" : "password"}
                  value={apiKey}
                  readOnly
                  className="flex-1 bg-black/40 border border-white/10 rounded-lg py-2 px-3 text-xs text-cyan-400 font-mono focus:outline-none"
                />
                <button
                  onClick={() => setShowKey(!showKey)}
                  className="px-3 py-2 bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 rounded-lg text-xs font-mono transition cursor-pointer"
                >
                  {showKey ? "HIDE" : "SHOW"}
                </button>
                <button
                  onClick={triggerCopy}
                  className="px-3 py-2 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-lg text-xs font-mono transition cursor-pointer"
                >
                  {copied ? <Check className="h-4 w-4" /> : "COPY"}
                </button>
              </div>
            </div>
          </div>

          {/* Security policy sliders */}
          <div className="glass-panel-glow border-purple-500/20 p-5 rounded-xl space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono flex items-center">
              <Lock className="h-4 w-4 mr-2 text-purple-400 animate-pulse" />
              Real-Time Defense Policy Thresholds
            </h4>
            <p className="text-xs text-slate-400">
              Customize risk thresholds at which automatic blocking is triggered.
            </p>

            <div className="space-y-4 text-xs font-mono">
              <div className="space-y-1.5">
                <div className="flex justify-between text-slate-300">
                  <span>SWIFT Wire Transfer limit block</span>
                  <span className="text-cyan-400 font-bold">Score ≥ 75</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-purple-500 rounded-full" style={{ width: '75%' }}></div>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-slate-300">
                  <span>Rooted OS session restrictions</span>
                  <span className="text-cyan-400 font-bold">Enforced (Always)</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-cyan-500 rounded-full" style={{ width: '100%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Audit Logs (6 Cols) */}
        <div className="lg:col-span-6 glass-panel rounded-xl p-5 border-white/5 flex flex-col h-full min-h-[300px]">
          <div className="flex justify-between items-center border-b border-white/5 pb-3 mb-4">
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Administrative Audit Logs</h4>
              <p className="text-[9px] text-slate-400">Chronological list of staff actions on platform settings</p>
            </div>
            <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[8px] font-mono font-bold">
              COMPLIANT
            </span>
          </div>

          <div className="flex-1 overflow-y-auto space-y-2.5 font-mono text-[10px]">
            {auditLogs.map((log, idx) => (
              <div key={idx} className="p-2.5 bg-black/30 border border-white/5 rounded-lg text-left space-y-1">
                <div className="flex justify-between">
                  <span className="text-cyan-400 font-bold">{log.action}</span>
                  <span className="text-slate-500">{log.date}</span>
                </div>
                <div className="flex justify-between text-[9px] text-slate-400">
                  <span>Operator: {log.operator}</span>
                  <span>IP: {log.ip}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
