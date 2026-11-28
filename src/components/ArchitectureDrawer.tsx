import { useEffect, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Code2, X } from 'lucide-react';
import { FLAGSHIP_PROJECTS, FlagshipProject } from '../data/portfolioData';
import { SystemSchematic } from './SystemSchematic';

interface ArchitectureDrawerProps {
  project: FlagshipProject | null;
  onClose: () => void;
  onSelectProject: (project: FlagshipProject) => void;
}

export function ArchitectureDrawer({ project, onClose, onSelectProject }: ArchitectureDrawerProps) {
  const [showMermaidSource, setShowMermaidSource] = useState(false);

  useEffect(() => {
    setShowMermaidSource(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const currentIndex = FLAGSHIP_PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject =
    FLAGSHIP_PROJECTS[(currentIndex - 1 + FLAGSHIP_PROJECTS.length) % FLAGSHIP_PROJECTS.length];
  const nextProject = FLAGSHIP_PROJECTS[(currentIndex + 1) % FLAGSHIP_PROJECTS.length];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm transition-opacity duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="arch-drawer-title"
      onClick={onClose}
    >
      <div
        className="relative flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-white/10 bg-[#09090b] p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
          <div className="flex items-start gap-3.5 min-w-0">
            {project.logo && (
              <img
                src={project.logo}
                alt={`${project.title} logo`}
                referrerPolicy="no-referrer"
                className="mt-0.5 h-11 w-11 rounded-xl border border-white/10 object-cover shrink-0"
              />
            )}
            <div className="min-w-0">
              <p className="font-mono text-xs text-[#d98a5c]">
                System Architecture · {project.discipline} · {project.year}
              </p>
              <h2 id="arch-drawer-title" className="mt-1.5 font-display text-2xl font-semibold text-white sm:text-3xl">
                {project.title}
              </h2>
              <p className="mt-1 text-sm text-zinc-400">{project.tagline}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close architecture inspector"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/12 bg-white/[0.03] text-zinc-400 transition-colors hover:border-white/25 hover:text-white cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d98a5c]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Overview & Stack */}
        <div className="mt-6 space-y-6">
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-500">Architectural Overview</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300 sm:text-[15px]">
              {project.architecture.overview}
            </p>
            <p className="mt-3 font-mono text-xs text-zinc-400">{project.stack.join(' · ')}</p>
          </div>

          {/* Mermaid System Topology */}
          <div>
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-500">System Topology</h3>
              <button
                type="button"
                onClick={() => setShowMermaidSource((prev) => !prev)}
                className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-400 transition-colors hover:text-[#e8a67d] cursor-pointer"
              >
                <Code2 className="h-3.5 w-3.5 text-[#d98a5c]" aria-hidden="true" />
                <span>{showMermaidSource ? 'View Diagram' : 'View Mermaid DSL'}</span>
              </button>
            </div>

            <div className="mt-3">
              {showMermaidSource ? (
                <pre className="overflow-x-auto rounded-xl border border-white/[0.08] bg-[#070709] p-4 font-mono text-xs leading-relaxed text-zinc-300">
                  {project.mermaidFull}
                </pre>
              ) : (
                <SystemSchematic diagram={project.mermaidFull} detailed label={`${project.id}.mmd`} />
              )}
            </div>
          </div>

          {/* Pipeline Breakdown */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-500">Execution &amp; Data Pipeline</h3>
            <div className="mt-3 space-y-2">
              {project.architecture.pipeline.map((step, index) => (
                <div key={step.stage}>
                  <div className="rounded-xl border border-white/[0.08] bg-[#111115] p-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-mono text-xs text-[#e8a67d] tabular-nums">{step.stage}</span>
                      <span className="font-display text-sm font-medium text-white">{step.component}</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-400 sm:text-sm">{step.detail}</p>
                  </div>

                  {index < project.architecture.pipeline.length - 1 && (
                    <div className="flex justify-center py-1" aria-hidden="true">
                      <ArrowDown className="h-3.5 w-3.5 text-zinc-600" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Engineering Decisions */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-500">Key Engineering Decisions</h3>
            <div className="mt-3 space-y-3">
              {project.architecture.decisions.map((decision) => (
                <div
                  key={decision.title}
                  className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4"
                >
                  <h4 className="font-display text-sm font-medium text-zinc-100">{decision.title}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400 sm:text-sm">{decision.rationale}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Action Bar */}
        <div className="mt-auto pt-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
            <div className="flex items-center gap-3">
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#d98a5c] px-4 py-2 text-xs font-medium text-[#09090b] transition-colors hover:bg-[#e8a67d] whitespace-nowrap shrink-0"
                >
                  <span>View Repository</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              {(project.links.live || project.links.demo) && (
                <a
                  href={project.links.live || project.links.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-white/30 hover:text-white whitespace-nowrap shrink-0"
                >
                  <span>{project.links.live ? 'Open Live Deployment' : 'Watch Video Demo'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onSelectProject(prevProject)}
                aria-label={`Previous project: ${prevProject.title}`}
                className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-3 py-2 text-xs text-zinc-400 transition-colors hover:border-white/25 hover:text-white cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                onClick={() => onSelectProject(nextProject)}
                aria-label={`Next project: ${nextProject.title}`}
                className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-3 py-2 text-xs text-zinc-400 transition-colors hover:border-white/25 hover:text-white cursor-pointer"
              >
                <span>Next</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
