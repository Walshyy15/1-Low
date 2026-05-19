import type { RiskLevel } from '../types';
import { Badge } from './ui';

export function RiskBadge({ level }: { level: RiskLevel }) {
  const map = { safe: 'border-safe/30 bg-safe/10 text-safe', moderate: 'border-moderate/30 bg-moderate/10 text-moderate', advanced: 'border-advanced/30 bg-advanced/10 text-advanced' } as const;
  return <Badge className={map[level]}>{level === 'safe' ? 'Safe' : level === 'moderate' ? 'Moderate' : 'Advanced'}</Badge>;
}
