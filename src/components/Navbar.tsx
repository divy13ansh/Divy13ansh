import { Command } from 'lucide-react';
import { PageRoute } from '../data/portfolioData';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onOpenCommandPalette: () => void;
}

const NAV_ITEMS: { route: PageRoute; label: string }[] = [
  { route: 'home', label: 'Home' },
  { route: 'projects', label: 'Projects' },
  { route: 'hackathons', label: 'Hackathons' },
  { route: 'repositories', label: 'Repositories' },
  { route: 'about', label: 'About' },
];

export function Navbar({ currentRoute, onNavigate, onOpenCommandPalette }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#060607]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-3.5">
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="font-display text-lg font-semibold tracking-tight text-white transition-colors hover:text-[#e8a67d] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d98a5c] rounded-sm"
        >
          divy13ansh
        </a>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-7 text-sm">
          {NAV_ITEMS.map((item) => {
            const active = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={`#/${item.route === 'home' ? '' : item.route}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.route);
                }}
                aria-current={active ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 transition-colors duration-150 underline-offset-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d98a5c] rounded-sm ${
                  active
                    ? 'text-white font-medium underline decoration-[#d98a5c]'
                    : 'text-zinc-400 hover:text-white hover:underline decoration-white/30'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open command palette"
            className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-zinc-200 transition-all duration-150 hover:border-[#d98a5c]/50 hover:bg-[#d98a5c]/10 hover:text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d98a5c]"
          >
            <Command className="h-3.5 w-3.5 text-[#d98a5c]" aria-hidden="true" />
            <span>Command</span>
            <kbd className="hidden sm:inline font-mono text-[11px] text-zinc-400 tabular-nums">⌘K</kbd>
          </button>
        </div>
      </div>

      {/* Compact Mobile Page Switcher */}
      <nav
        aria-label="Mobile navigation"
        className="flex md:hidden items-center gap-4 overflow-x-auto border-t border-white/[0.05] px-6 py-2 text-xs"
      >
        {NAV_ITEMS.map((item) => {
          const active = currentRoute === item.route;
          return (
            <a
              key={item.route}
              href={`#/${item.route === 'home' ? '' : item.route}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.route);
              }}
              aria-current={active ? 'page' : undefined}
              className={`whitespace-nowrap shrink-0 py-0.5 transition-colors ${
                active ? 'font-medium text-[#e8a67d]' : 'text-zinc-400 hover:text-white'
              }`}
            >
              {item.label}
            </a>
          );
        })}
      </nav>
    </header>
  );
}
