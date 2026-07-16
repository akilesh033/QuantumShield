import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, Send, X, Bot, Sparkles, Volume2, ShieldAlert, Cpu } from 'lucide-react';

interface FloatingAIProps {
  onNavigate: (page: string) => void;
  onAddAlert: (alertTitle: string) => void;
}

export const FloatingAI: React.FC<FloatingAIProps> = ({ onNavigate, onAddAlert }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ sender: 'ai' | 'user'; text: string; timestamp: string }[]>([
    {
      sender: 'ai',
      text: "System initialized. I am Quantum AI, your automated cyber-financial risk assistant. How can I assist you with threat correlation today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [voiceActive, setVoiceActive] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const predefinedQuestions = [
    { q: "Why was the $145K wire transfer flagged?", a: "Transaction TX-9402 was flagged (Score 89) due to a direct correlation between a VPN-origin login anomaly (Impossible Travel from Zurich/NY) and a transaction exceeding the customer's 90-day volume ceiling by 430%." },
    { q: "Show today's active threats", a: "Currently analyzing 3 critical alerts: ALT-704 (Account Takeover), ALT-703 (Session Hijacking), and ALT-702 (Banking Trojan Device). Shall I open the Threat Intelligence console for you?", action: "threat-intel" },
    { q: "What is our Quantum Risk status?", a: "Our Quantum Risk Score is 34/100. 77% of internal systems have completed migration to PQC (ML-KEM / Dilithium). 330 certificates (including our retail database) remain vulnerable to quantum cryptanalysis.", action: "quantum-security" },
    { q: "Generate fraud executive report", a: "Compiling consolidated cyber-fraud correlation report for Q2 2026. Export packet ready in PDF, CSV, and Excel formats. Navigating to Analytics & Reporting portal.", action: "analytics" }
  ];

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    // Add user message
    const userMsg = {
      sender: 'user' as const,
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      let aiText = "I have correlated your request across our unified SIEM, EDR, and core banking logs. No anomalous deviation detected matching that specific parameter.";
      let navigateTo: string | undefined = undefined;

      // Simple keywords matching
      const lowerText = text.toLowerCase();
      if (lowerText.includes('wire') || lowerText.includes('145') || lowerText.includes('blocked') || lowerText.includes('flagged')) {
        aiText = "Transaction TX-9402 (Alexander Wright) was flagged because it bypassed standard multi-factor checks and originated from an IP address classified as a commercial proxy. I recommend triggering a step-up biometric verification.";
        navigateTo = "investigation";
      } else if (lowerText.includes('threat') || lowerText.includes('incident') || lowerText.includes('attack')) {
        aiText = "We are monitoring a simulated active ransomware campaign targeting financial endpoints and multiple VPN access attempts from Tor exit nodes. Let's inspect our Threat Intelligence dashboard.";
        navigateTo = "threat-intel";
      } else if (lowerText.includes('quantum') || lowerText.includes('pqc') || lowerText.includes('encryption')) {
        aiText = "Loading the Quantum Security Center. We are proactively migrating our RSA-4096 legacy encryption to lattice-based Post-Quantum Cryptography (ML-KEM/Kyber). Current readiness is at 77%.";
        navigateTo = "quantum-security";
      } else if (lowerText.includes('report') || lowerText.includes('generate') || lowerText.includes('analytics')) {
        aiText = "Understood. I am running an on-demand aggregation of all behavioral anomalies, payment velocities, and EDR logs. Navigating to the Analytics panel where your mock export downloads are pre-rendered.";
        navigateTo = "analytics";
      } else if (lowerText.includes('investigate') || lowerText.includes('search')) {
        aiText = "Navigating to the deep forensic Investigation workbench. You can search by customer ID, IP address, or device fingerprint.";
        navigateTo = "investigation";
      } else if (lowerText.includes('behavior') || lowerText.includes('profile')) {
        aiText = "Opening the User Behaviour Analytics suite. We correlate digital fingerprinting, normal working hours, and velocity profiles to spot anomalous spikes.";
        navigateTo = "user-behavior";
      }

      const aiMsg = {
        sender: 'ai' as const,
        text: aiText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);

      if (navigateTo) {
        onNavigate(navigateTo);
      }
    }, 1200);
  };

  const handleVoiceToggle = () => {
    setVoiceActive(!voiceActive);
    if (!voiceActive) {
      // Simulate speaking first message
      const audioText = "Quantum AI voice engine initialized. I am scanning global telemetry streams.";
      // Optional sound cue simulation
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="relative group p-4 rounded-full glass-panel-glow border-cyan-500/50 hover:border-cyan-400 text-cyan-400 hover:text-cyan-300 transition-all duration-300 shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:scale-105 active:scale-95 flex items-center justify-center cursor-pointer"
        >
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-cyan-500"></span>
          </span>
          <MessageSquare className="h-6 w-6" />
        </button>
      )}

      {/* Expanded Holographic Widget */}
      {isOpen && (
        <div className="w-[380px] h-[520px] rounded-2xl glass-panel-glow border-cyan-500/30 flex flex-col overflow-hidden animate-in fade-in zoom-in duration-300 shadow-[0_0_35px_rgba(0,240,255,0.15)]">
          {/* Header */}
          <div className="p-4 border-b border-white/10 bg-gradient-to-r from-cyber-navyLight to-cyber-navy flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                <Bot className="h-5 w-5 animate-pulse-slow" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-100 flex items-center">
                  QUANTUM AI
                  <span className="ml-2 px-1.5 py-0.5 text-[9px] bg-cyan-500/20 text-cyan-300 rounded border border-cyan-500/30 font-mono">
                    COGNITIVE
                  </span>
                </h4>
                <p className="text-[10px] text-cyan-400 flex items-center">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 mr-1.5 animate-pulse"></span>
                  Active Stream Correlation
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-1">
              <button
                onClick={handleVoiceToggle}
                className={`p-1.5 rounded hover:bg-white/5 transition ${voiceActive ? 'text-cyan-400' : 'text-slate-400'}`}
                title="Synthesize Voice output"
              >
                <Volume2 className={`h-4 w-4 ${voiceActive ? 'animate-bounce' : ''}`} />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded hover:bg-white/5 text-slate-400 hover:text-slate-200 transition"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Messages Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 cyber-grid-dense">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-xs relative ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-r from-cyan-600 to-cyber-blue text-white rounded-tr-none border border-cyan-400/30'
                      : 'glass-panel text-slate-200 rounded-tl-none border-white/5'
                  }`}
                >
                  <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                  <span className="block text-[9px] text-slate-400 mt-1.5 text-right font-mono">
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="glass-panel text-slate-300 rounded-xl rounded-tl-none px-3.5 py-2.5 text-xs border-white/5 flex items-center space-x-1">
                  <Cpu className="h-3.5 w-3.5 text-cyan-400 animate-spin mr-1" />
                  <span className="text-[10px] text-cyan-400 font-mono tracking-wider">CORRELATING DATA ENGINE...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Predefined prompts */}
          <div className="p-2 bg-black/40 border-t border-white/5 space-y-1.5">
            <p className="text-[10px] text-slate-400 px-2 font-mono uppercase tracking-wider">Suggested Queries</p>
            <div className="flex flex-wrap gap-1">
              {predefinedQuestions.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setInputText(item.q);
                    handleSend(item.q);
                    if (item.action) {
                      onNavigate(item.action);
                    }
                  }}
                  className="text-[10px] text-left px-2 py-1 bg-white/5 hover:bg-cyan-500/10 hover:text-cyan-300 text-slate-300 border border-white/5 hover:border-cyan-500/20 rounded transition duration-200 truncate max-w-full cursor-pointer"
                >
                  {item.q}
                </button>
              ))}
            </div>
          </div>

          {/* Input Footer */}
          <div className="p-3 bg-cyber-navy border-t border-white/10 flex items-center space-x-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend(inputText)}
              placeholder="Ask Quantum AI to correlate telemetry..."
              className="flex-1 bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50"
            />
            <button
              onClick={() => handleSend(inputText)}
              className="p-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white transition cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
