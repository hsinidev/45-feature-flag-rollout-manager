import React from 'react';
import { ToggleLeft, ToggleRight, AlertOctagon, CheckCircle2, Sliders, Shield } from 'lucide-react';
import { FeatureFlag } from '../types/ipc';

interface LeftFlagMatrixProps {
  flags: FeatureFlag[];
  selectedFlagId: string;
  onSelectFlag: (id: string) => void;
  onToggleFlag: (id: string) => void;
}

export const LeftFlagMatrix: React.FC<LeftFlagMatrixProps> = ({
  flags,
  selectedFlagId,
  onSelectFlag,
  onToggleFlag,
}) => {
  return (
    <div className="w-[480px] bg-[#080e17] border-r border-[#1b2a42] flex flex-col shrink-0">
      {/* Header */}
      <div className="p-4 border-b border-[#1b2a42] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-[#10b981]" />
          <h2 className="text-xs font-bold uppercase tracking-wider text-white">Feature Flag Matrix</h2>
        </div>
        <span className="text-xs font-mono text-[#94a3b8]">{flags.length} Flags</span>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
        {flags.map((flag) => {
          const isSelected = flag.id === selectedFlagId;

          return (
            <div
              key={flag.id}
              onClick={() => onSelectFlag(flag.id)}
              className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                isSelected
                  ? 'bg-[#101928] border-[#10b981] shadow-lg shadow-emerald-950/20'
                  : 'bg-[#030508] border-[#1b2a42] hover:border-[#2a3e5e]'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5 font-mono text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white">{flag.flag_key}</span>
                  {flag.status === 'tripped_circuit_breaker' && (
                    <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-[#ef4444]/20 text-[#ef4444] border border-[#ef4444]/40">
                      TRIPPED
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleFlag(flag.id);
                  }}
                  className="p-1 text-[#94a3b8] hover:text-white transition-all"
                >
                  {flag.is_enabled ? (
                    <ToggleRight className="w-5 h-5 text-[#10b981]" />
                  ) : (
                    <ToggleLeft className="w-5 h-5 text-[#94a3b8]" />
                  )}
                </button>
              </div>

              <p className="text-xs text-[#94a3b8] line-clamp-1 mb-2">{flag.description}</p>

              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-[#06b6d4]">Rollout: {flag.rollout_percentage}%</span>
                <span className="text-[#94a3b8]">{flag.target_segment}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
