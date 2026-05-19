import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { storage } from '../lib/storage';
import type { AppSettings, GameProfile, LogEntry, RevertEntry, StartupEntry, TweakResult } from '../types';

interface AppStore {
  settings: AppSettings;
  setSettings: (settings: AppSettings) => void;
  reverts: RevertEntry[];
  logs: LogEntry[];
  games: GameProfile[];
  setGames: (games: GameProfile[]) => void;
  startup: StartupEntry[];
  setStartup: (items: StartupEntry[]) => void;
  activePreset: string | null;
  setActivePreset: (preset: string | null) => void;
  recordTweak: (tweakId: string, tweakName: string, result: TweakResult) => void;
  addLog: (level: LogEntry['level'], message: string) => void;
  markReverted: (id: string) => void;
  resetAppData: () => void;
}

const Context = createContext<AppStore | null>(null);
const id = () => crypto.randomUUID?.() ?? `${Date.now()}-${Math.random()}`;

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const [settings, setSettingsState] = useState(storage.getSettings);
  const [reverts, setReverts] = useState(storage.getReverts);
  const [logs, setLogs] = useState(storage.getLogs);
  const [games, setGamesState] = useState<GameProfile[]>(() => storage.getGames().length ? storage.getGames() : defaultGames());
  const [startup, setStartupState] = useState(storage.getStartup);
  const [activePreset, setActivePresetState] = useState<string | null>(storage.getActivePreset);

  useEffect(() => storage.setSettings(settings), [settings]);
  useEffect(() => storage.setReverts(reverts), [reverts]);
  useEffect(() => storage.setLogs(logs), [logs]);
  useEffect(() => storage.setGames(games), [games]);
  useEffect(() => storage.setStartup(startup), [startup]);
  useEffect(() => storage.setActivePreset(activePreset), [activePreset]);

  const api = useMemo<AppStore>(() => ({
    settings,
    setSettings: setSettingsState,
    reverts,
    logs,
    games,
    setGames: setGamesState,
    startup,
    setStartup: setStartupState,
    activePreset,
    setActivePreset: setActivePresetState,
    recordTweak: (tweakId, tweakName, result) => {
      const timestamp = new Date().toISOString();
      if (result.oldValue || result.newValue || result.revertCommand) {
        setReverts((items) => [{ id: id(), tweakId, tweakName, timestamp, oldValue: result.oldValue ?? 'Unknown', newValue: result.newValue ?? result.message, revertCommand: result.revertCommand ?? 'Use matching tweak revert action', reverted: false }, ...items]);
      }
      setLogs((items) => [{ id: id(), timestamp, level: result.ok ? 'info' : 'warning', message: `${tweakName}: ${result.message}` }, ...items]);
    },
    addLog: (level, message) => setLogs((items) => [{ id: id(), timestamp: new Date().toISOString(), level, message }, ...items]),
    markReverted: (entryId) => setReverts((items) => items.map((entry) => entry.id === entryId ? { ...entry, reverted: true } : entry)),
    resetAppData: () => { storage.reset(); setSettingsState(storage.getSettings()); setReverts([]); setLogs([]); setGamesState(defaultGames()); setStartupState([]); setActivePresetState(null); },
  }), [activePreset, games, logs, reverts, settings, startup]);

  return <Context.Provider value={api}>{children}</Context.Provider>;
}

export function useAppStore() {
  const value = useContext(Context);
  if (!value) throw new Error('useAppStore must be used inside AppStoreProvider');
  return value;
}

function defaultGames(): GameProfile[] {
  return ['CS2', 'DayZ', 'Escape From Tarkov', 'Rust', 'Fortnite', 'Warzone', 'Custom Game'].map((name) => ({ id: name.toLowerCase().replace(/ /g, '-'), name, executablePath: '', priority: 'AboveNormal', recommendedTweaks: ['game-mode-on', 'xbox-capture-off', 'process-priority'] }));
}
