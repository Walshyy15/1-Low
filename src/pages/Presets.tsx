import { useState } from 'react';
import { presets } from '../presets';
import { getTweak } from '../tweaks/registry';
import type { Preset } from '../types';
import { PageHeader } from '../components/ui';
import { PresetCard } from '../components/PresetCard';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { useAppStore } from '../store/appStore';
export function Presets() {
  const [pending, setPending] = useState<Preset | null>(null); const { recordTweak, setActivePreset, addLog } = useAppStore();
  async function apply() { if (!pending) return; for (const id of pending.tweakIds) { const tweak = getTweak(id); if (tweak && tweak.mode === 'apply') recordTweak(tweak.id, tweak.name, await tweak.apply()); else if (tweak) recordTweak(tweak.id, tweak.name, { ok: false, message: `${tweak.mode} item was not applied automatically. Review manually.` }); } setActivePreset(pending.name); addLog('info', `Preset reviewed/applied: ${pending.name}`); setPending(null); }
  return <><PageHeader title="Presets">Preset actions are composed from individual tweak modules. Nothing runs silently; moderate and advanced items stay visible.</PageHeader><div className="grid gap-4 xl:grid-cols-2">{presets.map((preset) => <PresetCard key={preset.id} preset={preset} onApply={setPending} />)}</div>{pending && <ConfirmDialog title={`Apply ${pending.name}?`} body={`This preset includes: ${pending.tweakIds.map((id) => getTweak(id)?.name).filter(Boolean).join(', ')}. 1% Low will record backups for persistent changes and will not apply locked/manual items automatically.`} confirmLabel="Apply confirmed items" onConfirm={apply} onCancel={() => setPending(null)} />}</>;
}
