import React from 'react';
import { ToggleRight, AlertTriangle, ShieldCheck, Activity, Sliders, Zap } from 'lucide-react';

interface TopTowerRibbonProps {
  totalFlags: number;
  activeCanaries: number;
  errorRate: number;
  onMasterKill: () => void;
  onOpenAISettings: () => void;
}

export const TopTowerRibbon: React.FC<TopTowerRibbonProps> = ({
  totalFlags,
  activeCanaries,
  errorRate,
  onMasterKill,
  onOpenAISettings,
}) => {
  return (
    <div className="h-[72px] bg-[#080e17] border-b border-[#1b2a42] px-6 flex items-center justify-between shrink-0">
      {/* Left: Branding */}
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-[#10b981]/20 border border-[#10b981]/50 flex items-center justify-center text-[#10b981]">
          <ToggleRight className="w-6 h-6" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-bold text-white text-base tracking-tight">Emerald Toggle Control Tower</h1>
            <span className="px-2 py-0.5 rounded-full text-xs font-mono bg-[#10b981]/20 text-[#10b981] border border-[#10b981]/40">
              Canary Engine Active
            </span>
          </div>
          <p className="text-xs text-[#94a3b8] font-mono">
            {totalFlags} Feature Flags • {activeCanaries} Live Canaries
          </p>
        </div>
      </div>

      {/* Center: Production Telemetry */}
      <div className="hidden lg:flex items-center gap-6 bg-[#030508] px-4 py-2 rounded-lg border border-[#1b2a42]">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-[#06b6d4]" />
          <span className="text-xs text-[#94a3b8]">Fleet Error Rate:</span>
          <span className="text-xs font-mono font-bold text-[#10b981]">{errorRate}% (Nominal)</span>
        </div>
        <div className="w-[1px] h-4 bg-[#1b2a42]" />
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#10b981]" />
          <span className="text-xs text-[#94a3b8]">Circuit Breaker:</span>
          <span className="text-xs font-mono font-bold text-white">Armed (Threshold: 1.0%)</span>
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMasterKill}
          className="flex items-center gap-2 px-3.5 py-2 bg-[#ef4444] hover:bg-[#dc2626] text-white text-xs font-bold rounded-lg shadow-lg shadow-red-950/40 transition-all cursor-pointer active:scale-95 animate-pulse"
        >
          <AlertTriangle className="w-4 h-4 fill-current" />
          <span>🚨 MASTER KILLSWITCH</span>
        </button>

        <button
          onClick={onOpenAISettings}
          className="p-2 bg-[#101928] hover:bg-[#1b2a42] text-[#94a3b8] hover:text-white rounded-lg border border-[#1b2a42] transition-all cursor-pointer"
          title="AI Model Settings"
        >
          <Sliders className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
