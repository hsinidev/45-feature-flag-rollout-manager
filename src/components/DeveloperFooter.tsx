import React from 'react';
import { Database, Cpu, CheckCircle2 } from 'lucide-react';

export const DeveloperFooter: React.FC = () => {
  return (
    <footer className="h-7 bg-[#080e17] border-t border-[#1b2a42] px-4 flex items-center justify-between text-[11px] font-mono text-[#94a3b8] shrink-0">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5 text-[#10b981]">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Sub-Millisecond Murmur3 Evaluator Active</span>
        </div>
        <div className="w-[1px] h-3.5 bg-[#1b2a42]" />
        <div className="flex items-center gap-1.5">
          <Database className="w-3.5 h-3.5 text-[#06b6d4]" />
          <span>rusqlite: feature_flags.db (WAL)</span>
        </div>
        <div className="w-[1px] h-3.5 bg-[#1b2a42]" />
        <div className="flex items-center gap-1.5">
          <Cpu className="w-3.5 h-3.5 text-[#10b981]" />
          <span>Circuit Breaker: Auto-Trip Watchdog ON</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <span>Memory: 41.6 MB</span>
        <div className="w-[1px] h-3.5 bg-[#1b2a42]" />
        <span className="text-[#10b981]">Tauri v2 Native Desktop Host</span>
      </div>
    </footer>
  );
};
