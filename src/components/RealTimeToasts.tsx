import React, { useState, useEffect } from 'react';
import { Shield, AlertTriangle, AlertCircle, CheckCircle, Bell, X, Sparkles } from 'lucide-react';

export interface ToastItem {
  id: string;
  title: string;
  description: string;
  type: 'INFO' | 'ALERT' | 'SUCCESS' | 'CRITICAL';
  timestamp: string;
}

export const RealTimeToasts: React.FC<{
  toasts: ToastItem[];
  onRemove: (id: string) => void;
}> = ({ toasts, onRemove }) => {
  return (
    <div className="fixed top-6 right-6 z-[100] flex flex-col space-y-3 max-w-sm w-full font-sans pointer-events-none">
      {toasts.map((toast) => {
        let borderColor = 'border-white/10';
        let bgStyle = 'glass-panel';
        let icon = <Bell className="h-5 w-5 text-cyan-400" />;
        let titleColor = 'text-white';

        if (toast.type === 'ALERT') {
          borderColor = 'border-amber-500/50';
          bgStyle = 'glass-panel-glow border-amber-500/30 shadow-[0_0_20px_rgba(255,159,10,0.15)]';
          icon = <AlertTriangle className="h-5 w-5 text-amber-400 animate-bounce" />;
          titleColor = 'text-amber-300';
        } else if (toast.type === 'CRITICAL') {
          borderColor = 'border-red-500/60';
          bgStyle = 'glass-panel-red-glow border-red-500/40 shadow-[0_0_25px_rgba(255,55,95,0.25)]';
          icon = <AlertCircle className="h-5 w-5 text-red-400 animate-pulse" />;
          titleColor = 'text-red-300 font-bold';
        } else if (toast.type === 'SUCCESS') {
          borderColor = 'border-emerald-500/50';
          bgStyle = 'glass-panel-green-glow border-emerald-500/30';
          icon = <CheckCircle className="h-5 w-5 text-emerald-400" />;
          titleColor = 'text-emerald-300';
        } else if (toast.type === 'INFO') {
          borderColor = 'border-cyan-500/40';
          bgStyle = 'glass-panel-glow border-cyan-500/30';
          icon = <Sparkles className="h-5 w-5 text-cyan-400 animate-spin' style={{ animationDuration: '4s' }}" />;
          titleColor = 'text-cyan-300';
        }

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start p-4 rounded-xl border ${bgStyle} transition-all duration-300 animate-in slide-in-from-right duration-300 flex-1`}
          >
            <div className="flex-shrink-0 mr-3">{icon}</div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <p className={`text-xs font-bold ${titleColor} truncate`}>{toast.title}</p>
                <span className="text-[9px] text-slate-500 font-mono ml-2">{toast.timestamp}</span>
              </div>
              <p className="text-[11px] text-slate-300 mt-1 leading-normal whitespace-pre-wrap">{toast.description}</p>
            </div>
            <button
              onClick={() => onRemove(toast.id)}
              className="flex-shrink-0 ml-3 text-slate-500 hover:text-slate-200 transition cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
