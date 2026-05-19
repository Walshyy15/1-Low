import type { Recommendation } from '../types';
import { RiskBadge } from './RiskBadge';
import { Badge, Card } from './ui';
export function RecommendationCard({ rec }: { rec: Recommendation }) {
  const priorityClass = rec.priority === 'High' ? 'border-advanced/30 bg-advanced/10 text-advanced' : rec.priority === 'Medium' ? 'border-moderate/30 bg-moderate/10 text-moderate' : 'border-safe/30 bg-safe/10 text-safe';
  return <Card><div className="flex flex-wrap items-center gap-2"><Badge className={priorityClass}>{rec.priority} priority</Badge><RiskBadge level={rec.riskLevel} /></div><p className="mt-4 font-semibold text-white">{rec.detected}</p><div className="mt-3 grid gap-3 text-sm leading-6 text-muted md:grid-cols-3"><p><strong className="text-slate-200">Why it matters:</strong><br />{rec.whyItMatters}</p><p><strong className="text-slate-200">Suggested action:</strong><br />{rec.suggestedAction}</p><p><strong className="text-slate-200">Revert method:</strong><br />{rec.revertMethod}</p></div></Card>;
}
