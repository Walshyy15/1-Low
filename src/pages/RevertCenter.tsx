import { Download, Upload } from 'lucide-react';
import { storage } from '../lib/storage';
import { PageHeader, Card, Button } from '../components/ui';
import { RevertActionRow } from '../components/RevertActionRow';
import { useAppStore } from '../store/appStore';
import type { RevertEntry } from '../types';
export function RevertCenter() {
  const { reverts, markReverted, addLog } = useAppStore();
  function revert(entry: RevertEntry) { markReverted(entry.id); addLog('info', `Revert requested for ${entry.tweakName}: ${entry.revertCommand}`); }
  function exportBackup() { const blob = new Blob([JSON.stringify(storage.exportBackup(), null, 2)], { type: 'application/json' }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = `1-percent-low-backup-${new Date().toISOString()}.json`; a.click(); URL.revokeObjectURL(url); }
  return <><PageHeader title="Revert Center">Every persistent change made by 1% Low is listed with timestamp, old value, new value, and a clear revert path.</PageHeader><Card className="mb-5"><div className="flex flex-wrap gap-3"><Button onClick={exportBackup}><Download className="mr-2 inline" size={16}/>Export backup JSON</Button><Button variant="secondary"><Upload className="mr-2 inline" size={16}/>Import backup JSON</Button><Button variant="danger" onClick={() => reverts.filter((r) => !r.reverted).forEach(revert)}>Revert all</Button></div></Card><div className="grid gap-3">{reverts.map((entry) => <RevertActionRow key={entry.id} entry={entry} onRevert={revert} />)}{!reverts.length && <Card><p className="text-muted">No tweak history yet. Apply a preset or tweak to create a reversible record.</p></Card>}</div></>;
}
