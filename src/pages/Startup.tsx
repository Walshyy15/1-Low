import { useEffect } from 'react';
import { getStartupEntries } from '../lib/system';
import { PageHeader, Card, Field, inputClass, Badge } from '../components/ui';
import { useAppStore } from '../store/appStore';
export function Startup() {
  const { startup, setStartup } = useAppStore();
  useEffect(() => { if (!startup.length) getStartupEntries().then(setStartup); }, []);
  return <><PageHeader title="Startup Manager">Review startup entries and choose Ignore, Review, or Disable. 1% Low does not disable anything automatically.</PageHeader><div className="grid gap-4">{startup.map((item) => <Card key={item.id}><div className="grid gap-4 md:grid-cols-[1.4fr_1fr_220px]"><div><div className="flex items-center gap-2"><h3 className="font-semibold text-white">{item.name}</h3>{item.enabled ? <Badge>Enabled</Badge> : <Badge>Disabled</Badge>}</div><p className="mt-2 text-sm text-muted">{item.source} · Publisher: {item.publisher ?? 'Unknown - review carefully'}</p></div><p className="text-sm text-muted">Unknown entries can be drivers, anti-cheat, audio utilities, or malware. Research before disabling.</p><Field label="Decision"><select className={inputClass} value={item.decision} onChange={(e) => setStartup(startup.map((s) => s.id === item.id ? { ...s, decision: e.target.value as typeof item.decision } : s))}><option>Ignore</option><option>Review</option><option>Disable</option></select></Field></div></Card>)}</div></>;
}
