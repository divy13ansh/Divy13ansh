import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Layers, LayoutGrid, List } from 'lucide-react';
import { FLAGSHIP_PROJECTS, FlagshipProject, PageRoute, ProjectDiscipline } from '../data/portfolioData';
import { SystemSchematic } from './SystemSchematic';

type FilterTab = 'All' | ProjectDiscipline;

interface ProjectsSectionProps {
  activeDiscipline: FilterTab;
  onChangeDiscipline: (discipline: FilterTab) => void;
  onInspectProject: (project: FlagshipProject) => void;
  onNavigate: (route: PageRoute) => void;
}

export function ProjectsSection({
  activeDiscipline,
  onChangeDiscipline,
  onInspectProject,
  onNavigate,
}: ProjectsSectionProps) {
  const [viewMode, setViewMode] = useState<'cards' | 'list'>('cards');
  const tabs: FilterTab[] = ['All', 'AI & ML', 'Backend & Systems', 'Full-Stack'];

  const counts = useMemo(() => {
    return {
      All: FLAGSHIP_PROJECTS.length,
      'AI & ML': FLAGSHIP_PROJECTS.filter((p) => p.discipline === 'AI & ML').length,
      'Backend & Systems': FLAGSHIP_PROJECTS.filter((p) => p.discipline === 'Backend & Systems').length,
      'Full-Stack': FLAGSHIP_PROJECTS.filter((p) => p.discipline === 'Full-Stack').length,
    };
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeDiscipline === 'All') return FLAGSHIP_PROJECTS;
    return FLAGSHIP_PROJECTS.filter((p) => p.discipline === activeDiscipline);
  }, [activeDiscipline]);

  const visualFeatured = filteredProjects.filter((p) => p.featured);
  const compactSystems = filteredProjects.filter((p) => !p.featured);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 pt-12 pb-20">
      <button
        type="button"
        onClick={() => onNavigate('home')}
        className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400 transition-colors hover:text-[#e8a67d] cursor-pointer"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Back to Home</span>
      </button>

      <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-mono text-xs text-[#d98a5c]">Selected Work</p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl text-balance">
            Shipped architectures &amp; AI pipelines.
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Discipline Segmented Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by engineering discipline"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-[#0d0d10] p-1"
          >
            {tabs.map((tab) => {
              const active = activeDiscipline === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onChangeDiscipline(tab)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d98a5c] ${
                    active
                      ? 'bg-[#d98a5c] text-[#09090b]'
                      : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-100'
                  }`}
                >
                  <span>{tab}</span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      active ? 'text-[#09090b]/80' : 'text-zinc-500'
                    }`}
                  >
                    {counts[tab]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Cards / List Toggle */}
          <div
            role="group"
            aria-label="Project layout view"
            className="inline-flex items-center gap-1 rounded-xl border border-white/[0.08] bg-[#0d0d10] p-1"
          >
            <button
              type="button"
              onClick={() => setViewMode('cards')}
              aria-pressed={viewMode === 'cards'}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                viewMode === 'cards' ? 'bg-white/12 text-white' : 'text-zinc-400 hover:text-white'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Cards</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-pressed={viewMode === 'list'}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                viewMode === 'list' ? 'bg-white/12 text-white' : 'text-zinc-400 hover:text-white'
              }`}
            >
              <List className="h-3.5 w-3.5" aria-hidden="true" />
              <span>List</span>
            </button>
          </div>
        </div>
      </div>

      {viewMode === 'list' ? (
        <div className="mt-10 divide-y divide-white/[0.07] rounded-2xl border border-white/[0.08] bg-[#0d0d10]">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="flex flex-col gap-4 p-6 transition-colors hover:bg-white/[0.02] md:flex-row md:items-center md:justify-between"
            >
              <div className="max-w-2xl flex items-start gap-3.5">
                {project.logo && (
                  <img
                    src={project.logo}
                    alt={`${project.title} logo`}
                    referrerPolicy="no-referrer"
                    className="mt-0.5 h-9 w-9 rounded-lg border border-white/10 object-cover shrink-0"
                  />
                )}
                <div>
                  <div className="flex flex-wrap items-baseline gap-2.5">
                    <h2 className="font-display text-lg font-semibold text-white">{project.title}</h2>
                    <span className="font-mono text-xs text-[#d98a5c]">{project.discipline}</span>
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">· {project.year}</span>
                  </div>
                  <p className="mt-1 text-sm text-zinc-300">{project.tagline}</p>
                  <p className="mt-2 font-mono text-xs text-zinc-500">{project.stack.join(' · ')}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 shrink-0 text-xs font-medium">
                <button
                  type="button"
                  onClick={() => onInspectProject(project)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-3.5 py-2 text-zinc-100 transition-colors hover:border-[#d98a5c]/60 hover:bg-[#d98a5c]/15 cursor-pointer"
                >
                  <Layers className="h-3.5 w-3.5 text-[#d98a5c]" aria-hidden="true" />
                  <span>Architecture</span>
                </button>
                {(project.links.live || project.links.demo) && (
                  <a
                    href={project.links.live || project.links.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[#e8a67d] hover:text-white"
                  >
                    <span>{project.links.live ? 'Live' : 'Demo'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-zinc-400 hover:text-white"
                  >
                    <span>Source</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <>
          {/* Flagship Architectural Cards */}
          {visualFeatured.length > 0 && (
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {visualFeatured.map((project, index) => {
                const isLeadSpan = visualFeatured.length % 2 === 1 && index === 0;
                return (
                  <article
                    key={project.id}
                    className={`group rounded-2xl border border-white/[0.08] bg-[#0d0d10] p-6 transition-colors duration-200 hover:border-[#d98a5c]/40 ${
                      isLeadSpan
                        ? 'md:col-span-2 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center'
                        : 'flex flex-col justify-between'
                    }`}
                  >
                    <div className={isLeadSpan ? 'lg:col-span-6 flex flex-col justify-between h-full' : 'flex flex-col flex-1 justify-between'}>
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            {project.logo && (
                              <img
                                src={project.logo}
                                alt={`${project.title} logo`}
                                referrerPolicy="no-referrer"
                                className="h-10 w-10 rounded-lg border border-white/10 object-cover shrink-0"
                              />
                            )}
                            <div className="min-w-0">
                              <h2 className="truncate font-display text-xl font-semibold text-white group-hover:text-[#e8a67d] transition-colors">
                                {project.title}
                              </h2>
                              <p className="mt-0.5 truncate font-mono text-[11px] text-[#d98a5c]/90">
                                {project.highlightMetric}
                              </p>
                            </div>
                          </div>
                          <span className="font-mono text-xs text-zinc-500 tabular-nums shrink-0">
                            {project.discipline} · {project.year}
                          </span>
                        </div>

                        <p className="mt-3 text-sm font-medium text-zinc-200">{project.tagline}</p>

                        {!isLeadSpan && (
                          <button
                            type="button"
                            onClick={() => onInspectProject(project)}
                            aria-label={`Inspect system schematic for ${project.title}`}
                            className="mt-4 block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d98a5c] rounded-xl"
                          >
                            <SystemSchematic diagram={project.mermaidCard} />
                          </button>
                        )}

                        <p className="mt-4 text-sm leading-relaxed text-zinc-400">{project.summary}</p>
                      </div>

                      <div className="mt-6 border-t border-white/[0.07] pt-4">
                        <p className="font-mono text-xs leading-relaxed text-zinc-500">
                          {project.stack.join(' · ')}
                        </p>

                        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={() => onInspectProject(project)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-zinc-100 transition-colors hover:border-[#d98a5c]/60 hover:bg-[#d98a5c]/15 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d98a5c]"
                          >
                            <Layers className="h-3.5 w-3.5 text-[#d98a5c]" aria-hidden="true" />
                            <span>Inspect Architecture</span>
                          </button>

                          <div className="flex items-center gap-4 text-xs font-medium">
                            {(project.links.live || project.links.demo) && (
                              <a
                                href={project.links.live || project.links.demo}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 text-[#e8a67d] transition-colors hover:text-white whitespace-nowrap shrink-0"
                              >
                                <span>{project.links.live ? 'Live App' : 'Watch Demo'}</span>
                                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </a>
                            )}
                            {project.links.github && (
                              <a
                                href={project.links.github}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 text-zinc-400 transition-colors hover:text-white whitespace-nowrap shrink-0"
                              >
                                <span>Source</span>
                                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {isLeadSpan && (
                      <div className="lg:col-span-6">
                        <button
                          type="button"
                          onClick={() => onInspectProject(project)}
                          aria-label={`Inspect system pipeline for ${project.title}`}
                          className="block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d98a5c] rounded-xl"
                        >
                          <div className="rounded-xl border border-white/[0.07] bg-[#08080a] p-4 sm:p-5">
                            <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-zinc-500">
                              <span>{project.id}.mmd · System Topology</span>
                              <span className="text-[#d98a5c]">Click to inspect →</span>
                            </div>
                            <SystemSchematic diagram={project.mermaidFull} detailed />
                          </div>
                        </button>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}

          {/* Secondary Systems Architectural Grid */}
          {compactSystems.length > 0 && (
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {compactSystems.map((project) => (
                <article
                  key={project.id}
                  className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0d0d10] p-6 transition-colors duration-200 hover:border-[#d98a5c]/40"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        {project.logo && (
                          <img
                            src={project.logo}
                            alt={`${project.title} logo`}
                            referrerPolicy="no-referrer"
                            className="h-10 w-10 rounded-lg border border-white/10 object-cover shrink-0"
                          />
                        )}
                        <div className="min-w-0">
                          <h2 className="truncate font-display text-lg font-semibold text-white group-hover:text-[#e8a67d] transition-colors">
                            {project.title}
                          </h2>
                          <p className="mt-0.5 truncate text-xs font-mono text-[#d98a5c]/90">
                            {project.highlightMetric}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-xs text-zinc-500 tabular-nums shrink-0">
                        {project.year}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">{project.summary}</p>

                    <button
                      type="button"
                      onClick={() => onInspectProject(project)}
                      aria-label={`Inspect system schematic for ${project.title}`}
                      className="mt-4 block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d98a5c] rounded-xl"
                    >
                      <SystemSchematic diagram={project.mermaidCard} compact />
                    </button>
                  </div>

                  <div className="mt-5 border-t border-white/[0.07] pt-4">
                    <p className="font-mono text-[11px] leading-relaxed text-zinc-500">
                      {project.stack.join(' · ')}
                    </p>

                    <div className="mt-4 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onInspectProject(project)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-200 transition-colors hover:text-[#e8a67d] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d98a5c] rounded-sm"
                      >
                        <Layers className="h-3.5 w-3.5 text-[#d98a5c]" aria-hidden="true" />
                        <span>Architecture</span>
                      </button>

                      <div className="flex items-center gap-3 text-xs">
                        {(project.links.live || project.links.demo) && (
                          <a
                            href={project.links.live || project.links.demo}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-0.5 text-[#e8a67d] hover:text-white transition-colors whitespace-nowrap shrink-0"
                          >
                            <span>{project.links.live ? 'Live' : 'Demo'}</span>
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          </a>
                        )}
                        {project.links.github && (
                          <a
                            href={project.links.github}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-0.5 text-zinc-400 hover:text-white transition-colors whitespace-nowrap shrink-0"
                          >
                            <span>GitHub</span>
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}
