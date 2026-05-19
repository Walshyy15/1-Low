export type RiskLevel = 'safe' | 'moderate' | 'advanced';
export type PriorityLevel = 'High' | 'Medium' | 'Low';
export type TweakMode = 'apply' | 'revert' | 'manual' | 'locked' | 'readOnly';

export interface SystemInfo {
  cpuModel: string;
  gpuModel: string;
  ramTotalGb: number;
  ramUsedGb: number;
  ramAvailableGb: number;
  standbyCacheGb?: number;
  windowsVersion: string;
  powerPlan: string;
  gameMode: 'Enabled' | 'Disabled' | 'Unknown';
  hags: 'Enabled' | 'Disabled' | 'Unknown';
  admin: boolean;
  pagefile: string;
  diskFreeGb: number;
  cpuCores: number;
  intelHybrid: boolean;
  nvidiaDetected: boolean;
  timerResolution: string;
  batteryMode: 'AC' | 'Battery' | 'Desktop/Unknown';
  startupCount: number;
}

export interface Recommendation {
  id: string;
  priority: PriorityLevel;
  detected: string;
  whyItMatters: string;
  suggestedAction: string;
  riskLevel: RiskLevel;
  revertMethod: string;
}

export interface TweakStatus {
  state: 'applied' | 'notApplied' | 'unknown' | 'manual';
  detail: string;
}

export interface TweakModule {
  id: string;
  name: string;
  category: string;
  description: string;
  benefit: string;
  riskLevel: RiskLevel;
  requiresAdmin: boolean;
  mode: TweakMode;
  explanation: string;
  warning?: string;
  readStatus: () => Promise<TweakStatus>;
  apply: () => Promise<TweakResult>;
  revert: () => Promise<TweakResult>;
}

export interface TweakResult {
  ok: boolean;
  message: string;
  oldValue?: string;
  newValue?: string;
  revertCommand?: string;
}

export interface Preset {
  id: string;
  name: string;
  summary: string;
  expectedBenefit: string;
  riskLevel: RiskLevel;
  tweakIds: string[];
  changes: string[];
  notChanged: string[];
}

export interface RevertEntry {
  id: string;
  tweakId: string;
  tweakName: string;
  timestamp: string;
  oldValue: string;
  newValue: string;
  revertCommand: string;
  reverted: boolean;
}

export interface LogEntry {
  id: string;
  timestamp: string;
  level: 'info' | 'warning' | 'error';
  message: string;
}

export interface GameProfile {
  id: string;
  name: string;
  executablePath: string;
  priority: 'Normal' | 'AboveNormal' | 'High';
  recommendedTweaks: string[];
  presetApplied?: string;
}

export interface StartupEntry {
  id: string;
  name: string;
  source: string;
  enabled: boolean;
  decision: 'Ignore' | 'Review' | 'Disable';
  publisher?: string;
}

export interface AppSettings {
  theme: 'dark' | 'system';
  safetyMode: boolean;
  launchAtStartup: boolean;
  autoCleanEnabled: boolean;
  autoCleanThresholdGb: number;
  autoCleanMinIntervalMinutes: number;
}
