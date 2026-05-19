import { Badge } from './ui';
export function StatusPill({ status }: { status: 'Good' | 'Needs Attention' | 'Risky Tweaks Detected' | string }) {
  const cls = status === 'Good' ? 'border-safe/30 bg-safe/10 text-safe' : status === 'Risky Tweaks Detected' ? 'border-advanced/30 bg-advanced/10 text-advanced' : 'border-moderate/30 bg-moderate/10 text-moderate';
  return <Badge className={cls}>{status}</Badge>;
}
