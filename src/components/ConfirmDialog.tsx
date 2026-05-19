import { Button, Card } from './ui';
export function ConfirmDialog({ title, body, confirmLabel = 'Confirm', onConfirm, onCancel }: { title: string; body: string; confirmLabel?: string; onConfirm: () => void; onCancel: () => void }) {
  return <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4"><Card className="max-w-lg"><h2 className="text-xl font-bold text-white">{title}</h2><p className="mt-3 text-sm leading-6 text-muted">{body}</p><div className="mt-5 flex justify-end gap-3"><Button variant="secondary" onClick={onCancel}>Cancel</Button><Button onClick={onConfirm}>{confirmLabel}</Button></div></Card></div>;
}
