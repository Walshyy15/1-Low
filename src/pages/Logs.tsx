import { PageHeader, Card, Badge } from '../components/ui';
import { useAppStore } from '../store/appStore';
import { formatDate } from '../lib/utils';
export function Logs() { const { logs } = useAppStore(); return <><PageHeader title="Logs">Local-only action, error, admin failure, revert, and preset history. No personal data collection.</PageHeader><div className="grid gap-3">{logs.map((log) => <Card key={log.id}><div className="flex flex-wrap items-center gap-3"><Badge>{log.level}</Badge><span className="text-sm text-muted">{formatDate(log.timestamp)}</span></div><p className="mt-3 text-slate-200">{log.message}</p></Card>)}{!logs.length && <Card><p className="text-muted">No logs yet.</p></Card>}</div></>; }
