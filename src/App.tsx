import { useState, useEffect } from 'react';
import { 
  Shield, Terminal, Cpu, Activity, User, Smartphone, 
  Lock, Key, BookOpen, Layers, Menu, X, LogOut, Bell, Play, Award, HelpCircle, 
  Eye, MonitorCheck, Zap, RefreshCw, Volume2, LayoutDashboard
} from 'lucide-react';

// Pages & Components imports
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { CorrelationEnginePage } from './pages/CorrelationEnginePage';
import { InvestigationPage } from './pages/InvestigationPage';
import { TransactionIntelPage } from './pages/TransactionIntelPage';
import { ThreatIntelPage } from './pages/ThreatIntelPage';
import { UserBehaviorPage } from './pages/UserBehaviorPage';
import { DeviceIntelPage } from './pages/DeviceIntelPage';
import { QuantumSecurityPage } from './pages/QuantumSecurityPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { SettingsPage } from './pages/SettingsPage';
import { ArchitecturePage } from './pages/ArchitecturePage';

import { FloatingAI } from './components/FloatingAI';
import { CommandPalette } from './components/CommandPalette';
import { GuidedTour } from './components/GuidedTour';
import { RealTimeToasts, ToastItem } from './components/RealTimeToasts';

import { 
  initialTransactions, initialTelemetry, initialAlerts, 
  generateNextTx, generateNextTelemetry, generateNextAlert, Transaction, TelemetryEvent, SecurityAlert 
} from './mockData';

