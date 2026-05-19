import { useEffect, useState } from 'react';
import { Activity, RotateCcw } from 'lucide-react';
import { getSystemInfo, mockSystemInfo } from '../lib/system';
import type { SystemInfo } from '../types';
import { useAppStore } from '../store/appStore';
import { formatDate } from '../lib/utils';
import { PageHeader, Card, Button } from '../components/ui';
import { SystemInfoPanel } from '../components/SystemInfoPanel';

export function Dashboard({ goAnalyze }: { goAnalyze: () => void }) {
  const [info, setInfo] = useState<SystemInfo>(mockSystemInfo);
  const { logs, activePreset, reverts } = useAppStore();
  useEffect(() => { getSystemInfo().then(setInfo); }, []);
  const status = reverts.some((r) => !r.reverted && r.tweakId.includes('defender')) ? 'Risky Tweaks Detected' : info.powerPlan === 'Balanced' || info.gameMode !== 'Enabled' ? 'Needs Attention' : 'Good';
  return <><PageHeader title="Dashboard">Transparent Windows tuning for smoother games. No fake FPS promises, no hidden tweaks, and every persistent change is recorded.</PageHeader><div className="mb-5 flex flex-wrap items-center gap-3"><Button onClick={goAnalyze}><Activity className="mr-2 inline" size={16}/>Analyze My PC</Button><Button variant="secondary"><RotateCcw className="mr-2 inline" size={16}/>Open Revert Center</Button></div><SystemInfoPanel info={info} status={status} /><div className="mt-6 grid gap-4 lg:grid-cols-3"><Card><h3 className="font-semibold text-white">Current active preset</h3><p className="mt-2 text-2xl font-bold text-primary">{activePreset ?? 'None'}</p><p className="mt-2 text-sm text-muted">Presets are only applied after confirmation and history backup.</p></Card><Card><h3 className="font-semibold text-white">Last optimization run</h3><p className="mt-2 text-2xl font-bold text-primary">{formatDate(logs[0]?.timestamp)}</p><p className="mt-2 text-sm text-muted">All actions are local. No telemetry or account system is included.</p></Card><Card><h3 className="font-semibold text-white">Trust model</h3><p className="mt-2 text-sm leading-6 text-muted">1% Low treats Windows cache, power management, and GPU scheduling as nuanced systems. It explains tradeoffs and avoids snake-oil language.</p></Card></div></>;
}
