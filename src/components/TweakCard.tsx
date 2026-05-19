import { Lock, ShieldAlert } from 'lucide-react';
import type { TweakModule } from '../types';
import { RiskBadge } from './RiskBadge';
import { Button, Card, Badge } from './ui';

export function TweakCard({ tweak, onApply }: { tweak: TweakModule; onApply: (tweak: TweakModule) => void }) {
  const locked = tweak.mode === 'locked' || tweak.mode === 'readOnly';
  return <Card className="flex flex-col gap-4"><div className="flex items-start justify-between gap-3"><div><div className="flex flex-wrap items-center gap-2"><h3 className="font-semibold text-white">{tweak.name}</h3><RiskBadge level={tweak.riskLevel} />{tweak.requiresAdmin && <Badge className="border-amber-400/30 bg-amber-400/10 text-amber-200">Admin required</Badge>}{tweak.mode !== 'apply' && <Badge>{tweak.mode === 'manual' ? 'Manual Guide' : tweak.mode === 'locked' ? 'Advanced Locked' : 'Read-only'}</Badge>}</div><p className="mt-2 text-sm text-muted">{tweak.description}</p></div>{locked ? <Lock size={18} /> : <ShieldAlert size={18} className="text-primary" />}</div><div className="rounded-xl bg-background/60 p-3 text-sm leading-6 text-slate-300"><strong className="text-slate-100">Why it may help:</strong> {tweak.benefit}<br /><strong className="text-slate-100">Transparency:</strong> {tweak.explanation}</div>{tweak.warning && <p className="rounded-xl border border-advanced/30 bg-advanced/10 p-3 text-sm text-rose-100">{tweak.warning}</p>}<Button variant={locked ? 'secondary' : 'primary'} onClick={() => onApply(tweak)}>{locked ? 'View guidance' : tweak.riskLevel === 'safe' ? 'Apply with backup' : 'Review and confirm'}</Button></Card>;
}
