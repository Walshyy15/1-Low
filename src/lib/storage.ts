import type { AppSettings, GameProfile, LogEntry, RevertEntry, StartupEntry } from '../types';

const keys = {
  revert: 'onePercentLow.revertHistory',
  logs: 'onePercentLow.logs',
  settings: 'onePercentLow.settings',
  games: 'onePercentLow.gameProfiles',
  startup: 'onePercentLow.startupDecisions',
  activePreset: 'onePercentLow.activePreset',
};

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value));
}

export const storage = {
  getReverts: () => read<RevertEntry[]>(keys.revert, []),
  setReverts: (items: RevertEntry[]) => write(keys.revert, items),
  getLogs: () => read<LogEntry[]>(keys.logs, []),
  setLogs: (items: LogEntry[]) => write(keys.logs, items),
  getSettings: () => read<AppSettings>(keys.settings, { theme: 'dark', safetyMode: true, launchAtStartup: false, autoCleanEnabled: false, autoCleanThresholdGb: 4, autoCleanMinIntervalMinutes: 15 }),
  setSettings: (settings: AppSettings) => write(keys.settings, settings),
  getGames: () => read<GameProfile[]>(keys.games, []),
  setGames: (items: GameProfile[]) => write(keys.games, items),
  getStartup: () => read<StartupEntry[]>(keys.startup, []),
  setStartup: (items: StartupEntry[]) => write(keys.startup, items),
  getActivePreset: () => read<string | null>(keys.activePreset, null),
  setActivePreset: (preset: string | null) => write(keys.activePreset, preset),
  exportBackup: () => ({ reverts: storage.getReverts(), logs: storage.getLogs(), settings: storage.getSettings(), games: storage.getGames(), startup: storage.getStartup(), activePreset: storage.getActivePreset(), exportedAt: new Date().toISOString() }),
  reset: () => Object.values(keys).forEach((key) => localStorage.removeItem(key)),
};
