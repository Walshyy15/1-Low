import type { Preset } from '../types';
import { RiskBadge } from './RiskBadge';
import { Button, Card } from './ui';
export function PresetCard({ preset, onApply }: { preset: Preset; onApply: (preset: Preset) => void }) {
  return <Card><div className="flex items-start justify-between gap-3"><div><h3 className="text-xl font-bold text-white">{preset.name}</h3><p className="mt-2 text-sm text-muted">{preset.summary}</p></div><RiskBadge level={preset.riskLevel} /></div><p className="mt-4 text-sm text-slate-300">{preset.expectedBenefit}</p><div className="mt-4 grid gap-4 md:grid-cols-2"><div><p className="mb-2 text-sm font-semibold text-white">Will change</p><ul className="space-y-1 text-sm text-muted">{preset.changes.map((item) => <li key={item}>• {item}</li>)}</ul></div><div><p className="mb-2 text-sm font-semibold text-white">Will not change</p><ul className="space-y-1 text-sm text-muted">{preset.notChanged.map((item) => <li key={item}>• {item}</li>)}</ul></div></div><Button className="mt-5" onClick={() => onApply(preset)}>Review preset</Button></Card>;
}
