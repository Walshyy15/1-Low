import type { ReactNode } from 'react';
import { Card } from './ui';
export function StatCard({ label, value, detail, icon }: { label: string; value: ReactNode; detail?: string; icon?: ReactNode }) {
  return <Card className="min-h-32"><div className="flex items-start justify-between gap-3"><div><p className="text-sm text-muted">{label}</p><div className="mt-2 text-2xl font-bold text-white">{value}</div>{detail && <p className="mt-2 text-xs leading-5 text-muted">{detail}</p>}</div><div className="text-primary">{icon}</div></div></Card>;
}
