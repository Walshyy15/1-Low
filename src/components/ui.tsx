import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '../lib/utils';

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <section className={cn('rounded-2xl border border-border/80 bg-card/80 p-5 shadow-glow backdrop-blur', className)}>{children}</section>;
}
export function Button({ children, className, variant = 'primary', ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'danger' | 'ghost' }) {
  return <button className={cn('rounded-xl px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50', variant === 'primary' && 'bg-primary text-slate-950 hover:bg-cyan-200', variant === 'secondary' && 'border border-border bg-panel text-slate-100 hover:border-primary/60', variant === 'danger' && 'bg-rose-500/15 text-rose-200 ring-1 ring-rose-400/30 hover:bg-rose-500/25', variant === 'ghost' && 'text-muted hover:bg-panel', className)} {...props}>{children}</button>;
}
export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn('inline-flex items-center rounded-full border border-border bg-panel px-2.5 py-1 text-xs font-semibold text-slate-200', className)}>{children}</span>;
}
export function PageHeader({ title, eyebrow, children }: { title: string; eyebrow?: string; children?: ReactNode }) {
  return <div className="mb-6 flex flex-col gap-2"><p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary">{eyebrow ?? '1% Low'}</p><h1 className="text-3xl font-bold text-white">{title}</h1>{children && <p className="max-w-3xl text-muted">{children}</p>}</div>;
}
export function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="grid gap-2 text-sm text-muted"><span>{label}</span>{children}</label>;
}
export const inputClass = 'rounded-xl border border-border bg-background/70 px-3 py-2 text-sm text-slate-100 outline-none focus:border-primary';
