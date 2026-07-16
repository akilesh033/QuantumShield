import React from 'react';
import { Shield, Lock, ShieldAlert, Cpu, Layers, HelpCircle, CheckCircle, RefreshCw } from 'lucide-react';
import { initialQuantumStatus } from '../mockData';

export const QuantumSecurityPage: React.FC = () => {
  const status = initialQuantumStatus;

  return (
    <div className="space-y-6 font-sans text-left">
      <div>
        <h3 className="text-xs font-bold uppercase tracking-widest text-cyan-400 font-mono">Future-Proof Bank Encryption</h3>
        <h2 className="text-xl font-bold text-white mt-1">Post-Quantum Cryptography (PQC) Control Center</h2>
        <p className="text-xs text-slate-400">Audit lattice-based cryptographic agility, manage NIST standard migrations (ML-KEM/Dilithium), and track vulnerable RSA/ECDH certificates.</p>
      </div>

      {/* Row 1: Quantum Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass-panel-purple-glow border-purple-500/30 p-4 rounded-xl flex items-center justify-between">
          <div>
            <span className="block text-[9px] font-mono text-purple-300 uppercase tracking-widest">Quantum Risk Threat Score</span>
            <span className="text-2xl font-black font-mono text-white text-glow-purple">{status.quantumRiskScore} / 100</span>
            <span className="block text-[10px] text-slate-400 font-mono">Mitigation Level: LOW</span>
          </div>
          <div className="p-2.5 rounded bg-purple-500/10 text-purple-400">
            <Shield className="h-6 w-6 animate-pulse-slow" />
          </div>
        </div>

        <div className="glass-panel p-4 rounded-xl flex items-center justify-between border-white/5">
          <div>
            <span className="block text-[9px] font-mono text-slate-400 uppercase tracking-widest">NIST Lattice Algorithm</span>
            <span className="text-sm font-black font-mono text-white pt-1 block">{status.pqcAlgorithm}</span>
            <span className="block text-[9px] text-slate-500 font-mono mt-0.5">Kyber-768 FIPS 203 Compliant</span>
          </div>
          <div className="p-2.5 rounded bg-white/5 text-slate-400">
            <Cpu className="h-5 w-5" />
          </div>
        </div>

        <div className="glass-panel p-4 rounded-xl flex items-center justify-between border-white/5">
          <div>
            <span className="block text-[9px] font-mono text-slate-400 uppercase tracking-widest">Migration Progress</span>
            <span className="text-2xl font-black font-mono text-white text-glow-cyan">{status.migrationProgress}%</span>
            <span className="block text-[9px] text-slate-500 font-mono">Lattice certificates active</span>
          </div>
          <div className="p-2.5 rounded bg-cyan-500/10 text-cyan-400">
            <Lock className="h-5 w-5 animate-pulse" />
          </div>
        </div>

        <div className="glass-panel p-4 rounded-xl flex items-center justify-between border-white/5">
          <div>
            <span className="block text-[9px] font-mono text-slate-400 uppercase tracking-widest">Crypto Asset Inventory</span>
            <span className="text-sm font-black font-mono text-slate-200 pt-1 block">{status.pqcReadyCount} / {status.totalCertificates} PQC-Ready</span>
            <span className="block text-[9px] text-red-400 font-mono mt-0.5">{status.vulnerableCount} Vulnerable RSA keys</span>
          </div>
          <div className="p-2.5 rounded bg-red-500/10 text-red-400">
            <ShieldAlert className="h-5 w-5 animate-bounce" />
          </div>
        </div>
      </div>

      {/* Row 2: Deep Explanation on Quantum Threats */}
      <div className="glass-panel rounded-xl p-5 border-white/5 space-y-4">
        <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Harvest Now, Decrypt Later (HNDL) Prevention</h4>
        <p className="text-xs text-slate-300 leading-relaxed">
          Shor's Algorithm on a cryptographically relevant quantum computer (CRQC) will break RSA-2048/4096 and ECDH prime fields within seconds. Threat actors are actively harvesting legacy bank TLS headers now to decrypt them once hardware scales. QuantumShield provides a FIPS-compliant PQC layer with <strong>ML-KEM (Kyber)</strong> and <strong>ML-DSA (Dilithium)</strong> algorithms to shield transactional records pre-emptively.
        </p>
      </div>

      {/* Row 3: Encryption Compliance Audit Table */}
      <div className="glass-panel rounded-xl overflow-hidden border-white/5">
        <div className="p-4 border-b border-white/5 bg-black/30 flex justify-between items-center">
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Active Cryptographic Asset Audit Logs</h4>
            <p className="text-[9px] text-slate-400">NIST lattice compliance inventory scan</p>
          </div>
          <span className="text-[10px] font-mono text-slate-400">5 Corporate Networks audited</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs font-mono">
            <thead>
              <tr className="bg-black/20 border-b border-white/5 text-slate-400 uppercase tracking-widest text-[9px]">
                <th className="p-4">Target Core System</th>
                <th className="p-4">Current Cipher Alg</th>
                <th className="p-4">Key Strength</th>
                <th className="p-4">Compliance Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-slate-300">
              {status.inventory.map((inv, idx) => {
                const isCompliant = inv.status === 'COMPLIANT';
                const isVulnerable = inv.status === 'VULNERABLE';
                const statusBg = isCompliant ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25' :
                                  isVulnerable ? 'bg-red-500/10 text-red-400 border-red-500/25 animate-pulse' :
                                  'bg-amber-500/10 text-amber-400 border-amber-500/25';

                return (
                  <tr key={idx} className="hover:bg-white/5 transition">
                    <td className="p-4 font-bold text-slate-100">{inv.systemName}</td>
                    <td className="p-4">{inv.encryptionType}</td>
                    <td className="p-4">{inv.keysize}-bit key</td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 text-[8px] font-bold rounded border ${statusBg}`}>
                        {inv.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
