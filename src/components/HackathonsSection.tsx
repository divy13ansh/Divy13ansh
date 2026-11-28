import { ArrowLeft, ArrowUpRight, Layers, Trophy } from 'lucide-react';
import { FLAGSHIP_PROJECTS, FlagshipProject, HACKATHONS, PageRoute } from '../data/portfolioData';

interface HackathonsSectionProps {
  onNavigate: (route: PageRoute) => void;
  onInspectProject: (project: FlagshipProject) => void;
}

export function HackathonsSection({ onNavigate, onInspectProject }: HackathonsSectionProps) {
  const handleInspectLinkedProject = (projectId?: string) => {
    if (!projectId) return;
    const match = FLAGSHIP_PROJECTS.find((p) => p.id === projectId);
    if (match) onInspectProject(match);
  };

  return (
    <section className="mx-auto max-w-6xl px-6 pt-12 pb-20">
      <button
        type="button"
        onClick={() => onNavigate('home')}
        className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400 transition-colors hover:text-[#e8a67d] cursor-pointer"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Back to Home</span>
      </button>

      <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs text-[#d98a5c]">Competitions &amp; Podiums</p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl text-balance">
            Hackathons built under pressure.
          </h1>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-zinc-400">
          Five national and regional podiums and finalist placements across AI/ML, multimodal pipelines, and
          healthcare engineering between 2025 and 2026.
        </p>
      </div>

      {/* Summary Strip */}
      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
        <div className="rounded-xl border border-white/[0.08] bg-[#0d0d10] p-5">
          <div className="font-display text-2xl font-semibold text-white tabular-nums">{HACKATHONS.length}</div>
          <div className="mt-1 text-xs text-zinc-400">Podiums &amp; Finals</div>
        </div>
        <div className="rounded-xl border border-white/[0.08] bg-[#0d0d10] p-5">
          <div className="font-display text-2xl font-semibold text-white tabular-nums">2</div>
          <div className="mt-1 text-xs text-zinc-400">1st-Place Overall Wins</div>
        </div>
        <div className="rounded-xl border border-white/[0.08] bg-[#0d0d10] p-5">
          <div className="font-display text-2xl font-semibold text-white tabular-nums">₹30,000+</div>
          <div className="mt-1 text-xs text-zinc-400">Cash &amp; Cloud Credits</div>
        </div>
        <div className="rounded-xl border border-white/[0.08] bg-[#0d0d10] p-5">
          <div className="font-display text-2xl font-semibold text-white tabular-nums">2025 – ’26</div>
          <div className="mt-1 text-xs text-zinc-400">Active Build Season</div>
        </div>
      </div>

      {/* Hackathon Podium Cards */}
      <div className="mt-10 space-y-6">
        {HACKATHONS.map((item, idx) => (
          <article
            key={item.id}
            className="rounded-2xl border border-white/[0.08] bg-[#0d0d10] p-6 sm:p-7 transition-colors hover:border-[#d98a5c]/35"
          >
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span className="text-zinc-500 tabular-nums">{String(idx + 1).padStart(2, '0')}</span>
                  <span aria-hidden="true" className="text-zinc-700">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#e8a67d]">
                    <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                    {item.placement}
                  </span>
                  <span aria-hidden="true" className="text-zinc-700">
                    ·
                  </span>
                  <span className="text-zinc-400 tabular-nums">{item.date}</span>
                </div>

                <h2 className="mt-2 font-display text-xl font-semibold text-white sm:text-2xl">{item.event}</h2>
                <p className="mt-1 font-mono text-xs text-zinc-500">
                  {item.location} · Project: <span className="text-zinc-300">{item.projectTitle}</span>
                </p>
              </div>

              <div className="font-mono text-xs text-zinc-300 md:text-right shrink-0">{item.prize}</div>
            </div>

            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-zinc-300">{item.summary}</p>

            <ul className="mt-4 space-y-1.5 border-t border-white/[0.06] pt-4 text-sm text-zinc-400">
              {item.highlights.map((bullet) => (
                <li key={bullet} className="flex items-baseline gap-2.5">
                  <span aria-hidden="true" className="font-mono text-xs text-[#d98a5c]">
                    —
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] pt-4">
              <p className="font-mono text-xs text-zinc-500">{item.stack.join(' · ')}</p>

              <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
                {item.projectId && (
                  <button
                    type="button"
                    onClick={() => handleInspectLinkedProject(item.projectId)}
                    className="inline-flex items-center gap-1.5 text-zinc-200 transition-colors hover:text-[#e8a67d] cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Layers className="h-3.5 w-3.5 text-[#d98a5c]" aria-hidden="true" />
                    <span>Inspect {item.projectTitle} Architecture</span>
                  </button>
                )}

                {item.links.demo && (
                  <a
                    href={item.links.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[#e8a67d] hover:text-white transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}

                {item.links.github && (
                  <a
                    href={item.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-zinc-400 hover:text-white transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Source</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
