import React, { useState } from 'react';
import { HelpCircle, X, ChevronRight, ChevronLeft, Award, ShieldCheck } from 'lucide-react';

interface GuidedTourProps {
  onNavigate: (page: string) => void;
  onClose: () => void;
}

export const GuidedTour: React.FC<GuidedTourProps> = ({ onNavigate, onClose }) => {
  const [step, setStep] = useState(0);

  const steps = [
    {
      title: "Welcome to QuantumShield",
      description: "QuantumShield is an AI-powered correlation platform combining bank transactional behavior with real-time cybersecurity telemetry. This walkthrough will introduce you to our key operational dashboards.",
      targetPage: "dashboard",
      tip: "Use the global navigation panel on the left to swap views, or tap Ctrl+K to trigger commands."
    },
    {
      title: "AI Correlation Engine (The Heart)",
      description: "Our core correlation engine visualizes threat propagation across 7 sequential processing layers. Watch telemetry logs feed into behavioral profiles to output explainable fraud predictions.",
      targetPage: "correlation-engine",
      tip: "Hover over or expand individual stages to inspect localized features and model decisions."
    },
    {
      title: "Forensic Investigation Portal",
      description: "Analyze transactions, VPN endpoints, rooted mobile device indicators, and browser session hijack signatures with micro-timeline fidelity and MITRE ATT&CK mapping.",
      targetPage: "investigation",
      tip: "You can click on suspicious items to automatically load details and generate automated incident response playbooks."
    },
    {
      title: "Quantum Cryptographic Assessment",
      description: "Future-proof the bank. QuantumShield inventories encryption algorithms, identifies vulnerable RSA keys, and manages NIST-standard Post Quantum Cryptography (PQC) migrations.",
      targetPage: "quantum-security",
      tip: "Check the Live Encryption Audit log to trace PQC algorithm handshakes."
    },
    {
      title: "Live Simulation Mode",
      description: "Toggle 'Live Demo' in the sidebar or header to stream continuous bank payments, firewall flags, session token alerts, and Watch AI update risk scores in real-time.",
      targetPage: "dashboard",
      tip: "Try leaving the dashboard open with Demo Mode active to witness real-time incident warnings."
    }
  ];

  const currentStep = steps[step];

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(prev => prev + 1);
      onNavigate(steps[step + 1].targetPage);
    } else {
      onClose();
    }
  };

  const handlePrev = () => {
    if (step > 0) {
      setStep(prev => prev - 1);
      onNavigate(steps[step - 1].targetPage);
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-50 max-w-sm rounded-xl glass-panel-glow border-purple-500/40 p-4 shadow-[0_0_30px_rgba(191,90,242,0.15)] animate-in slide-in-from-bottom duration-300">
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center space-x-2">
          <Award className="h-5 w-5 text-purple-400 animate-pulse" />
          <h5 className="text-xs font-bold text-white tracking-wider uppercase">Interactive Guided Tour</h5>
        </div>
        <button onClick={onClose} className="p-1 rounded hover:bg-white/5 text-slate-400 hover:text-white">
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-3">
        <p className="text-xs font-bold text-cyan-400 mb-1">{currentStep.title}</p>
        <p className="text-[11px] text-slate-300 leading-relaxed mb-3">{currentStep.description}</p>
        <div className="p-2 bg-black/40 rounded border border-white/5 text-[10px] text-slate-400 italic mb-4">
          <span className="font-bold text-purple-300 not-italic uppercase block mb-1">PRO-TIP:</span>
          {currentStep.tip}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/5 pt-3">
        <span className="text-[10px] text-slate-500 font-mono">Step {step + 1} of {steps.length}</span>
        <div className="flex items-center space-x-1">
          {step > 0 && (
            <button
              onClick={handlePrev}
              className="p-1 rounded hover:bg-white/5 text-slate-400 hover:text-white cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          )}
          <button
            onClick={handleNext}
            className="flex items-center space-x-1 px-2.5 py-1 rounded bg-purple-600 hover:bg-purple-500 text-white text-[10px] font-bold transition cursor-pointer"
          >
            <span>{step === steps.length - 1 ? "Finish" : "Next"}</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
