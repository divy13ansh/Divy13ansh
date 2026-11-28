import { ArrowRight, FileText, Layers, Mail } from 'lucide-react';
import {
  CURRENTLY_FOCUS,
  FLAGSHIP_PROJECTS,
  FlagshipProject,
  HACKATHONS,
  PROFILE,
  PageRoute,
} from '../data/portfolioData';
import { ProfileAvatar } from './ProfileAvatar';
import { SystemSchematic } from './SystemSchematic';

interface HeroProps {
  onNavigate: (route: PageRoute) => void;
  onInspectProject: (project: FlagshipProject) => void;
  onOpenResume: () => void;
}

export function Hero({ onNavigate, onInspectProject, onOpenResume }: HeroProps) {
  const featuredPreview = FLAGSHIP_PROJECTS.slice(0, 2);
  const recentHackathons = HACKATHONS.slice(0, 2);

  return (
    <div className="mx-auto max-w-6xl px-6 pt-14 pb-20 md:pt-20 md:pb-24">
      {/* Compact Editorial Hero: Portrait Left + Identity & Actions Right */}
      <div className="flex flex-col items-center gap-6 text-center md:flex-row md:items-start md:gap-9 md:text-left">
        <ProfileAvatar />

        <div className="flex max-w-2xl flex-col items-center md:items-start">
          <p className="font-mono text-xs text-zinc-400">hey, i’m</p>

          <h1 className="mt-1.5 font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1] bg-gradient-to-b from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent">
            Divyansh Chawla
          </h1>

          <p className="mt-2 font-mono text-sm text-[#e8a67d] sm:text-[15px]">
            building backend systems &amp; applied ai · {PROFILE.university} ’28
          </p>

          <p className="mt-3.5 text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
            Pre-final year CSE (AI &amp; ML) student in Chandigarh. Focused on distributed APIs, container
            orchestration, and multimodal AI pipelines.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 md:justify-start">
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center gap-2 rounded-lg bg-[#d98a5c] px-4 py-2 text-xs font-medium text-[#09090b] transition-colors duration-150 hover:bg-[#e8a67d] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8a67d] sm:text-sm"
            >
              <span>Projects</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-4 py-2 text-xs font-medium text-zinc-100 transition-colors duration-150 hover:border-[#d98a5c]/50 hover:bg-[#d98a5c]/10 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d98a5c] sm:text-sm"
            >
              <FileText className="h-3.5 w-3.5 text-[#d98a5c]" aria-hidden="true" />
              <span>Resume</span>
            </button>

            <span aria-hidden="true" className="hidden h-4 w-px bg-white/12 sm:inline-block" />

            <div className="flex items-center gap-1">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                title="GitHub"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-white/[0.05] hover:text-[#e8a67d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d98a5c]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
              </a>

              <a
                href={PROFILE.xUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="X"
                title="X (Twitter)"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-white/[0.05] hover:text-[#e8a67d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d98a5c]"
              >
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-white/[0.05] hover:text-[#e8a67d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d98a5c]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>

              <a
                href={PROFILE.leetcodeUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LeetCode"
                title="LeetCode"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-white/[0.05] hover:text-[#e8a67d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d98a5c]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                </svg>
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email"
                title={PROFILE.email}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-white/[0.05] hover:text-[#e8a67d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d98a5c]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Currently Focus Band */}
      <div className="mt-12 rounded-2xl border border-white/[0.08] bg-[#0d0d10]/90 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] pb-3.5">
          <span className="font-mono text-xs text-zinc-400">Currently</span>
          <div className="flex items-center gap-5 text-xs">
            <a
              href={`mailto:${PROFILE.email}`}
              className="hidden sm:inline font-mono text-zinc-500 transition-colors hover:text-zinc-200"
            >
              {PROFILE.email}
            </a>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="font-mono text-[#e8a67d] transition-colors hover:text-white cursor-pointer whitespace-nowrap shrink-0"
            >
              About &amp; Stack →
            </button>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CURRENTLY_FOCUS.map((item) => (
            <div key={item.label} className="space-y-1">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#d98a5c]">{item.label}</span>
              <h2 className="font-display text-base font-medium text-white">{item.title}</h2>
              <p className="text-sm leading-relaxed text-zinc-400">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Selected Previews: Recent Builds & Recent Podiums */}
      <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Recent Projects Preview */}
        <div className="lg:col-span-7">
          <div className="flex items-baseline justify-between border-b border-white/[0.07] pb-3">
            <h2 className="font-display text-lg font-semibold text-white">Recent Builds</h2>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="font-mono text-xs text-[#e8a67d] hover:text-white transition-colors cursor-pointer"
            >
              All {FLAGSHIP_PROJECTS.length} projects →
            </button>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {featuredPreview.map((project) => (
              <div
                key={project.id}
                className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0d0d10] p-5 transition-colors hover:border-[#d98a5c]/40"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      {project.logo && (
                        <img
                          src={project.logo}
                          alt={`${project.title} logo`}
                          referrerPolicy="no-referrer"
                          className="h-8 w-8 rounded-md border border-white/10 object-cover shrink-0"
                        />
                      )}
                      <h3 className="truncate font-display text-base font-semibold text-white group-hover:text-[#e8a67d] transition-colors">
                        {project.title}
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] text-zinc-500 tabular-nums shrink-0">{project.year}</span>
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">{project.tagline}</p>

                  <button
                    type="button"
                    onClick={() => onInspectProject(project)}
                    aria-label={`Inspect system pipeline for ${project.title}`}
                    className="mt-4 block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d98a5c] rounded-xl"
                  >
                    <SystemSchematic diagram={project.mermaidCard} compact />
                  </button>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3">
                  <button
                    type="button"
                    onClick={() => onInspectProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-200 hover:text-[#e8a67d] cursor-pointer"
                  >
                    <Layers className="h-3.5 w-3.5 text-[#d98a5c]" aria-hidden="true" />
                    <span>Architecture</span>
                  </button>
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-[11px] text-zinc-400 hover:text-white"
                    >
                      Source ↗
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Hackathon Wins Preview */}
        <div className="lg:col-span-5">
          <div className="flex items-baseline justify-between border-b border-white/[0.07] pb-3">
            <h2 className="font-display text-lg font-semibold text-white">Hackathon Podiums</h2>
            <button
              type="button"
              onClick={() => onNavigate('hackathons')}
              className="font-mono text-xs text-[#e8a67d] hover:text-white transition-colors cursor-pointer"
            >
              View all →
            </button>
          </div>

          <div className="mt-5 space-y-4">
            {recentHackathons.map((win) => (
              <div
                key={win.id}
                className="rounded-2xl border border-white/[0.08] bg-[#0d0d10] p-5 transition-colors hover:border-[#d98a5c]/40"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono text-xs text-[#e8a67d]">{win.placement}</span>
                  <span className="font-mono text-[11px] text-zinc-500 tabular-nums">{win.date}</span>
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-white">{win.event}</h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">{win.summary}</p>
                <div className="mt-3 flex items-center justify-between border-t border-white/[0.06] pt-3 font-mono text-[11px] text-zinc-400">
                  <span>Built {win.projectTitle}</span>
                  <span className="text-zinc-500">{win.prize}</span>
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={() => onNavigate('hackathons')}
              className="flex w-full items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 text-xs font-medium text-zinc-300 transition-colors hover:border-[#d98a5c]/45 hover:text-white cursor-pointer"
            >
              <span>Explore all {HACKATHONS.length} hackathon podiums &amp; breakdowns</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#d98a5c]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
