import React, { useState } from 'react';
import { 
  Search, ShieldAlert, Calendar, MapPin, Monitor, Globe, FileText, Check, AlertTriangle, 
  Send, User, Smartphone, Key, DollarSign, ArrowRight, Download, Eye, Terminal, Play 
} from 'lucide-react';

interface InvestigationPageProps {
  initialSearchVal: string;
}

export const InvestigationPage: React.FC<InvestigationPageProps> = ({ initialSearchVal }) => {
  const [searchQuery, setSearchQuery] = useState(initialSearchVal || "Alexander Wright");
  const [actionDone, setActionDone] = useState<string | null>(null);

  // Pre-loaded profile data for direct interaction
  const PROFILES: Record<string, any> = {
    "alexander wright": {
      name: "Alexander Wright",
      id: "CUST-4912",
      email: "a.wright@wright-holdings.ch",
      tier: "Corporate Wealth Tier",
      riskScore: 89,
      aiSummary: "Multiple low-severity security flags converged within a 15-minute window. An anomaly travel alert (login from Zurich and NY simultaneously) occurred shortly before a high-value SWIFT request ($145,000) was issued via a known proxy/VPN subnet. Recommended actions: Block transaction, freeze active session, force biometric re-challenge.",
      mitreCodes: ["T1078 - Valid Accounts", "T1110 - Brute Force"],
      device: {
        os: "macOS 14.4 (Sonoma)",
        browser: "Safari 17.2",
        ip: "192.42.116.12 (Commercial Proxy/VPN)",
        location: "Zurich, CH (via VPN: New York, US)",
        vpn: true,
        rooted: false,
        trustScore: 32
      },
      history: [
        { time: "14:32:10Z", event: "SWIFT Transfer $145,000 Requested to Wire #9322", severity: "CRITICAL", source: "CORE_BANKING" },
        { time: "14:31:05Z", event: "Impossible Travel Flag: Dual authentication sessions detected", severity: "HIGH", source: "VPN" },
        { time: "14:28:12Z", event: "Successful Okta authorization: JWT sign-in", severity: "INFO", source: "OKTA" },
        { time: "14:15:30Z", event: "Inbound packet log matching Tor exit subnet", severity: "LOW", source: "FIREWALL" }
      ]
    },
    "sophia martinez": {
      name: "Sophia Martinez",
      id: "CUST-8831",
      email: "sophia.m@gmail.com",
      tier: "Retail Gold Tier",
      riskScore: 65,
      aiSummary: "The host mobile client accessed banking portals from an Android device running a customized, rooted firmware. EDR agents reported an active teaBot/Anubis banking trojan overlay warning. Transfer amount was standard but device integrity breaches trigger high risk.",
      mitreCodes: ["T1456 - Root/Jailbreak Anomaly"],
      device: {
        os: "Android 13.0 (Custom ROM)",
        browser: "Chrome Mobile 120",
        ip: "82.165.41.9",
        location: "London, UK",
        vpn: false,
        rooted: true,
        trustScore: 44
      },
      history: [
        { time: "14:28:45Z", event: "ATM withdrawal request initiated via NFC tap", severity: "HIGH", source: "CORE_BANKING" },
        { time: "14:27:12Z", event: "EDR Agent reports rooted OS flag (su binary present)", severity: "HIGH", source: "EDR" },
        { time: "14:25:00Z", event: "Normal API handshake: Account Balance check", severity: "INFO", source: "API_GATEWAY" }
      ]
    },
    "marcus vance": {
      name: "Marcus Vance",
      id: "CUST-3021",
      email: "marcus.v@vance-logistics.com",
      tier: "Corporate Premium",
      riskScore: 94,
      aiSummary: "Critical session token hijack alert. A mid-session shift in physical coordinates and TLS hardware fingerprint signature was caught on an active $54,000 ACH transaction. The transaction was automatically intercepted and blocked.",
      mitreCodes: ["T1539 - Steal Web Session Cookie", "T1428 - Man-in-the-Middle"],
      device: {
        os: "Windows 11 Enterprise",
        browser: "Edge 121 (Shifted to Headless Chromium)",
        ip: "64.120.44.11",
        location: "Chicago, US",
        vpn: false,
        rooted: false,
        trustScore: 12
      },
      history: [
        { time: "13:58:12Z", event: "ACH Payout $54,000 Blocked automatically by AI Engine", severity: "CRITICAL", source: "CORE_BANKING" },
        { time: "13:57:44Z", event: "Session signature shift: Hardware canvas fingerprints diverged", severity: "CRITICAL", source: "API_GATEWAY" },
        { time: "13:42:10Z", event: "Okta authentication session established from trusted client", severity: "INFO", source: "OKTA" }
      ]
    }
  };

  // Safe normalization
  const normalizedKey = searchQuery.toLowerCase().trim();
  const profile = PROFILES[normalizedKey] || PROFILES["alexander wright"];

  const handleAction = (act: string) => {
    setActionDone(act);
    setTimeout(() => {
      setActionDone(null);
    }, 4000);
  };

  return (
    <div className="space-y-6 font-sans text-left">
      {/* Title & Interactive Search */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest text-cyan-400 font-mono">SOC Investigations Portal</h3>
          <h2 className="text-xl font-bold text-white mt-1">Cyber Forensics & Incident Workbench</h2>
        </div>

        {/* Quick Profiles Switch */}
        <div className="flex items-center space-x-2">
          <span className="text-[10px] font-mono text-slate-400">SELECT SAMPLE INCIDENT:</span>
          {Object.keys(PROFILES).map((p) => (
            <button
              key={p}
              onClick={() => setSearchQuery(PROFILES[p].name)}
              className={`px-2.5 py-1 text-[9px] font-mono font-bold uppercase border rounded transition duration-200 cursor-pointer ${
                normalizedKey === p
                  ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50'
                  : 'bg-white/5 text-slate-400 border-white/5 hover:bg-white/10'
              }`}
            >
              {PROFILES[p].name.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Deep Search Panel */}
      <div className="glass-panel p-4 rounded-xl flex items-center space-x-3 border-white/5">
        <Search className="h-5 w-5 text-cyan-400 animate-pulse" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Query by customer name, account number, device UUID, or IP..."
          className="flex-1 bg-transparent text-sm text-white placeholder-slate-400 focus:outline-none"
        />
        <button
          onClick={() => {}}
          className="px-4 py-1.5 rounded bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold font-mono uppercase tracking-wider transition cursor-pointer"
        >
          Audit System
        </button>
      </div>

      {/* Main Profile Breakdown Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Hand: Customer Info, Risk & AI Narrative (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Holographic identity Card */}
          <div className="rounded-xl glass-panel p-5 space-y-4 border-white/5">
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                  <User className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white leading-tight">{profile.name}</h4>
                  <span className="text-[10px] font-mono text-cyan-400">{profile.id} • {profile.tier}</span>
                </div>
              </div>
              <span className={`px-2 py-0.5 text-[9px] font-mono font-bold rounded border ${
                profile.riskScore > 75 
                  ? 'bg-red-500/20 text-red-400 border-red-500/30 shadow-[0_0_10px_rgba(255,55,95,0.15)]'
                  : 'bg-amber-500/20 text-amber-400 border-amber-500/30'
              }`}>
                RISK: {profile.riskScore}%
              </span>
            </div>

            <div className="space-y-2 border-t border-white/5 pt-3 font-mono text-[10px]">
              <div className="flex justify-between">
                <span className="text-slate-400">Primary Email:</span>
                <span className="text-slate-200">{profile.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Account Status:</span>
                <span className="text-emerald-400 font-bold flex items-center">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 mr-1.5"></span>
                  Active Shielding
                </span>
              </div>
            </div>
          </div>

          {/* AI Automated Correlation Narrative */}
          <div className="rounded-xl glass-panel-glow border-purple-500/30 p-5 space-y-4 relative overflow-hidden">
            <div className="scanner-laser"></div>
            <div className="flex items-center space-x-2">
              <Terminal className="h-4.5 w-4.5 text-purple-400 animate-pulse" />
              <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Quantum AI Automated Narrative</h4>
            </div>
            
            <p className="text-xs text-slate-300 leading-relaxed font-sans bg-black/40 p-3 rounded-lg border border-white/5">
              {profile.aiSummary}
            </p>

            <div className="space-y-1.5">
              <span className="block text-[8px] font-mono text-slate-400 uppercase tracking-widest">Matched MITRE ATT&CK Frameworks</span>
              <div className="flex flex-wrap gap-1">
                {profile.mitreCodes.map((code: string) => (
                  <span key={code} className="px-2 py-0.5 text-[9px] bg-red-500/10 text-red-300 border border-red-500/20 font-mono rounded">
                    {code}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Suggested Forensic Remediation Actions */}
          <div className="rounded-xl glass-panel p-5 space-y-3 border-white/5">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Suggested Responses</h4>
            <div className="space-y-2 text-[10px] font-mono">
              <button
                onClick={() => handleAction('HALTED')}
                className="w-full py-2.5 rounded bg-red-600 hover:bg-red-500 text-white font-bold uppercase transition flex items-center justify-center space-x-1.5 cursor-pointer"
              >
                <AlertTriangle className="h-3.5 w-3.5" />
                <span>Immediate Freeze capital transfer</span>
              </button>
              <button
                onClick={() => handleAction('REVOKED')}
                className="w-full py-2.5 rounded bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 font-bold uppercase transition flex items-center justify-center space-x-1.5 cursor-pointer"
              >
                <Key className="h-3.5 w-3.5" />
                <span>Revoke Active Web Sessions</span>
              </button>
              <button
                onClick={() => handleAction('MFA_CHALLENGE')}
                className="w-full py-2.5 rounded bg-cyan-600 hover:bg-cyan-500 text-white font-bold uppercase transition flex items-center justify-center space-x-1.5 cursor-pointer"
              >
                <Smartphone className="h-3.5 w-3.5" />
                <span>Trigger Hardware Biometric Challenge</span>
              </button>
            </div>

            {actionDone && (
              <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/20 text-[9px] text-emerald-300 rounded font-mono text-center animate-pulse">
                Action Applied: {actionDone} sequence transmitted successfully to bank core network APIs.
              </div>
            )}
          </div>
        </div>

        {/* Right Hand: Deep Device Fingerprint & Chronological Timeline (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Hardware Device Intelligence Panel */}
          <div className="rounded-xl glass-panel p-5 space-y-4 border-white/5">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono flex items-center">
              <Smartphone className="h-4 w-4 mr-2 text-cyan-400" />
              Device Forensic Fingerprint
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-[10px]">
              <div className="p-3 bg-black/40 rounded border border-white/5 space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-500">Operating System:</span>
                  <span className="text-slate-200">{profile.device.os}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Active Browser:</span>
                  <span className="text-slate-200">{profile.device.browser}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Connected IP Node:</span>
                  <span className="text-slate-200 truncate max-w-[120px]">{profile.device.ip}</span>
                </div>
              </div>

              <div className="p-3 bg-black/40 rounded border border-white/5 space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-500">VPN / Proxy Flag:</span>
                  <span className={profile.device.vpn ? 'text-red-400 font-bold' : 'text-slate-400'}>
                    {profile.device.vpn ? 'DETECTED' : 'CLEAR'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Root/OS Alteration:</span>
                  <span className={profile.device.rooted ? 'text-red-400 font-bold' : 'text-slate-400'}>
                    {profile.device.rooted ? 'ROOTED' : 'CLEAR'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Device Trust Score:</span>
                  <span className={`font-bold ${profile.device.trustScore > 40 ? 'text-amber-400' : 'text-red-400 animate-pulse'}`}>
                    {profile.device.trustScore} / 100
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Chronological Unified Audit Log Timeline */}
          <div className="rounded-xl glass-panel p-5 space-y-4 border-white/5">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono flex items-center">
              <Calendar className="h-4 w-4 mr-2 text-purple-400" />
              Chronological Audit Trail (T-Minus Correlation)
            </h4>

            <div className="relative border-l border-white/10 pl-5 ml-2 space-y-4 py-2 text-[11px]">
              {profile.history.map((hist: any, idx: number) => {
                const srcColors = {
                  SIEM: 'text-purple-400 border-purple-500/20',
                  EDR: 'text-red-400 border-red-500/20',
                  FIREWALL: 'text-amber-400 border-amber-500/20',
                  VPN: 'text-blue-400 border-blue-500/20',
                  OKTA: 'text-pink-400 border-pink-500/20',
                  CORE_BANKING: 'text-emerald-400 border-emerald-500/20',
                  API_GATEWAY: 'text-cyan-400 border-cyan-500/20'
                };

                return (
                  <div key={idx} className="relative group">
                    {/* Pulsing indicator bullet */}
                    <div className="absolute -left-[25px] top-1.5 h-2 w-2 rounded-full bg-cyan-400 border border-cyber-navy group-hover:scale-125 transition duration-150">
                      <div className="absolute inset-0 rounded-full bg-cyan-400 animate-ping opacity-60"></div>
                    </div>

                    <div className="flex items-center space-x-2 text-[9px] font-mono">
                      <span className="text-slate-500">{hist.time}</span>
                      <span className={`px-1.5 py-0.2 rounded border ${(srcColors as any)[hist.source] || 'text-slate-400 bg-white/5'}`}>
                        {hist.source}
                      </span>
                    </div>
                    <p className="text-slate-200 mt-1 leading-normal font-sans group-hover:text-cyan-300 transition duration-150">
                      {hist.event}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
