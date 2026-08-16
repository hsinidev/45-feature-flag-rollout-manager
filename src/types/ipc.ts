export interface FeatureFlag {
  id: string;
  flag_key: string;
  description: string;
  is_enabled: boolean;
  rollout_percentage: number;
  target_environment: string;
  target_segment: string;
  canary_error_rate: number;
  status: 'healthy' | 'canary_active' | 'tripped_circuit_breaker' | 'stale';
}

export interface FlagsOverviewData {
  total_flags: number;
  active_canaries: number;
  production_error_rate: number;
  circuit_breaker_status: string;
  flags: FeatureFlag[];
}
