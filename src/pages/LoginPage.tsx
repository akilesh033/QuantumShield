import React, { useState, useEffect } from 'react';
import { Shield, Fingerprint, KeyRound, MonitorCheck, Cpu, ChevronRight, Lock, Eye, EyeOff, Loader2 } from 'lucide-react';

interface LoginPageProps {
  onLoginSuccess: (role: string, username: string) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
  const [step, setStep] = useState<'credentials' | 'biometric' | 'mfa'>('credentials');
  const [email, setEmail] = useState('analyst@quantumshield.bank');
  const [password, setPassword] = useState('••••••••••••');
  const [role, setRole] = useState('SOC Analyst');
  const [showPassword, setShowPassword] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isBiometricScanning, setIsBiometricScanning] = useState(false);
  const [biometricStatus, setBiometricStatus] = useState('PLACE FINGERPRINT OR LOOK AT CAMERA');
  const [loading, setLoading] = useState(false);
  const [deviceFingerprint, setDeviceFingerprint] = useState('');

  // Generate mock session fingerprint on mount
  useEffect(() => {
    const ua = navigator.userAgent;
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl');
    const renderer = gl ? gl.getParameter(gl.RENDERER) : 'Generic CPU';
    const hash = Math.random().toString(16).substr(2, 10).toUpperCase();
    setDeviceFingerprint(`QS-TRUST-${hash} [${renderer.split(' ')[0]}]`);
  }, []);

  const handleCredentialsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep('biometric');
      triggerBiometricScan();
    }, 1000);
  };

  const triggerBiometricScan = () => {
    setIsBiometricScanning(true);
    setBiometricStatus('GRID ALIGNMENT IN PROGRESS...');
    setTimeout(() => {
      setBiometricStatus('CORRELATING DEVICE POSTURE...');
      setTimeout(() => {
        setBiometricStatus('SECURE ENCLAVE VERIFIED');
        setTimeout(() => {
          setIsBiometricScanning(false);
          setStep('mfa');
        }, 1000);
      }, 1000);
    }, 1200);
  };

  const handleOtpChange = (index: number, val: string) => {
    if (isNaN(Number(val))) return;
    const updated = [...otp];
    updated[index] = val;
    setOtp(updated);

    // Auto-focus next field
    if (val && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }

    // If filled, trigger login success
    if (updated.every(v => v !== '')) {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        onLoginSuccess(role, email.split('@')[0]);
      }, 1200);
    }
  };

  return (
    <div className="min-h-screen bg-cyber-navy flex items-center justify-center relative overflow-hidden px-6 font-sans">
      {/* Abstract Animated Backdrop */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute -top-[20%] -left-[20%] w-[800px] h-[800px] rounded-full bg-cyan-500/10 blur-[150px] animate-pulse-slow"></div>
        <div className="absolute -bottom-[20%] -right-[20%] w-[800px] h-[800px] rounded-full bg-purple-500/10 blur-[150px] animate-pulse-slow"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full cyber-grid"></div>
      </div>

      <div className="w-full max-w-md rounded-2xl glass-panel-glow border-cyan-500/30 overflow-hidden shadow-[0_0_50px_rgba(0,240,255,0.2)] flex flex-col z-10 animate-in zoom-in-95 duration-500">
        
        {/* Holographic Header */}
        <div className="relative p-6 border-b border-white/10 bg-gradient-to-r from-cyber-navyLight to-cyber-navy text-center flex flex-col items-center justify-center">
          <div className="scanner-laser"></div>
          <div className="h-12 w-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-3 shadow-[0_0_15px_rgba(0,240,255,0.2)]">
            <Shield className="h-6 w-6 animate-pulse-slow" />
          </div>
          <h2 className="text-lg font-black tracking-widest text-glow-cyan text-white uppercase">QUANTUMSHIELD CONSOLE</h2>
          <p className="text-[10px] text-slate-400 font-mono tracking-widest uppercase mt-1">Multi-Tier Cyber-Fraud Gateway</p>
        </div>

        {/* Content Box */}
        <div className="p-6 flex-1 flex flex-col justify-center">
          {step === 'credentials' && (
            <form onSubmit={handleCredentialsSubmit} className="space-y-4">
              {/* Role Selection */}
              <div>
                <label className="block text-[9px] font-mono uppercase tracking-widest text-cyan-400 mb-1.5">Authorized Identity Role</label>
                <div className="grid grid-cols-3 gap-2">
                  {["SOC Analyst", "CISO", "System Auditor"].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRole(r)}
                      className={`py-2 text-[10px] font-bold font-mono uppercase rounded border transition duration-200 cursor-pointer ${
                        role === r
                          ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 shadow-[0_0_10px_rgba(0,240,255,0.1)]'
                          : 'bg-white/5 text-slate-400 border-white/5 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {r.split(' ')[1] || r.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-[9px] font-mono uppercase tracking-widest text-slate-400 mb-1.5">Security Token Email</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500">
                    @
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-lg py-2 pl-8 pr-3 text-xs text-white focus:outline-none focus:border-cyan-500/50 transition font-mono"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-[9px] font-mono uppercase tracking-widest text-slate-400 mb-1.5">Credentials Key</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500">
                    <Lock className="h-3.5 w-3.5" />
                  </span>
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-lg py-2 pl-8 pr-10 text-xs text-white focus:outline-none focus:border-cyan-500/50 transition font-mono"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-500 hover:text-slate-300 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-cyber-blue hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-bold font-mono uppercase shadow-[0_0_15px_rgba(0,240,255,0.2)] transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin text-white" />
                    <span>Verifying Credentials...</span>
                  </>
                ) : (
                  <>
                    <span>Decrypt Credentials</span>
                    <ChevronRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>
          )}

          {/* Biometric Verification Layer */}
          {step === 'biometric' && (
            <div className="flex flex-col items-center py-6 text-center space-y-6">
              <div className="relative flex items-center justify-center">
                {/* Glowing Scanner HUD circles */}
                <div className="absolute w-28 h-28 rounded-full border border-dashed border-cyan-500/30 animate-spin" style={{ animationDuration: '10s' }}></div>
                <div className="absolute w-24 h-24 rounded-full border border-purple-500/20 animate-spin" style={{ animationDuration: '6s' }}></div>
                
                <button
                  type="button"
                  onClick={triggerBiometricScan}
                  className="relative p-6 rounded-full bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 transition-all duration-300 shadow-[0_0_20px_rgba(0,240,255,0.15)] group cursor-pointer"
                >
                  <Fingerprint className={`h-12 w-12 ${isBiometricScanning ? 'animate-pulse' : 'group-hover:scale-105'}`} />
                </button>
              </div>

              <div className="space-y-1">
                <span className="block text-[9px] font-mono text-purple-400 uppercase tracking-widest">Biometric Checkpoint</span>
                <p className="text-xs font-mono font-bold text-slate-200 uppercase tracking-wider">{biometricStatus}</p>
                <p className="text-[10px] text-slate-500">Touch/Click the glowing sensor above to initiate secure biometric audit</p>
              </div>
            </div>
          )}

          {/* MFA Verification (OTP code inputs) */}
          {step === 'mfa' && (
            <div className="space-y-6 py-4">
              <div className="text-center space-y-1">
                <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 text-[9px] font-mono border border-purple-500/20 uppercase tracking-widest">Step-Up Auth Required</span>
                <p className="text-sm font-black text-white pt-2">Verify MFA Security Code</p>
                <p className="text-[10px] text-slate-400 leading-normal">
                  A high-priority biometric session requires active 6-digit OTP verification. Code transmitted to verified Authenticator node.
                </p>
              </div>

              <div className="flex justify-center space-x-2.5">
                {otp.map((num, idx) => (
                  <input
                    key={idx}
                    id={`otp-${idx}`}
                    type="text"
                    maxLength={1}
                    value={num}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    className="w-11 h-12 bg-black/50 border border-white/10 rounded-lg text-center font-mono text-lg font-bold text-cyan-400 focus:outline-none focus:border-cyan-500"
                  />
                ))}
              </div>

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setStep('credentials')}
                  className="text-[10px] font-mono text-slate-500 hover:text-cyan-400 transition cursor-pointer"
                >
                  ← Go back to manual login
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Secure Fingerprinting Footer */}
        <div className="p-4 bg-black/40 border-t border-white/5 text-[9px] font-mono text-slate-500 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <MonitorCheck className="h-3 w-3 text-cyan-500" />
            <span className="truncate max-w-[240px]">{deviceFingerprint}</span>
          </div>
          <span className="text-emerald-500 font-bold">SECURE TRUST</span>
        </div>

      </div>
    </div>
  );
};
