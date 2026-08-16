import React from 'react';
import { Activity, ShieldAlert, Cpu, CheckCircle2, Download, AlertTriangle } from 'lucide-react';
import { FeatureFlag } from '../types/ipc';

interface RightCircuitTelemetryProps {
  flag: FeatureFlag;
  onKillFlag: () => void;
}

export const RightCircuitTelemetry: React.FC<RightCircuitTelemetryProps> = ({
  flag,
  onKillFlag,
}) => {
  return (
    <div className="w-[380px] bg-[#080e17] border-l border-[#1b2a42] flex flex-col shrink-0 overflow-y-auto p-5 space-y-6">
      {/* Telemetry Header */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-[#06b6d4]">
            <Activity className="w-4 h-4" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">Canary Cohort Telemetry</h3>
          </div>
          <span className="text-xs font-mono text-[#10b981]">Realtime Sentry</span>
        </div>

        <div className="p-4 bg-[#101928] border border-[#1b2a42] rounded-xl space-y-3 text-xs">
          <div className="flex items-center justify-between font-mono">
            <span className="text-[#94a3b8]">Control Error Rate:</span>
            <span className="text-white font-bold">0.012%</span>
          </div>

          <div className="flex items-center justify-between font-mono">
            <span className="text-[#94a3b8]">Canary Error Rate:</span>
            <span
              className={`font-bold ${
                flag.canary_error_rate > 1.0 ? 'text-[#ef4444]' : 'text-[#10b981]'
              }`}
            >
              {flag.canary_error_rate}%
            </span>
          </div>

          <div className="flex items-center justify-between font-mono">
            <span className="text-[#94a3b8]">P95 Latency:</span>
            <span className="text-[#38bdf8] font-bold">34.2 ms</span>
          </div>

          <div className="pt-2 border-t border-[#1b2a42] flex items-center justify-between font-mono text-[11px]">
            <span className="text-[#94a3b8]">Circuit Breaker Trip:</span>
            <span className="text-[#ef4444] font-bold">&gt; 1.00%</span>
          </div>
        </div>
      </div>

      {/* Manual Killswitch Action */}
      <div className="space-y-3">
        <h4 className="text-xs font-bold uppercase tracking-wider text-white">Safety Emergency Controls</h4>

        <button
          onClick={onKillFlag}
          className="w-full py-2.5 px-4 bg-[#ef4444]/20 hover:bg-[#ef4444]/30 text-[#ef4444] text-xs font-semibold rounded-xl border border-[#ef4444]/40 flex items-center justify-between transition-all cursor-pointer"
        >
          <span>Trip Circuit & Disable Flag</span>
          <ShieldAlert className="w-4 h-4" />
        </button>

        <button
          onClick={() => alert(`Synced feature flag state for ${flag.flag_key} to LaunchDarkly and Unleash.`)}
          className="w-full py-2.5 px-4 bg-[#101928] hover:bg-[#1b2a42] text-[#06b6d4] text-xs font-semibold rounded-xl border border-[#1b2a42] flex items-center justify-between transition-all cursor-pointer"
        >
          <span>Sync State to LaunchDarkly / Unleash</span>
          <Download className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
