import { Skeleton } from '@/components/ui/skeleton';
import { proxiedImageUrl } from '@/lib/utils';

const demoSeries = [
  {
    title: 'Eleceed',
    mediaType: 'Manhwa',
    coverUrl: 'https://licensed.example/covers/eleceed.jpg',
    progress: 72,
    latest: 'Chapter 302',
  },
  {
    title: 'Nano Machine',
    mediaType: 'Manhwa',
    coverUrl: 'https://licensed.example/covers/nano-machine.jpg',
    progress: 41,
    latest: 'Chapter 214',
  },
  {
    title: 'Solo Leveling',
    mediaType: 'Manhwa',
    coverUrl: 'https://licensed.example/covers/solo-leveling.jpg',
    progress: 100,
    latest: 'Completed',
  },
  {
    title: 'Sakamoto Days',
    mediaType: 'Manga',
    coverUrl: 'https://licensed.example/covers/sakamoto-days.jpg',
    progress: 18,
    latest: 'Chapter 171',
  },
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-background px-4 py-6 text-foreground sm:px-6 lg:px-10">
      <section className="mx-auto flex max-w-7xl flex-col gap-8">
        <header className="flex flex-col gap-4 rounded-3xl border border-border bg-surface/80 p-6 shadow-glow sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.35em] text-mint">Atsumaru Zero</p>
            <h1 className="text-4xl font-black tracking-tight sm:text-6xl">AMOLED Reader</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted sm:text-base">
              High-performance library dashboard for licensed manga and manhwa, with Supabase metadata and a Worker-backed image cache.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-mint-muted px-4 py-3 text-sm text-mint">
            Ad-free • $0 infra • Edge cached
          </div>
        </header>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8">
          {demoSeries.map((series) => (
            <article key={series.title} className="group min-w-0">
              <a className="block" href="#" aria-label={`Open ${series.title}`}>
                <div className="relative aspect-[2/3] overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl transition duration-300 group-hover:-translate-y-1 group-hover:border-mint/60">
                  <Skeleton className="absolute inset-0 rounded-none" />
                  <img
                    className="relative h-full w-full object-cover opacity-95 transition duration-500 group-hover:scale-105"
                    src={proxiedImageUrl(series.coverUrl)}
                    alt={`${series.title} cover`}
                    loading="lazy"
                  />
                  <div className="absolute left-2 top-2 glass-tag rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-mint">
                    {series.mediaType}
                  </div>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-3">
                    <p className="line-clamp-2 text-sm font-bold leading-tight">{series.title}</p>
                    <p className="mt-1 truncate text-[11px] text-muted">{series.latest}</p>
                  </div>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-soft">
                  <div className="h-full rounded-full bg-mint" style={{ width: `${series.progress}%` }} />
                </div>
                <p className="mt-1 text-[11px] text-muted">{series.progress}% read</p>
              </a>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
