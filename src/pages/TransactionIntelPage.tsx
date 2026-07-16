import React, { useState } from 'react';
import { 
  Search, ShieldAlert, ArrowUpDown, Filter, ShieldCheck, Download, Sliders, Globe, Activity, TrendingUp, AlertCircle 
} from 'lucide-react';
import { Transaction } from '../mockData';

interface TransactionIntelPageProps {
  transactions: Transaction[];
  onSelectEntity: (entityType: string, value: string) => void;
  onNavigate: (page: string) => void;
}

export const TransactionIntelPage: React.FC<TransactionIntelPageProps> = ({ 
  transactions, 
  onSelectEntity,
  onNavigate
}) => {
  const [filterText, setFilterText] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  const [minRisk, setMinRisk] = useState<number>(0);
  const [sortField, setSortField] = useState<'id' | 'amount' | 'riskScore'>('riskScore');
  const [sortAsc, setSortAsc] = useState<boolean>(false);

  // Sorting logic
  const handleSort = (field: 'id' | 'amount' | 'riskScore') => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  const filtered = transactions.filter(t => {
    const textMatch = t.customerName.toLowerCase().includes(filterText.toLowerCase()) || 
                      t.id.toLowerCase().includes(filterText.toLowerCase()) ||
                      t.location.toLowerCase().includes(filterText.toLowerCase());
    
    const statusMatch = filterStatus === 'ALL' || t.status === filterStatus;
    const riskMatch = t.riskScore >= minRisk;

    return textMatch && statusMatch && riskMatch;
  }).sort((a, b) => {
    let multiplier = sortAsc ? 1 : -1;
    if (sortField === 'amount') return (a.amount - b.amount) * multiplier;
    if (sortField === 'riskScore') return (a.riskScore - b.riskScore) * multiplier;
    return a.id.localeCompare(b.id) * multiplier;
  });

  return (
    <div className="space-y-6 font-sans text-left">
      <div>
        <h3 className="text-xs font-bold uppercase tracking-widest text-cyan-400 font-mono">Financial Crime Fusion</h3>
        <h2 className="text-xl font-bold text-white mt-1">Transaction Intelligence Control</h2>
        <p className="text-xs text-slate-400">Perform sub-millisecond core ledger audits and review behavioral velocity exceptions.</p>
      </div>

      {/* Row 1: Velocity / Risk stats overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass-panel p-4 rounded-xl flex items-center justify-between border-white/5">
          <div>
            <span className="block text-[9px] font-mono text-slate-400 uppercase tracking-widest">Average Risk Level</span>
            <span className="text-xl font-black font-mono text-white text-glow-cyan">44.8 / 100</span>
            <span className="block text-[9px] text-slate-500 font-mono mt-1">90-Day Ledger Variance</span>
          </div>
          <div className="p-2.5 rounded bg-cyan-500/10 text-cyan-400">
            <Activity className="h-5 w-5 animate-pulse" />
          </div>
        </div>

        <div className="glass-panel p-4 rounded-xl flex items-center justify-between border-white/5">
          <div>
            <span className="block text-[9px] font-mono text-slate-400 uppercase tracking-widest">Blocked Capital (Risk SLA)</span>
            <span className="text-xl font-black font-mono text-red-400 text-glow-red">$148,000.00</span>
            <span className="block text-[9px] text-slate-500 font-mono mt-1">Prevented loss today</span>
          </div>
          <div className="p-2.5 rounded bg-red-500/10 text-red-400">
            <ShieldAlert className="h-5 w-5" />
          </div>
        </div>

        <div className="glass-panel p-4 rounded-xl flex items-center justify-between border-white/5">
          <div>
            <span className="block text-[9px] font-mono text-slate-400 uppercase tracking-widest">VPN Tunnel logins</span>
            <span className="text-xl font-black font-mono text-amber-400 text-glow-purple">12 Anomaly Hits</span>
            <span className="block text-[9px] text-slate-500 font-mono mt-1">Subnet Reputation checks</span>
          </div>
          <div className="p-2.5 rounded bg-amber-500/10 text-amber-400">
            <Globe className="h-5 w-5" />
          </div>
        </div>

        <div className="glass-panel p-4 rounded-xl flex items-center justify-between border-white/5">
          <div>
            <span className="block text-[9px] font-mono text-slate-400 uppercase tracking-widest">Model Precision Confidence</span>
            <span className="text-xl font-black font-mono text-emerald-400 text-glow-emerald">94.8% SLA</span>
            <span className="block text-[9px] text-slate-500 font-mono mt-1">Explainable SHAP agreement</span>
          </div>
          <div className="p-2.5 rounded bg-emerald-500/10 text-emerald-400">
            <ShieldCheck className="h-5 w-5" />
          </div>
        </div>
      </div>

      {/* Row 2: Filtering Controls */}
      <div className="glass-panel p-4 rounded-xl space-y-4 border-white/5">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex items-center space-x-2 text-xs font-mono text-slate-300">
            <Filter className="h-4 w-4 text-cyan-400" />
            <span>ADVANCED FILTERING CONTROL</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {['ALL', 'APPROVED', 'FLAGGED', 'BLOCKED', 'INVESTIGATING'].map((s) => (
              <button
                key={s}
                onClick={() => setFilterStatus(s)}
                className={`px-3 py-1 text-[10px] font-mono font-bold rounded border transition duration-150 cursor-pointer ${
                  filterStatus === s 
                    ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40 shadow-[0_0_10px_rgba(0,240,255,0.15)]'
                    : 'bg-white/5 text-slate-400 border-white/5 hover:bg-white/10 hover:text-white'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Text Input */}
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
            <input
              type="text"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              placeholder="Search by customer, ID, or IP..."
              className="w-full bg-black/40 border border-white/10 rounded-lg py-2 pl-9 pr-3 text-xs text-white focus:outline-none focus:border-cyan-500"
            />
          </div>

          {/* Risk Range */}
          <div className="flex items-center space-x-3 p-2 bg-black/20 border border-white/5 rounded-lg">
            <span className="text-[10px] font-mono text-slate-400">MIN RISK SCORE:</span>
            <input
              type="range"
              min="0"
              max="100"
              value={minRisk}
              onChange={(e) => setMinRisk(Number(e.target.value))}
              className="flex-1 accent-cyan-500"
            />
            <span className="text-xs font-mono font-bold text-cyan-400">{minRisk}%</span>
          </div>

          {/* Excel / PDF report simulation downloads */}
          <div className="flex space-x-2">
            <button
              onClick={() => {}}
              className="flex-1 bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 py-2 rounded-lg text-xs font-mono flex items-center justify-center space-x-1 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>EXPORT EXCEL</span>
            </button>
            <button
              onClick={() => {}}
              className="flex-1 bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 py-2 rounded-lg text-xs font-mono flex items-center justify-center space-x-1 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>EXPORT PDF REPORT</span>
            </button>
          </div>
        </div>
      </div>

      {/* Row 3: Live interactive table */}
      <div className="glass-panel rounded-xl overflow-hidden border-white/5">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse font-sans text-xs">
            <thead>
              <tr className="bg-black/40 border-b border-white/10 text-slate-400 uppercase tracking-widest font-mono text-[9px]">
                <th className="p-4">Transaction ID</th>
                <th className="p-4">Customer Entity</th>
                <th className="p-4 cursor-pointer" onClick={() => handleSort('amount')}>
                  Amount <ArrowUpDown className="inline-block h-3.5 w-3.5 ml-1" />
                </th>
                <th className="p-4">Connection Origin</th>
                <th className="p-4">Primary Anomaly Indicator</th>
                <th className="p-4 cursor-pointer" onClick={() => handleSort('riskScore')}>
                  Risk Score <ArrowUpDown className="inline-block h-3.5 w-3.5 ml-1" />
                </th>
                <th className="p-4">Defense SLA</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filtered.map((t) => {
                const isCrit = t.riskScore > 75;
                const scoreBg = isCrit ? 'text-red-400' : t.riskScore > 40 ? 'text-amber-400' : 'text-emerald-400';
                
                const statusColor = t.status === 'APPROVED' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25' :
                                    t.status === 'BLOCKED' ? 'bg-red-500/10 text-red-400 border-red-500/25' :
                                    'bg-amber-500/10 text-amber-400 border-amber-500/25';

                return (
                  <tr 
                    key={t.id} 
                    className="hover:bg-white/5 transition group cursor-pointer"
                    onClick={() => {
                      onSelectEntity('customer', t.customerName);
                      onNavigate('investigation');
                    }}
                  >
                    <td className="p-4 font-mono font-bold text-slate-400 group-hover:text-cyan-400 transition">{t.id}</td>
                    <td className="p-4 font-bold text-slate-100 group-hover:text-white">
                      <div>
                        {t.customerName}
                        <span className="block text-[9px] font-mono text-slate-500 font-normal mt-0.5">{t.customerId}</span>
                      </div>
                    </td>
                    <td className="p-4 font-mono font-bold text-slate-200">
                      ${t.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center space-x-1 text-slate-300">
                        <span className="truncate max-w-[150px]">{t.location.split('(')[0]}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="text-[11px] text-slate-400 truncate max-w-[200px] inline-block font-mono">
                        {t.mitreTechnique || "Standard pattern agreement"}
                      </span>
                    </td>
                    <td className="p-4 font-mono">
                      <div className="flex items-center space-x-1">
                        <span className={`font-black text-glow-cyan ${scoreBg}`}>{t.riskScore}%</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 text-[9px] font-bold rounded border font-mono ${statusColor}`}>
                        {t.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className="py-12 text-center">
            <AlertCircle className="h-8 w-8 text-slate-600 mx-auto mb-2 animate-pulse" />
            <p className="text-xs font-mono text-slate-400">No telemetry matches criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};