function App() {
  // Navigation states
  const [currentPage, setCurrentPage] = useState<string>('landing');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState({ username: '', role: '' });

  // Core smart telemetry lists
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
  const [telemetry, setTelemetry] = useState<TelemetryEvent[]>(initialTelemetry);
  const [alerts, setAlerts] = useState<SecurityAlert[]>(initialAlerts);

  // Live Toast Notifications
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  // Sequential Keyboard Shortcuts (e.g., G + D for Dashboard)
  useEffect(() => {
    if (!isAuthenticated) return;

    let lastKey = '';
    let timer: any = null;

    const handleGlobalShortcuts = (e: KeyboardEvent) => {
      if (document.activeElement?.tagName === 'INPUT' || document.activeElement?.tagName === 'TEXTAREA') {
        return;
      }

      const key = e.key.toLowerCase();
      if (key === 'g') {
        lastKey = 'g';
        clearTimeout(timer);
        timer = setTimeout(() => { lastKey = ''; }, 1000);
        return;
      }

      if (lastKey === 'g') {
        if (key === 'd') setCurrentPage('dashboard');
        else if (key === 'c') setCurrentPage('correlation-engine');
        else if (key === 'i') setCurrentPage('investigation');
        else if (key === 't') setCurrentPage('transaction-intel');
        else if (key === 'h') setCurrentPage('threat-intel');
        else if (key === 'q') setCurrentPage('quantum-security');
        else if (key === 'a') setCurrentPage('architecture');
        lastKey = '';
      }
    };

    window.addEventListener('keydown', handleGlobalShortcuts);
    return () => {
      window.removeEventListener('keydown', handleGlobalShortcuts);
      clearTimeout(timer);
    };
  }, [isAuthenticated]);

  // Interactive Tools states
  const [demoActive, setDemoActive] = useState(false);
  const [showTour, setShowTour] = useState(false);
  const [selectedEntityValue, setSelectedEntityValue] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showNotificationsDropdown, setShowNotificationsDropdown] = useState(false);

  // Sound feedback simulation
  const playSoundSimulation = (type: string) => {
    // Generates visual or log cues instead of crashing audio engines
    console.log(`[SOUND_SIMULATION] Triggered sound for: ${type}`);
  };

  // Live Streaming Simulator (Smart Data Engine)
  useEffect(() => {
    if (!demoActive) return;

    const interval = setInterval(() => {
      // 1. Generate Next Transaction
      setTransactions(prev => {
        const nextTx = generateNextTx(prev[0]?.id || 'TX-9400');
        const updated = [nextTx, ...prev.slice(0, 19)]; // Keep up to 20

        // 2. Generate Corresponding Telemetry Log
        setTelemetry(prevTel => {
          const nextTel = generateNextTelemetry(prevTel[0]?.id || 'TEL-2000', nextTx);
          return [nextTel, ...prevTel.slice(0, 24)]; // Keep up to 25
        });

        // 3. If High Risk, generate high priority incident alert
        if (nextTx.riskScore > 65) {
          setAlerts(prevAlerts => {
            const nextAlert = generateNextAlert(prevAlerts[0]?.id || 'ALT-700', nextTx);
            
            // Push active real-time toast notification
            setToasts(prevToasts => [
              {
                id: nextAlert.id,
                title: nextAlert.title,
                description: nextAlert.description,
                type: nextAlert.severity === 'CRITICAL' ? 'CRITICAL' : 'ALERT',
                timestamp: new Date().toLocaleTimeString()
              },
              ...prevToasts
            ]);
            playSoundSimulation('alert');
            return [nextAlert, ...prevAlerts.slice(0, 14)]; // Keep up to 15
          });
        } else {
          // Push successful transaction notification
          setToasts(prevToasts => [
            {
              id: `TS-${Math.random()}`,
              title: `Transaction ${nextTx.id} APPROVED`,
              description: `Amount $${nextTx.amount.toLocaleString()} for customer ${nextTx.customerName} verified.`,
              type: 'SUCCESS',
              timestamp: new Date().toLocaleTimeString()
            },
            ...prevToasts
          ]);
        }

        return updated;
      });

    }, 5000); // Trigger stream updates every 5 seconds

    return () => clearInterval(interval);
  }, [demoActive]);

  const handleRemoveToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const handleLoginSuccess = (role: string, username: string) => {
    setCurrentUser({ username, role });
    setIsAuthenticated(true);
    setCurrentPage('dashboard');
    setShowTour(true); // Launch Guided Tour automatically on first dashboard entry
    setToasts([
      {
        id: "sys-init",
        title: "Platform Console Unlocked",
        description: `Logged in as authorized ${role}. Core telemetry pipelines online.`,
        type: 'INFO',
        timestamp: new Date().toLocaleTimeString()
      }
    ]);
  };

  const handleLaunchFromLanding = () => {
    if (isAuthenticated) {
      setCurrentPage('dashboard');
    } else {
      setCurrentPage('login');
    }
  };

  const handleWatchDemoFromLanding = () => {
    // Instantly logs them in as Demo Analyst and enables Live Simulation
    handleLoginSuccess('CISO & Threat Auditor', 'demo_investigator');
    setDemoActive(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setDemoActive(false);
    setCurrentPage('landing');
  };

  // Nav configuration
  const sidebarItems = [
    { id: 'dashboard', label: 'SOC Control Room', icon: <LayoutDashboard className="h-4 w-4" /> },
    { id: 'correlation-engine', label: 'AI Correlation Pipeline', icon: <Cpu className="h-4 w-4" /> },
    { id: 'investigation', label: 'Forensic Workbench', icon: <Terminal className="h-4 w-4" /> },
    { id: 'transaction-intel', label: 'Ledger Intelligence', icon: <Activity className="h-4 w-4" /> },
    { id: 'threat-intel', label: 'Threat Matrices', icon: <Shield className="h-4 w-4" /> },
    { id: 'user-behavior', label: 'Behavioral Profiling', icon: <User className="h-4 w-4" /> },
    { id: 'device-intel', label: 'Device attestation', icon: <Smartphone className="h-4 w-4" /> },
    { id: 'quantum-security', label: 'Quantum Security', icon: <Lock className="h-4 w-4" /> },
    { id: 'analytics', label: 'Analytics & Reporting', icon: <Layers className="h-4 w-4" /> },
    { id: 'architecture', label: 'Topology & Tech Stack', icon: <Layers className="h-4 w-4" /> },
    { id: 'settings', label: 'Platform Configurations', icon: <Key className="h-4 w-4" /> },
  ];

  return (
    <div className="min-h-screen bg-cyber-navy text-slate-100 font-sans flex flex-col selection:bg-cyan-500/30">
      
      {/* Real-time Toasts Stack */}
      <RealTimeToasts toasts={toasts} onRemove={handleRemoveToast} />

      {/* Ctrl+K Command Palette */}
      <CommandPalette 
        onNavigate={(p) => {
          if (!isAuthenticated) setIsAuthenticated(true);
          setCurrentPage(p);
        }} 
        onToggleDemo={() => setDemoActive(!demoActive)} 
        demoActive={demoActive} 
      />

      {/* Guided Tour */}
      {showTour && (
        <GuidedTour 
          onNavigate={(p) => setCurrentPage(p)} 
          onClose={() => setShowTour(false)} 
        />
      )}

      {/* Floating Quantum AI Bot */}
      {isAuthenticated && (
        <FloatingAI 
          onNavigate={(p) => setCurrentPage(p)} 
          onAddAlert={(title) => {
            // Push simulated custom alerts
          }} 
        />
      )}

      {/* LANDING PAGE ROUTE */}
      {currentPage === 'landing' && (
        <LandingPage 
          onLaunch={handleLaunchFromLanding} 
          onWatchDemo={handleWatchDemoFromLanding} 
        />
      )}

      {/* LOGIN ROUTE */}
      {currentPage === 'login' && (
        <LoginPage onLoginSuccess={handleLoginSuccess} />
      )}

      {/* AUTHENTICATED WORKBENCH SHELL */}
      {currentPage !== 'landing' && currentPage !== 'login' && (
        <div className="flex-1 flex overflow-hidden">
          
          {/* Left Glassmorphic Sidebar */}
          {sidebarOpen && (
            <aside className="w-64 glass-panel border-r border-white/5 flex flex-col z-30 animate-in slide-in-from-left duration-300">
              
              {/* Logo Section */}
              <div className="p-5 border-b border-white/10 flex items-center space-x-3 bg-gradient-to-r from-cyber-navyLight to-cyber-navy">
                <div className="h-8 w-8 rounded bg-gradient-to-tr from-cyan-500 to-purple-500 p-0.5 flex items-center justify-center">
                  <div className="h-full w-full rounded bg-cyber-navy flex items-center justify-center">
                    <Shield className="h-4.5 w-4.5 text-cyan-400" />
                  </div>
                </div>
                <div>
                  <h1 className="text-sm font-black tracking-wider text-glow-cyan text-white">QUANTUM<span className="text-cyan-400">SHIELD</span></h1>
                  <span className="block text-[8px] text-slate-500 tracking-widest font-mono">SEC OPERATIONS CENTRE</span>
                </div>
              </div>

              {/* Sidebar Navigation */}
              <nav className="flex-1 overflow-y-auto p-3 space-y-1">
                {sidebarItems.map((item) => {
                  const isActive = currentPage === item.id;
                  const activeStyle = isActive 
                    ? 'bg-gradient-to-r from-cyan-500/15 to-cyber-blue/15 text-cyan-300 border-l-2 border-cyan-400 shadow-[inset_0_0_10px_rgba(0,240,255,0.05)]' 
                    : 'text-slate-400 hover:bg-white/5 hover:text-white border-l-2 border-transparent';

                  return (
                    <button
                      key={item.id}
                      onClick={() => setCurrentPage(item.id)}
                      className={`w-full text-left py-2 px-3.5 rounded-lg text-xs font-mono uppercase tracking-wide transition flex items-center space-x-3 cursor-pointer ${activeStyle}`}
                    >
                      {item.icon}
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </nav>

              {/* Sidebar Footer (Live Simulator Control Panel) */}
              <div className="p-4 border-t border-white/10 bg-black/30 space-y-3 font-mono">
                <div className="flex items-center justify-between text-[9px] text-slate-400">
                  <span>THREAT SIMULATOR:</span>
                  <span className={`font-bold ${demoActive ? 'text-cyan-400 animate-pulse' : 'text-slate-500'}`}>
                    {demoActive ? 'RUNNING' : 'PAUSED'}
                  </span>
                </div>

                <button
                  onClick={() => setDemoActive(!demoActive)}
                  className={`w-full py-2 rounded text-[10px] font-bold uppercase transition-all duration-300 flex items-center justify-center space-x-2 border cursor-pointer ${
                    demoActive 
                      ? 'bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border-cyan-500/40 shadow-[0_0_12px_rgba(0,240,255,0.15)]'
                      : 'bg-white/5 hover:bg-white/10 text-slate-400 border-white/5'
                  }`}
                >
                  <RefreshCw className={`h-3 w-3 ${demoActive ? 'animate-spin' : ''}`} style={{ animationDuration: '6s' }} />
                  <span>{demoActive ? 'PAUSE LIVE SIMULATION' : 'LAUNCH LIVE DEMO'}</span>
                </button>

                <div className="text-center">
                  <button
                    onClick={() => setShowTour(true)}
                    className="text-[9px] text-slate-500 hover:text-cyan-400 transition cursor-pointer"
                  >
                    Quick Guided Tour
                  </button>
                </div>
              </div>

            </aside>
          )}

          {/* Right Core Content Area */}
          <div className="flex-1 flex flex-col overflow-hidden relative">
            
            {/* Header */}
            <header className="h-16 border-b border-white/5 bg-cyber-navy/80 backdrop-blur-md flex items-center justify-between px-6 z-20 shrink-0">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                  className="p-1.5 rounded hover:bg-white/5 text-slate-400 hover:text-white transition cursor-pointer"
                  title="Toggle Global Sidebar"
                >
                  <Menu className="h-5 w-5" />
                </button>
                
                {/* Active user details */}
                <div className="hidden sm:flex items-center space-x-2.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span className="text-xs font-mono text-slate-400 uppercase tracking-wide">
                    OPERATOR: <span className="text-slate-200 font-bold">{currentUser.username}</span> ({currentUser.role})
                  </span>
                </div>
              </div>

              {/* Command Palette guide + Notification Bell + Logout */}
              <div className="flex items-center space-x-4 font-mono text-[10px] text-slate-400 relative">
                <span className="hidden md:inline-block px-2 py-1 bg-white/5 border border-white/5 rounded">
                  Press <kbd className="font-bold text-cyan-400">Ctrl+K</kbd> for command portal
                </span>

                {/* Interactive Notification Bell */}
                <div className="relative">
                  <button
                    onClick={() => setShowNotificationsDropdown(!showNotificationsDropdown)}
                    className="p-1.5 rounded hover:bg-white/5 text-slate-400 hover:text-white transition cursor-pointer relative"
                    title="Active Threat Alerts"
                  >
                    <span className="absolute top-1 right-1 flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                    </span>
                    <Bell className="h-4 w-4" />
                  </button>

                  {/* Dropdown Card */}
                  {showNotificationsDropdown && (
                    <div className="absolute right-0 mt-2 w-80 rounded-xl glass-panel-glow border-cyan-500/40 p-4 shadow-[0_0_30px_rgba(0,240,255,0.2)] animate-in fade-in slide-in-from-top-2 duration-200 z-50 text-left">
                      <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-2">
                        <span className="text-[10px] font-bold text-white uppercase tracking-wider">Active Incident Queue</span>
                        <span className="text-[9px] text-cyan-400 font-mono">{alerts.length} ALERTS</span>
                      </div>
                      <div className="space-y-2 max-h-60 overflow-y-auto">
                        {alerts.slice(0, 4).map((alt) => (
                          <div
                            key={alt.id}
                            onClick={() => {
                              setSelectedEntityValue(alt.affectedEntities[0] || '');
                              setCurrentPage('investigation');
                              setShowNotificationsDropdown(false);
                            }}
                            className="p-2 rounded bg-white/5 border border-white/5 hover:border-cyan-500/25 transition cursor-pointer text-[10px]"
                          >
                            <div className="flex justify-between font-mono">
                              <span className="text-red-400 font-bold">[{alt.id}]</span>
                              <span className="text-slate-500">{new Date(alt.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                            </div>
                            <p className="font-bold text-slate-200 truncate mt-0.5">{alt.title}</p>
                            <p className="text-[9px] text-slate-400 truncate leading-tight mt-0.5">{alt.description}</p>
                          </div>
                        ))}
                      </div>
                      <div className="border-t border-white/10 pt-2 mt-2 text-center">
                        <button
                          onClick={() => {
                            setCurrentPage('threat-intel');
                            setShowNotificationsDropdown(false);
                          }}
                          className="text-[9px] text-cyan-400 hover:text-cyan-300 font-bold uppercase transition"
                        >
                          View Full Threat Matrix →
                        </button>
                      </div>
                    </div>
                  )}
                </div>
                
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-1 px-3 py-1.5 rounded bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 transition cursor-pointer font-bold uppercase text-[9px]"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline-block">LOCK SESSION</span>
                </button>
              </div>
            </header>

            {/* Core Body Container */}
            <main className="flex-1 overflow-y-auto p-6 space-y-6">
              <div className="max-w-7xl mx-auto w-full">
                
                {currentPage === 'dashboard' && (
                  <DashboardPage 
                    transactions={transactions} 
                    telemetry={telemetry} 
                    alerts={alerts} 
                    onNavigate={(p) => setCurrentPage(p)}
                    onSelectEntity={(type, val) => setSelectedEntityValue(val)}
                    demoActive={demoActive}
                  />
                )}

                {currentPage === 'correlation-engine' && (
                  <CorrelationEnginePage />
                )}

                {currentPage === 'investigation' && (
                  <InvestigationPage initialSearchVal={selectedEntityValue} />
                )}

                {currentPage === 'transaction-intel' && (
                  <TransactionIntelPage 
                    transactions={transactions}
                    onSelectEntity={(type, val) => setSelectedEntityValue(val)}
                    onNavigate={(p) => setCurrentPage(p)}
                  />
                )}

                {currentPage === 'threat-intel' && (
                  <ThreatIntelPage />
                )}

                {currentPage === 'user-behavior' && (
                  <UserBehaviorPage />
                )}

                {currentPage === 'device-intel' && (
                  <DeviceIntelPage />
                )}

                {currentPage === 'quantum-security' && (
                  <QuantumSecurityPage />
                )}

                {currentPage === 'analytics' && (
                  <AnalyticsPage />
                )}

                {currentPage === 'architecture' && (
                  <ArchitecturePage />
                )}

                {currentPage === 'settings' && (
                  <SettingsPage />
                )}

              </div>
            </main>

          </div>
        </div>
      )}

    </div>
  );
}

export default App;
export { App }; // support both default and named imports to prevent resolution failures
