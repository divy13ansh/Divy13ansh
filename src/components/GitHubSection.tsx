import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight, RefreshCw, Search, Star } from 'lucide-react';
import { GitHubRepo, PROFILE, PageRoute } from '../data/portfolioData';
import { SyncStatus } from '../hooks/useGitHubRepos';

interface GitHubSectionProps {
  repos: GitHubRepo[];
  status: SyncStatus;
  lastSyncedAt: string | null;
  onRefresh: () => void;
  onNavigate: (route: PageRoute) => void;
}

export function GitHubSection({ repos, status, lastSyncedAt, onRefresh, onNavigate }: GitHubSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLang, setSelectedLang] = useState<string>('All');
  const [includeForks, setIncludeForks] = useState(false);

  const languages = useMemo(() => {
    const counts = new Map<string, number>();
    repos.forEach((r) => {
      if (!includeForks && r.fork) return;
      if (r.language) {
        counts.set(r.language, (counts.get(r.language) || 0) + 1);
      }
    });
    return ['All', ...Array.from(counts.entries()).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([l]) => l)];
  }, [repos, includeForks]);

  const visibleRepos = useMemo(() => {
    return repos.filter((repo) => {
      if (!includeForks && repo.fork) return false;
      if (selectedLang !== 'All' && repo.language !== selectedLang) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const haystack = `${repo.name} ${repo.description || ''} ${repo.topics.join(' ')} ${repo.language || ''}`.toLowerCase();
        return haystack.includes(q);
      }
      return true;
    });
  }, [repos, includeForks, selectedLang, searchQuery]);

  const statusLabel =
    status === 'loading'
      ? 'Syncing with GitHub'
      : status === 'live'
        ? `Live · synced ${lastSyncedAt || 'just now'}`
        : status === 'cached'
          ? `Synced ${lastSyncedAt || 'recently'}`
          : 'Curated snapshot';

  return (
    <section id="repositories" className="mx-auto max-w-6xl px-6 pt-12 pb-20">
      <button
        type="button"
        onClick={() => onNavigate('home')}
        className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400 transition-colors hover:text-[#e8a67d] cursor-pointer"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Back to Home</span>
      </button>

      <div className="mt-6 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs text-[#d98a5c]">Open Source Index</p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl text-balance">
            Public repositories on GitHub.
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            Synchronized directly from{' '}
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="text-zinc-200 underline decoration-white/20 underline-offset-4 hover:text-[#e8a67d] hover:decoration-[#e8a67d]"
            >
              github.com/{PROFILE.handle}
            </a>
            <span aria-hidden="true" className="mx-2 text-zinc-600">
              ·
            </span>
            <span className="font-mono text-xs text-zinc-500 tabular-nums">{statusLabel}</span>
          </p>
        </div>

        <button
          type="button"
          onClick={onRefresh}
          disabled={status === 'loading'}
          className="inline-flex items-center gap-2 self-start rounded-lg border border-white/12 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-[#d98a5c]/50 hover:text-white disabled:opacity-50 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d98a5c]"
        >
          <RefreshCw
            className={`h-3.5 w-3.5 text-[#d98a5c] ${status === 'loading' ? 'animate-spin' : ''}`}
            aria-hidden="true"
          />
          <span>Sync GitHub</span>
        </button>
      </div>

      {/* Search & Language Filter Toolbar */}
      <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-white/[0.08] bg-[#0d0d10] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter repositories by name or topic..."
            aria-label="Filter GitHub repositories"
            className="w-full rounded-lg border border-white/[0.08] bg-[#060607] py-2 pl-9 pr-3 text-sm text-zinc-200 placeholder:text-zinc-500 focus:border-[#d98a5c]/60 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex flex-wrap items-center gap-1" role="tablist" aria-label="Filter by language">
            {languages.map((lang) => {
              const active = selectedLang === lang;
              return (
                <button
                  key={lang}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedLang(lang)}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active ? 'bg-white/12 text-white' : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200'
                  }`}
                >
                  {lang}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setIncludeForks((prev) => !prev)}
            aria-pressed={includeForks}
            className={`rounded-md border px-2.5 py-1.5 text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              includeForks
                ? 'border-[#d98a5c]/50 bg-[#d98a5c]/10 text-[#e8a67d]'
                : 'border-white/10 text-zinc-400 hover:text-zinc-200'
            }`}
          >
            {includeForks ? 'Showing Forks' : 'Sources Only'}
          </button>
        </div>
      </div>

      {/* Repository Rows */}
      {status === 'loading' && repos.length === 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {[1, 2, 3, 4].map((skeleton) => (
            <div key={skeleton} className="h-32 rounded-xl border border-white/[0.06] bg-[#0d0d10]/60 p-5" />
          ))}
        </div>
      ) : visibleRepos.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-white/[0.07] bg-[#0d0d10] p-10 text-center">
          <p className="text-sm text-zinc-400">No repositories match the current filter.</p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedLang('All');
            }}
            className="mt-3 text-xs font-medium text-[#e8a67d] hover:underline cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {visibleRepos.map((repo) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col justify-between rounded-xl border border-white/[0.07] bg-[#0d0d10]/80 p-5 transition-colors duration-150 hover:border-[#d98a5c]/40 hover:bg-[#111115]"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="truncate font-display text-base font-medium text-zinc-100 group-hover:text-[#e8a67d] transition-colors">
                      {repo.name}
                    </h2>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 text-zinc-600 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#e8a67d] shrink-0"
                    aria-hidden="true"
                  />
                </div>

                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-400">
                  {repo.description || 'Repository exploring systems architecture, tooling, or applied ML workflows.'}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.05] pt-3 font-mono text-xs text-zinc-500">
                <div className="flex items-center gap-2 truncate">
                  <span>{repo.language || 'Multi-language'}</span>
                  {repo.fork && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>Fork</span>
                    </>
                  )}
                  {repo.topics.length > 0 && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="truncate text-zinc-500">{repo.topics.slice(0, 2).join(' / ')}</span>
                    </>
                  )}
                </div>

                <div className="flex items-center gap-3 shrink-0 tabular-nums">
                  {repo.stargazers_count > 0 && (
                    <span className="inline-flex items-center gap-1 text-zinc-400">
                      <Star className="h-3 w-3 text-[#d98a5c]" aria-hidden="true" />
                      {repo.stargazers_count}
                    </span>
                  )}
                  <span>{repo.pushed_at?.slice(0, 10)}</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
