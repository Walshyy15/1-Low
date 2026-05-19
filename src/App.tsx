import { useState } from 'react';
import { Activity, BarChart3, DatabaseBackup, Gamepad2, Gauge, History, LayoutDashboard, MemoryStick, Settings as SettingsIcon, SlidersHorizontal } from 'lucide-react';
import { AppStoreProvider, useAppStore } from './store/appStore';
import { Dashboard } from './pages/Dashboard';
import { Analyze } from './pages/Analyze';
import { Presets } from './pages/Presets';
import { Memory } from './pages/Memory';
import { GameProfiles } from './pages/GameProfiles';
import { Startup } from './pages/Startup';
import { RevertCenter } from './pages/RevertCenter';
import { Logs } from './pages/Logs';
import { Settings } from './pages/Settings';
import { cn } from './lib/utils';
import { tweakRegistry } from './tweaks/registry';
import { TweakCard } from './components/TweakCard';
import type { TweakModule } from './types';

const nav = [
  ['dashboard', 'Dashboard', LayoutDashboard], ['analyze', 'Analyze', Activity], ['presets', 'Presets', Gauge], ['tweaks', 'Tweak Library', SlidersHorizontal], ['memory', 'Memory', MemoryStick], ['games', 'Game Profiles', Gamepad2], ['startup', 'Startup', BarChart3], ['revert', 'Revert Center', DatabaseBackup], ['logs', 'Logs', History], ['settings', 'Settings', SettingsIcon],
] as const;

type Page = typeof nav[number][0];

function Shell() {
  const [page, setPage] = useState<Page>('dashboard');
  return <div className="min-h-screen bg-background text-slate-100"><div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top_left,rgba(110,231,249,0.18),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(167,139,250,0.14),transparent_30%)]" /><aside className="fixed inset-y-0 left-0 z-10 hidden w-72 border-r border-border bg-background/85 p-5 backdrop-blur xl:block"><div className="mb-8"><p className="text-3xl font-black tracking-tight text-white">1% Low</p><p className="mt-2 text-sm leading-5 text-muted">Transparent Windows tuning for smoother games.</p></div><nav className="grid gap-1">{nav.map(([id, label, Icon]) => <button key={id} onClick={() => setPage(id)} className={cn('flex items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-medium text-muted transition hover:bg-panel hover:text-white', page === id && 'bg-panel text-white ring-1 ring-border')}><Icon size={18}/>{label}</button>)}</nav><div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-primary/20 bg-primary/10 p-4 text-xs leading-5 text-cyan-100">No telemetry. No account. Local-first backups and logs.</div></aside><main className="relative z-0 mx-auto max-w-7xl px-4 py-6 xl:ml-72 xl:px-8"><div className="mb-5 flex gap-2 overflow-auto xl:hidden">{nav.map(([id, label]) => <button key={id} onClick={() => setPage(id)} className={cn('shrink-0 rounded-full border border-border px-3 py-2 text-sm text-muted', page === id && 'bg-panel text-white')}>{label}</button>)}</div>{page === 'dashboard' && <Dashboard goAnalyze={() => setPage('analyze')} />}{page === 'analyze' && <Analyze />}{page === 'presets' && <Presets />}{page === 'tweaks' && <TweakLibrary />}{page === 'memory' && <Memory />}{page === 'games' && <GameProfiles />}{page === 'startup' && <Startup />}{page === 'revert' && <RevertCenter />}{page === 'logs' && <Logs />}{page === 'settings' && <Settings />}</main></div>;
}

function TweakLibrary() {
  const { recordTweak } = useAppStore();
  async function apply(tweak: TweakModule) { recordTweak(tweak.id, tweak.name, await tweak.apply()); }
  return <><div className="mb-6"><p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary">Modular registry</p><h1 className="text-3xl font-bold text-white">Tweak Library</h1><p className="mt-2 max-w-3xl text-muted">Each tweak declares risk, admin requirements, status, apply, revert, explanation, and warnings. Risky items are locked or manual in the MVP.</p></div><div className="grid gap-4 xl:grid-cols-2">{tweakRegistry.map((tweak) => <TweakCard key={tweak.id} tweak={tweak} onApply={apply} />)}</div></>;
}

export default function App() { return <AppStoreProvider><Shell /></AppStoreProvider>; }
