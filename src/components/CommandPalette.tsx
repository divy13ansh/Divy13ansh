import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Copy, ExternalLink, FileText, Layers, RefreshCw, Search, Trophy, X } from 'lucide-react';
import {
  FLAGSHIP_PROJECTS,
  FlagshipProject,
  PROFILE,
  PageRoute,
  ProjectDiscipline,
} from '../data/portfolioData';

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint: string;
  kind: 'navigate' | 'architecture' | 'filter' | 'action' | 'external' | 'hackathon' | 'resume';
  href?: string;
  run?: () => void;
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (route: PageRoute) => void;
  onInspectProject: (project: FlagshipProject) => void;
  onFilterDiscipline: (discipline: 'All' | ProjectDiscipline) => void;
  onCopyEmail: () => void;
  onSyncGitHub: () => void;
  onOpenResume: () => void;
}

export function CommandPalette({
  isOpen,
  onClose,
  onNavigate,
  onInspectProject,
  onFilterDiscipline,
  onCopyEmail,
  onSyncGitHub,
  onOpenResume,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<CommandItem[]>(() => {
    const navItems: CommandItem[] = [
      {
        id: 'page-home',
        group: 'Pages',
        label: 'Go to Home',
        hint: '#/',
        kind: 'navigate',
        run: () => onNavigate('home'),
      },
      {
        id: 'page-projects',
        group: 'Pages',
        label: `Go to Projects (${FLAGSHIP_PROJECTS.length} Shipped Systems)`,
        hint: '#/projects',
        kind: 'navigate',
        run: () => onNavigate('projects'),
      },
      {
        id: 'page-hackathons',
        group: 'Pages',
        label: 'Go to Hackathons (Podiums & Finals)',
        hint: '#/hackathons',
        kind: 'hackathon',
        run: () => onNavigate('hackathons'),
      },
      {
        id: 'page-repos',
        group: 'Pages',
        label: 'Go to GitHub Repositories Index',
        hint: '#/repositories',
        kind: 'navigate',
        run: () => onNavigate('repositories'),
      },
      {
        id: 'page-about',
        group: 'Pages',
        label: 'Go to About, Credentials & Contact',
        hint: '#/about',
        kind: 'navigate',
        run: () => onNavigate('about'),
      },
    ];

    const archItems: CommandItem[] = FLAGSHIP_PROJECTS.map((project) => ({
      id: `arch-${project.id}`,
      group: 'Inspect System Architecture',
      label: `${project.title} — ${project.tagline}`,
      hint: project.discipline,
      kind: 'architecture',
      run: () => onInspectProject(project),
    }));

    const filterItems: CommandItem[] = (['All', 'AI & ML', 'Backend & Systems', 'Full-Stack'] as const).map(
      (discipline) => ({
        id: `filter-${discipline}`,
        group: 'Filter Projects',
        label: `Show ${discipline} projects`,
        hint: '#/projects',
        kind: 'filter',
        run: () => {
          onFilterDiscipline(discipline);
          onNavigate('projects');
        },
      }),
    );

    const actionItems: CommandItem[] = [
      {
        id: 'act-resume',
        group: 'Quick Actions',
        label: 'View / Download Resume (PDF)',
        hint: 'Resume',
        kind: 'resume',
        run: onOpenResume,
      },
      {
        id: 'act-copy-email',
        group: 'Quick Actions',
        label: `Copy email (${PROFILE.email})`,
        hint: 'Clipboard',
        kind: 'action',
        run: onCopyEmail,
      },
      {
        id: 'act-sync-gh',
        group: 'Quick Actions',
        label: 'Sync live GitHub repositories',
        hint: 'API Sync',
        kind: 'action',
        run: () => {
          onSyncGitHub();
          onNavigate('repositories');
        },
      },
      {
        id: 'ext-github',
        group: 'External Profiles',
        label: 'Open GitHub (github.com/divy13ansh)',
        hint: 'External',
        kind: 'external',
        href: PROFILE.githubUrl,
      },
      {
        id: 'ext-x',
        group: 'External Profiles',
        label: 'Open X (x.com/_divy13ansh)',
        hint: 'External',
        kind: 'external',
        href: PROFILE.xUrl,
      },
      {
        id: 'ext-linkedin',
        group: 'External Profiles',
        label: 'Open LinkedIn Profile',
        hint: 'External',
        kind: 'external',
        href: PROFILE.linkedinUrl,
      },
      {
        id: 'ext-leetcode',
        group: 'External Profiles',
        label: 'Open LeetCode Profile',
        hint: 'External',
        kind: 'external',
        href: PROFILE.leetcodeUrl,
      },
    ];

    return [...navItems, ...archItems, ...filterItems, ...actionItems];
  }, [onCopyEmail, onFilterDiscipline, onInspectProject, onNavigate, onOpenResume, onSyncGitHub]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q),
    );
  }, [items, query]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filteredItems.length > 0 ? (prev + 1) % filteredItems.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filteredItems.length > 0 ? (prev - 1 + filteredItems.length) % filteredItems.length : 0,
        );
      } else if (e.key === 'Enter' && filteredItems[activeIndex]) {
        e.preventDefault();
        const item = filteredItems[activeIndex];
        if (item.href) {
          const anchor = document.createElement('a');
          anchor.href = item.href;
          anchor.target = '_blank';
          anchor.rel = 'noopener noreferrer';
          anchor.click();
        } else if (item.run) {
          item.run();
        }
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredItems, activeIndex, onClose]);

  if (!isOpen) return null;

  const renderIcon = (kind: CommandItem['kind']) => {
    switch (kind) {
      case 'architecture':
        return <Layers className="h-4 w-4 text-[#d98a5c] shrink-0" aria-hidden="true" />;
      case 'hackathon':
        return <Trophy className="h-4 w-4 text-[#d98a5c] shrink-0" aria-hidden="true" />;
      case 'resume':
        return <FileText className="h-4 w-4 text-[#d98a5c] shrink-0" aria-hidden="true" />;
      case 'action':
        return <Copy className="h-4 w-4 text-zinc-400 shrink-0" aria-hidden="true" />;
      case 'external':
        return <ExternalLink className="h-4 w-4 text-zinc-400 shrink-0" aria-hidden="true" />;
      case 'filter':
        return <RefreshCw className="h-4 w-4 text-zinc-400 shrink-0" aria-hidden="true" />;
      default:
        return <ArrowRight className="h-4 w-4 text-zinc-400 shrink-0" aria-hidden="true" />;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-20 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/12 bg-[#0c0c0f] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
          <Search className="h-4 w-4 text-[#d98a5c] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to page, inspect architecture, or open resume..."
            className="w-full bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded-md p-1 text-zinc-500 transition-colors hover:bg-white/[0.06] hover:text-zinc-200 cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-2">
          {filteredItems.length === 0 ? (
            <div className="py-10 text-center text-sm text-zinc-500">
              No matching pages, projects, or actions found.
            </div>
          ) : (
            <ul role="listbox" className="space-y-1">
              {filteredItems.map((item, idx) => {
                const isSelected = idx === activeIndex;
                const rowClass = `flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                  isSelected ? 'bg-[#d98a5c]/15 text-white' : 'text-zinc-300 hover:bg-white/[0.04]'
                }`;
                const rowContent = (
                  <>
                    <div className="flex min-w-0 items-center gap-3">
                      {renderIcon(item.kind)}
                      <div className="min-w-0">
                        <div className="truncate font-medium">{item.label}</div>
                        <div className="font-mono text-[11px] text-zinc-500">{item.group}</div>
                      </div>
                    </div>
                    <span className="font-mono text-[11px] text-zinc-500 whitespace-nowrap shrink-0">
                      {item.hint}
                    </span>
                  </>
                );

                return (
                  <li key={item.id} role="option" aria-selected={isSelected}>
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={onClose}
                        className={rowClass}
                      >
                        {rowContent}
                      </a>
                    ) : (
                      <button
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={() => {
                          item.run?.();
                          onClose();
                        }}
                        className={rowClass}
                      >
                        {rowContent}
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-white/[0.07] bg-[#08080a] px-4 py-2.5 font-mono text-[11px] text-zinc-500">
          <span>↑↓ navigate · ↵ execute</span>
          <span>ESC close</span>
        </div>
      </div>
    </div>
  );
}
