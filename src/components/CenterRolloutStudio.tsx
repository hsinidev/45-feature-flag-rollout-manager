import React from 'react';
import { Sliders, Zap, ShieldAlert, Check, RefreshCw } from 'lucide-react';
import { FeatureFlag } from '../types/ipc';

interface CenterRolloutStudioProps {
  flag: FeatureFlag;
  onUpdateRollout: (pct: number) => void;
}

export const CenterRolloutStudio: React.FC<CenterRolloutStudioProps> = ({
  flag,
  onUpdateRollout,
}) => {
  return (
    <div className="flex-1 bg-[#030508] flex flex-col overflow-y-auto p-6 space-y-6">
      {/* Active Flag Header Card */}
      <div className="bg-[#080e17] border border-[#1b2a42] rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-[#1b2a42] pb-3">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#10b981]">Canary Flag Configuration</span>
            <h2 className="text-base font-bold text-white font-mono mt-0.5">{flag.flag_key}</h2>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-full text-xs font-mono bg-[#101928] text-white border border-[#1b2a42]">
              Env: {flag.target_environment}
            </span>
          </div>
        </div>

        <p className="text-xs text-[#94a3b8] leading-relaxed">{flag.description}</p>
      </div>

      {/* Canary Percentage Rollout Slider */}
      <div className="bg-[#080e17] border border-[#1b2a42] rounded-2xl p-6 space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-[#06b6d4]">
            <Sliders className="w-4 h-4" />
            <h3 className="font-bold text-xs uppercase tracking-wider text-white">Canary Traffic Distribution</h3>
          </div>
          <span className="text-sm font-mono font-bold text-[#10b981]">{flag.rollout_percentage}% Audience</span>
        </div>

        <input
          type="range"
          min="0"
          max="100"
          step="5"
          value={flag.rollout_percentage}
          onChange={(e) => onUpdateRollout(Number(e.target.value))}
          className="w-full h-2 bg-[#101928] rounded-lg appearance-none cursor-pointer accent-[#10b981]"
        />

        {/* Quick Stepper Buttons */}
        <div className="grid grid-cols-4 gap-2">
          {[10, 25, 50, 100].map((pct) => (
            <button
              key={pct}
              onClick={() => onUpdateRollout(pct)}
              className={`py-2 rounded-xl text-xs font-mono font-bold border transition-all cursor-pointer ${
                flag.rollout_percentage === pct
                  ? 'bg-[#10b981] text-[#030508] border-[#10b981]'
                  : 'bg-[#101928] text-[#94a3b8] hover:text-white border-[#1b2a42]'
              }`}
            >
              {pct}% Rollout
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
