import React, { useState, useEffect } from 'react';
import { Shield, ShieldAlert, Navigation, Zap } from 'lucide-react';

interface AttackNode {
  id: string;
  fromName: string;
  fromCoords: { x: number; y: number };
  toName: string;
  toCoords: { x: number; y: number };
  threatType: string;
  severity: 'MEDIUM' | 'HIGH' | 'CRITICAL';
  progress: number;
}

export const CyberGlobe: React.FC = () => {
  const [attacks, setAttacks] = useState<AttackNode[]>([]);
  const [threatCount, setThreatCount] = useState(482);
  const [mitigations, setMitigations] = useState(14022);

  // Locations coordinate lookup table (simulated flat projection layout)
  const LOC_COORDS = {
    "New York, US": { x: 120, y: 110 },
    "London, UK": { x: 260, y: 90 },
    "Zurich, CH": { x: 280, y: 100 },
    "Singapore, SG": { x: 420, y: 220 },
    "Paris, FR": { x: 270, y: 105 },
    "Tokyo, JP": { x: 490, y: 120 },
    "Frankfurt, DE": { x: 290, y: 95 },
    "Sydney, AU": { x: 530, y: 280 },
    "Hong Kong, HK": { x: 440, y: 160 },
    "Dubai, AE": { x: 360, y: 150 },
    "Mumbai, IN": { x: 390, y: 180 },
    "Chennai, IN (Core Vault)": { x: 395, y: 195 }
  };

  const threatTypes = ["RAT Botnet Activity", "Session Hijack Injection", "Credential Stuffing", "Post-Quantum Decrypt Hook", "SQL Anomaly Sweep"];
  const severities: ('MEDIUM' | 'HIGH' | 'CRITICAL')[] = ['MEDIUM', 'HIGH', 'CRITICAL'];

  // Trigger attacks
  useEffect(() => {
    // Initial attack lines
    const initial: AttackNode[] = [
      {
        id: "att-1",
        fromName: "New York, US",
        fromCoords: LOC_COORDS["New York, US"],
        toName: "Chennai, IN (Core Vault)",
        toCoords: LOC_COORDS["Chennai, IN (Core Vault)"],
        threatType: "Session Hijack Injection",
        severity: "CRITICAL",
        progress: 10
      },
      {
        id: "att-2",
        fromName: "London, UK",
        fromCoords: LOC_COORDS["London, UK"],
        toName: "Zurich, CH",
        toCoords: LOC_COORDS["Zurich, CH"],
        threatType: "RAT Botnet Activity",
        severity: "HIGH",
        progress: 40
      },
      {
        id: "att-3",
        fromName: "Tokyo, JP",
        fromCoords: LOC_COORDS["Tokyo, JP"],
        toName: "Chennai, IN (Core Vault)",
        toCoords: LOC_COORDS["Chennai, IN (Core Vault)"],
        threatType: "Post-Quantum Decrypt Hook",
        severity: "CRITICAL",
        progress: 60
      }
    ];
    setAttacks(initial);

    const interval = setInterval(() => {
      // Increment progress
      setAttacks(prev => {
        const updated = prev.map(a => ({
          ...a,
          progress: a.progress + 2
        })).filter(a => a.progress < 100);

        // Add a new attack occasionally
        if (updated.length < 5 && Math.random() < 0.4) {
          const locationKeys = Object.keys(LOC_COORDS).filter(k => k !== "Chennai, IN (Core Vault)");
          const fromLoc = locationKeys[Math.floor(Math.random() * locationKeys.length)];
          const toLocs = ["Chennai, IN (Core Vault)", "Zurich, CH"];
          const toLoc = toLocs[Math.floor(Math.random() * toLocs.length)];
          
          updated.push({
            id: `att-${Math.random().toString(36).substr(2, 5)}`,
            fromName: fromLoc,
            fromCoords: (LOC_COORDS as any)[fromLoc],
            toName: toLoc,
            toCoords: (LOC_COORDS as any)[toLoc],
            threatType: threatTypes[Math.floor(Math.random() * threatTypes.length)],
            severity: severities[Math.floor(Math.random() * severities.length)],
            progress: 0
          });
        }
        return updated;
      });

      // Fluctuate threat indicators
      setThreatCount(prev => prev + (Math.random() > 0.5 ? 1 : -1));
      setMitigations(prev => prev + Math.floor(Math.random() * 2));
    }, 150);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full relative rounded-xl glass-panel p-5 overflow-hidden flex flex-col border-white/5">
      {/* Title & Stats */}
      <div className="flex items-center justify-between mb-4 z-10">
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center">
            <span className="h-2 w-2 rounded-full bg-cyan-500 mr-2 animate-ping"></span>
            ACTIVE GLOBAL CORRELATION MAP
          </h4>
          <p className="text-[10px] text-slate-400">Cyber Telemetry to Bank Vault Core Network</p>
        </div>
        <div className="flex space-x-4">
          <div className="text-right">
            <span className="block text-[9px] text-slate-500 font-mono uppercase">CYBER INBOUNDS</span>
            <span className="text-sm font-black text-cyan-400 font-mono text-glow-cyan">{threatCount} / min</span>
          </div>
          <div className="text-right border-l border-white/10 pl-4">
            <span className="block text-[9px] text-slate-500 font-mono uppercase">AI DEFLECTS</span>
            <span className="text-sm font-black text-emerald-400 font-mono text-glow-emerald">{mitigations.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Cyber Map Visual (Flat Futuristic Wireframe Style) */}
      <div className="flex-1 relative flex items-center justify-center min-h-[220px]">
        {/* Holographic background grid lines & circle layers */}
        <div className="absolute inset-0 opacity-10 pointer-events-none cyber-grid-dense flex items-center justify-center">
          <div className="w-80 h-80 rounded-full border border-cyan-500 animate-pulse-slow"></div>
          <div className="w-48 h-48 rounded-full border border-purple-500 absolute animate-spin" style={{ animationDuration: '40s' }}></div>
          <div className="w-16 h-16 rounded-full border border-dashed border-cyan-500 absolute animate-spin" style={{ animationDuration: '15s' }}></div>
        </div>

        {/* Flat projection SVG with attack vectors */}
        <svg className="w-full h-full min-h-[220px]" viewBox="0 0 600 300">
          <defs>
            <radialGradient id="cyan-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#00f0ff" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="purple-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#bf5af2" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#bf5af2" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="red-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ff375f" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#ff375f" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="attack-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff375f" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#00f0ff" stopOpacity="0.2" />
            </linearGradient>
          </defs>

          {/* Draw static world reference circles (simulate radar) */}
          <circle cx="300" cy="150" r="130" fill="none" stroke="rgba(0, 240, 255, 0.05)" strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="300" cy="150" r="80" fill="none" stroke="rgba(0, 240, 255, 0.04)" strokeWidth="1" />
          <circle cx="300" cy="150" r="30" fill="none" stroke="rgba(0, 240, 255, 0.08)" strokeWidth="1" />
          <line x1="300" y1="10" x2="300" y2="290" stroke="rgba(0, 240, 255, 0.03)" strokeWidth="1" />
          <line x1="50" y1="150" x2="550" y2="150" stroke="rgba(0, 240, 255, 0.03)" strokeWidth="1" />

          {/* Draw Node Connections */}
          {attacks.map((att) => {
            // Draw path curve
            const dx = att.toCoords.x - att.fromCoords.x;
            const dy = att.toCoords.y - att.fromCoords.y;
            const mx = att.fromCoords.x + dx / 2;
            const my = att.fromCoords.y + dy / 2 - 40; // Arc height
            const pathData = `M ${att.fromCoords.x} ${att.fromCoords.y} Q ${mx} ${my} ${att.toCoords.x} ${att.toCoords.y}`;

            // Calculate dot position on the path based on progress
            const progressRatio = att.progress / 100;
            const packetX = att.fromCoords.x + dx * progressRatio;
            // Simplified quadratic curve interpolation for Y
            const packetY = (1 - progressRatio) * (1 - progressRatio) * att.fromCoords.y + 2 * (1 - progressRatio) * progressRatio * my + progressRatio * progressRatio * att.toCoords.y;

            const isCritical = att.severity === 'CRITICAL';
            const strokeColor = isCritical ? '#ff375f' : att.severity === 'HIGH' ? '#ff9f0a' : '#00f0ff';

            return (
              <g key={att.id}>
                {/* Attack Curve Line */}
                <path
                  d={pathData}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth="1.5"
                  strokeOpacity="0.25"
                  strokeDasharray="4 3"
                />

                {/* Flowing Packet (Glowing Point) */}
                <circle cx={packetX} cy={packetY} r={isCritical ? "4" : "3"} fill={strokeColor} className="animate-pulse">
                  <animate attributeName="r" values="3;5;3" dur="1s" repeatCount="indefinite" />
                </circle>
                <circle cx={packetX} cy={packetY} r="8" fill={strokeColor} opacity="0.2" />
              </g>
            );
          })}

          {/* Draw locations as glowing nodes */}
          {Object.entries(LOC_COORDS).map(([name, coords]) => {
            const isVault = name.includes("Vault");
            const isTarget = name.includes("Zurich") || isVault;
            const size = isVault ? 6 : 4;
            const color = isVault ? '#30d158' : isTarget ? '#bf5af2' : '#00f0ff';

            return (
              <g key={name}>
                {/* Node Ring */}
                <circle
                  cx={coords.x}
                  cy={coords.y}
                  r={size + 4}
                  fill="none"
                  stroke={color}
                  strokeWidth="1.5"
                  opacity={isVault ? "0.6" : "0.3"}
                  className={isVault ? "animate-pulse" : ""}
                >
                  {isVault && <animate attributeName="r" values="8;16;8" dur="2s" repeatCount="indefinite" />}
                </circle>

                {/* Node Core */}
                <circle
                  cx={coords.x}
                  cy={coords.y}
                  r={size}
                  fill={color}
                />

                {/* Location Label */}
                <text
                  x={coords.x + 8}
                  y={coords.y + 3}
                  fill="rgba(255, 255, 255, 0.7)"
                  fontSize="7"
                  fontFamily="SF Pro Display, Inter"
                  fontWeight="bold"
                  className="pointer-events-none select-none"
                >
                  {isVault ? "Vault (Chennai)" : name.split(',')[0]}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Live Attack Feed overlay (Lower Left) */}
        <div className="absolute bottom-2 left-2 max-w-[200px] bg-black/60 backdrop-blur-md p-2 rounded border border-white/5 text-[9px] space-y-1">
          <p className="font-bold text-red-400 flex items-center uppercase tracking-wider">
            <ShieldAlert className="h-2.5 w-2.5 mr-1" />
            Threat Incident Stream
          </p>
          <div className="max-h-[50px] overflow-hidden space-y-1">
            {attacks.slice().reverse().map((att, i) => (
              <div key={i} className="flex justify-between border-b border-white/5 pb-0.5 last:border-0">
                <span className="text-slate-300 truncate w-[100px]">{att.threatType}</span>
                <span className="text-red-400 font-mono">{att.severity}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
