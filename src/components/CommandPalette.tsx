import React, { useState, useEffect } from 'react';
import { Search, Terminal, Zap, Shield, HelpCircle, ArrowRight, HardDrive, Bell } from 'lucide-react';

interface CommandPaletteProps {
  onNavigate: (page: string) => void;
  onToggleDemo: () => void;
  demoActive: boolean;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ onNavigate, onToggleDemo, demoActive }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(prev => !prev);
      } else if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const commands = [
    { id: 'dash', title: 'Open SOC Dashboard', shortcut: 'G + D', desc: 'Real-time telemetry, mapping & risk metrics', action: () => onNavigate('dashboard') },
    { id: 'corr', title: 'Launch AI Correlation Engine', shortcut: 'G + C', desc: 'Visual AI multi-stage threat verification', action: () => onNavigate('correlation-engine') },
    { id: 'invest', title: 'Start Forensics Investigation', shortcut: 'G + I', desc: 'Search customer logs, devices, VPN nodes', action: () => onNavigate('investigation') },
    { id: 'tx', title: 'View Transaction Intelligence', shortcut: 'G + T', desc: 'Payment velocity analytics & anomaly heatmaps', action: () => onNavigate('transaction-intel') },
    { id: 'threat', title: 'Access Threat Intelligence Matrix', shortcut: 'G + H', desc: 'MITRE ATT&CK Mapping & Dark Web Alerts', action: () => onNavigate('threat-intel') },
    { id: 'quantum', title: 'Go to Quantum Security Center', shortcut: 'G + Q', desc: 'Post-Quantum Cryptography migration audit', action: () => onNavigate('quantum-security') },
    { id: 'arch', title: 'View Architecture Topology', shortcut: 'G + A', desc: 'Multi-layer cybersecurity data flow', action: () => onNavigate('architecture') },
    { id: 'demo', title: demoActive ? 'Disable Live Demo Simulation' : 'Enable Live Demo Simulation', shortcut: 'Ctrl + Alt + D', desc: 'Inject continuous streaming transactions/alerts', action: () => { onToggleDemo(); setIsOpen(false); } },
  ];

  const filtered = commands.filter(cmd => 
    cmd.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    cmd.desc.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-lg rounded-xl glass-panel-glow border-cyan-500/40 overflow-hidden shadow-[0_0_50px_rgba(0,240,255,0.25)] flex flex-col">
        {/* Search Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-white/10 bg-black/30">
          <Search className="h-5 w-5 text-cyan-400 mr-3 animate-pulse" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Type a command or page to navigate..."
            className="flex-1 bg-transparent text-sm text-white placeholder-slate-400 focus:outline-none"
            autoFocus
          />
          <span className="px-2 py-0.5 text-[10px] bg-white/10 text-slate-300 rounded font-mono">ESC</span>
        </div>

        {/* Command List */}
        <div className="max-h-[320px] overflow-y-auto p-2 space-y-1">
          {filtered.length > 0 ? (
            filtered.map((cmd) => (
              <button
                key={cmd.id}
                onClick={() => {
                  cmd.action();
                  setIsOpen(false);
                }}
                className="w-full text-left p-2.5 rounded-lg hover:bg-gradient-to-r hover:from-cyan-500/10 hover:to-cyber-blue/10 border border-transparent hover:border-cyan-500/20 flex items-center justify-between group transition duration-150 cursor-pointer"
              >
                <div className="flex items-center space-x-3">
                  <div className="p-1.5 rounded bg-white/5 group-hover:bg-cyan-500/20 text-slate-400 group-hover:text-cyan-300 transition duration-150">
                    <Terminal className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-200 group-hover:text-white transition duration-150">
                      {cmd.title}
                    </p>
                    <p className="text-[10px] text-slate-400 group-hover:text-slate-300 transition duration-150 mt-0.5">
                      {cmd.desc}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-[10px] text-slate-500 group-hover:text-cyan-400 font-mono transition duration-150">
                    {cmd.shortcut}
                  </span>
                  <ArrowRight className="h-3 w-3 text-slate-600 group-hover:text-cyan-400 transform group-hover:translate-x-1 transition duration-150" />
                </div>
              </button>
            ))
          ) : (
            <div className="py-8 text-center">
              <Zap className="h-8 w-8 text-slate-600 mx-auto mb-2 animate-bounce" />
              <p className="text-xs text-slate-400">No telemetry commands match "{searchQuery}"</p>
            </div>
          )}
        </div>

        {/* Command Footer */}
        <div className="p-3 bg-cyber-navy border-t border-white/10 flex items-center justify-between text-[10px] text-slate-400 font-mono">
          <div className="flex items-center space-x-3">
            <span className="flex items-center"><Terminal className="h-3 w-3 mr-1 text-cyan-400" /> Command Palette</span>
            <span className="flex items-center"><Shield className="h-3 w-3 mr-1 text-purple-400" /> Enterprise Active</span>
          </div>
          <div>
            Press <kbd className="px-1 bg-white/10 rounded">Ctrl+K</kbd> to toggle anytime
          </div>
        </div>
      </div>
    </div>
  );
};
