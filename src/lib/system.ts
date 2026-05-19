import { safeInvoke } from './tauri';
import type { Recommendation, StartupEntry, SystemInfo } from '../types';

export const mockSystemInfo: SystemInfo = {
  cpuModel: 'Windows gaming CPU (read-only detection pending)',
  gpuModel: 'Detected GPU will appear here in Tauri on Windows',
  ramTotalGb: 32,
  ramUsedGb: 14.2,
  ramAvailableGb: 17.8,
  standbyCacheGb: 5.4,
  windowsVersion: 'Windows 11',
  powerPlan: 'Balanced',
  gameMode: 'Unknown',
  hags: 'Unknown',
  admin: false,
  pagefile: 'System managed',
  diskFreeGb: 180,
  cpuCores: 16,
  intelHybrid: false,
  nvidiaDetected: false,
  timerResolution: 'Read-only probe pending',
  batteryMode: 'Desktop/Unknown',
  startupCount: 0,
};

export async function getSystemInfo() {
  return safeInvoke<SystemInfo>('get_system_info', undefined, mockSystemInfo);
}

export async function analyzeSystem(): Promise<Recommendation[]> {
  return safeInvoke<Recommendation[]>('analyze_system', undefined, buildRecommendations(await getSystemInfo()));
}

export async function getStartupEntries(): Promise<StartupEntry[]> {
  return safeInvoke<StartupEntry[]>('get_startup_entries', undefined, [
    { id: 'discord', name: 'Discord', source: 'Startup folder / registry', enabled: true, decision: 'Review', publisher: 'Discord Inc.' },
    { id: 'steam', name: 'Steam', source: 'HKCU Run', enabled: true, decision: 'Ignore', publisher: 'Valve' },
    { id: 'updater', name: 'Generic updater', source: 'HKCU Run', enabled: true, decision: 'Review' },
  ]);
}

function buildRecommendations(info: SystemInfo): Recommendation[] {
  const recs: Recommendation[] = [];
  if (info.powerPlan.toLowerCase().includes('balanced')) {
    recs.push({
      id: 'power-plan',
      priority: 'Medium',
      detected: `Current power plan is ${info.powerPlan}.`,
      whyItMatters: 'Balanced is usually fine, but some desktops may hold boost clocks less consistently during CPU-sensitive games.',
      suggestedAction: 'Consider Balanced Gaming first, or Competitive FPS if you accept higher power use and heat.',
      riskLevel: 'moderate',
      revertMethod: 'Use Revert Center or apply Restore Balanced power plan.',
    });
  }
  if (info.gameMode !== 'Enabled') {
    recs.push({ id: 'game-mode', priority: 'Low', detected: `Game Mode status: ${info.gameMode}.`, whyItMatters: 'Game Mode may reduce disruptive background activity while a game is focused.', suggestedAction: 'Enable Game Mode from Windows Settings or the safe tweak module.', riskLevel: 'safe', revertMethod: 'Turn Game Mode off in Windows Settings.' });
  }
  if (info.ramAvailableGb < 4 || (info.standbyCacheGb ?? 0) > 8) {
    recs.push({ id: 'memory', priority: info.ramAvailableGb < 4 ? 'High' : 'Low', detected: `${info.ramAvailableGb.toFixed(1)} GB available, ${info.standbyCacheGb?.toFixed(1) ?? 'unknown'} GB standby/cache.`, whyItMatters: 'Windows cache is normally useful, but low free memory during a game can contribute to paging and stutter.', suggestedAction: 'Use one-time standby cleanup only when troubleshooting memory pressure. Avoid frequent cleaning.', riskLevel: 'safe', revertMethod: 'No permanent system change; Windows rebuilds cache naturally.' });
  }
  recs.push({ id: 'hags', priority: 'Low', detected: `HAGS status: ${info.hags}.`, whyItMatters: 'Hardware-accelerated GPU scheduling can help or hurt depending on driver and game.', suggestedAction: 'Review the manual guidance before changing it. 1% Low does not force this setting in the MVP.', riskLevel: 'advanced', revertMethod: 'Windows Settings > System > Display > Graphics > Default graphics settings.' });
  return recs;
}
