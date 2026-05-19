import { useState } from 'react';
import { analyzeSystem } from '../lib/system';
import type { Recommendation } from '../types';
import { PageHeader, Button, Card } from '../components/ui';
import { RecommendationCard } from '../components/RecommendationCard';
import { useAppStore } from '../store/appStore';
export function Analyze() {
  const [items, setItems] = useState<Recommendation[]>([]); const [loading, setLoading] = useState(false); const { addLog } = useAppStore();
  async function run() { setLoading(true); const recs = await analyzeSystem(); setItems(recs); setLoading(false); addLog('info', `Analyze My PC completed with ${recs.length} recommendations.`); }
  return <><PageHeader title="Analyze My PC">Runs safe read-only checks and turns them into specific recommendations with risk and revert information.</PageHeader><Card className="mb-5"><Button onClick={run} disabled={loading}>{loading ? 'Analyzing…' : 'Analyze My PC'}</Button><p className="mt-3 text-sm text-muted">Checks include power plan, Game Mode, capture settings, memory pressure, pagefile, NVIDIA detection, hybrid CPU hints, timer guidance, disk free space, and battery mode where accessible.</p></Card><div className="grid gap-4">{items.map((rec) => <RecommendationCard key={rec.id} rec={rec} />)}{!items.length && <Card><p className="text-muted">No report yet. Click Analyze My PC to generate local recommendations.</p></Card>}</div></>;
}
