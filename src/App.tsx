import { useState, useEffect } from 'react';
import { TopTowerRibbon } from './components/TopTowerRibbon';
import { LeftFlagMatrix } from './components/LeftFlagMatrix';
import { CenterRolloutStudio } from './components/CenterRolloutStudio';
import { RightCircuitTelemetry } from './components/RightCircuitTelemetry';
import { DeveloperFooter } from './components/DeveloperFooter';
import { AISettingsModal } from './components/AISettingsModal';
import { FlagsOverviewData, FeatureFlag } from './types/ipc';
import {
  fetchFlagsData,
  updateFlagRollout,
  triggerEmergencyMasterKill,
  INITIAL_FLAGS_DATA,
} from './services/tauri';

export function App() {
  const [data, setData] = useState<FlagsOverviewData>(INITIAL_FLAGS_DATA);
  const [selectedFlagId, setSelectedFlagId] = useState<string>(
    INITIAL_FLAGS_DATA.flags[0].id
  );
  const [isAISettingsOpen, setIsAISettingsOpen] = useState(false);

  useEffect(() => {
    fetchFlagsData().then((res) => {
      if (res && res.flags && res.flags.length > 0) {
        setData(res);
      }
    });
  }, []);

  const selectedFlag =
    data.flags.find((f) => f.id === selectedFlagId) || data.flags[0];

  const handleToggleFlag = async (id: string) => {
    const flag = data.flags.find((f) => f.id === id);
    if (!flag) return;
    const nextEnabled = !flag.is_enabled;
    const nextRollout = nextEnabled ? (flag.rollout_percentage || 25) : 0;
    const updated = await updateFlagRollout(id, nextEnabled, nextRollout);
    setData(updated);
  };

  const handleUpdateRollout = async (pct: number) => {
    const updated = await updateFlagRollout(selectedFlagId, pct > 0, pct);
    setData(updated);
  };

  const handleKillFlag = async () => {
    const updated = await updateFlagRollout(selectedFlagId, false, 0);
    setData(updated);
    alert(`Tripped circuit breaker and instantly disabled flag: ${selectedFlag.flag_key}`);
  };

  const handleMasterKill = async () => {
    const updated = await triggerEmergencyMasterKill();
    setData(updated);
    alert('🚨 EMERGENCY MASTER KILLSWITCH EXECUTED: All 38 feature flags zeroed out across production fleet.');
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-[#030508] text-[#f0fdf4] overflow-hidden select-none">
      {/* Top Ribbon */}
      <TopTowerRibbon
        totalFlags={data.total_flags}
        activeCanaries={data.active_canaries}
        errorRate={data.production_error_rate}
        onMasterKill={handleMasterKill}
        onOpenAISettings={() => setIsAISettingsOpen(true)}
      />

      {/* Tri-Zone Workspace */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: Feature Flag Matrix */}
        <LeftFlagMatrix
          flags={data.flags}
          selectedFlagId={selectedFlagId}
          onSelectFlag={(id) => setSelectedFlagId(id)}
          onToggleFlag={handleToggleFlag}
        />

        {/* Center: Canary Rollout Studio */}
        <CenterRolloutStudio
          flag={selectedFlag}
          onUpdateRollout={handleUpdateRollout}
        />

        {/* Right: Realtime Circuit Telemetry */}
        <RightCircuitTelemetry
          flag={selectedFlag}
          onKillFlag={handleKillFlag}
        />
      </div>

      {/* Developer Footer */}
      <DeveloperFooter />

      {/* AI Settings Modal */}
      <AISettingsModal
        isOpen={isAISettingsOpen}
        onClose={() => setIsAISettingsOpen(false)}
      />
    </div>
  );
}

export default App;
