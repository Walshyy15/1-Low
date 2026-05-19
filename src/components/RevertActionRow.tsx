import type { RevertEntry } from '../types';
import { formatDate } from '../lib/utils';
import { Button, Badge } from './ui';
export function RevertActionRow({ entry, onRevert }: { entry: RevertEntry; onRevert: (entry: RevertEntry) => void }) {
  return <div className="grid gap-3 rounded-xl border border-border bg-background/50 p-4 lg:grid-cols-[1.2fr_1fr_1fr_auto]"><div><p className="font-semibold text-white">{entry.tweakName}</p><p className="text-xs text-muted">{formatDate(entry.timestamp)}</p></div><p className="text-sm text-muted"><span className="text-slate-300">Old:</span> {entry.oldValue}</p><p className="text-sm text-muted"><span className="text-slate-300">New:</span> {entry.newValue}</p><div className="flex items-center gap-2">{entry.reverted && <Badge>Reverted</Badge>}<Button variant="secondary" disabled={entry.reverted} onClick={() => onRevert(entry)}>Revert</Button></div></div>;
}
