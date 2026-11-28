import { useCallback, useEffect, useState } from 'react';
import { ArchitectureDrawer } from './components/ArchitectureDrawer';
import { CommandPalette } from './components/CommandPalette';
import { GitHubSection } from './components/GitHubSection';
import { HackathonsSection } from './components/HackathonsSection';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { Footer, SkillsAndContact } from './components/SkillsAndContact';
import { FlagshipProject, PROFILE, PageRoute, ProjectDiscipline } from './data/portfolioData';
import { useGitHubRepos } from './hooks/useGitHubRepos';

function parseHashRoute(): PageRoute {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (hash === 'projects') return 'projects';
  if (hash === 'hackathons') return 'hackathons';
  if (hash === 'repositories' || hash === 'repos') return 'repositories';
  if (hash === 'about' || hash === 'contact' || hash === 'stack') return 'about';
  return 'home';
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(() => parseHashRoute());
  const [activeDiscipline, setActiveDiscipline] = useState<'All' | ProjectDiscipline>('All');
  const [selectedProject, setSelectedProject] = useState<FlagshipProject | null>(null);
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const { repos, status, lastSyncedAt, refresh } = useGitHubRepos();

  const navigate = useCallback((route: PageRoute) => {
    const targetHash = route === 'home' ? '#/' : `#/${route}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Sync browser back/forward hash navigation
  useEffect(() => {
    const handleHashChange = () => {
      setCurrentRoute(parseHashRoute());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Cursor-reactive warm copper ambient glow (respects prefers-reduced-motion)
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      document.documentElement.style.setProperty('--mouse-x', `${x.toFixed(2)}%`);
      document.documentElement.style.setProperty('--mouse-y', `${y.toFixed(2)}%`);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Global Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleCopyEmail = useCallback(() => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(PROFILE.email).catch(() => {});
    }
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2200);
  }, []);

  return (
    <div className="relative flex min-h-screen flex-col bg-[#060607] text-zinc-200">
      {/* Fixed Obsidian Grid & Warm Copper Ambient Glow */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="ambient-grid absolute inset-0" />
        <div className="copper-glow absolute inset-0 transition-opacity duration-300" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar
          currentRoute={currentRoute}
          onNavigate={navigate}
          onOpenCommandPalette={() => setIsCommandOpen(true)}
        />

        <main className="flex-1">
          {currentRoute === 'home' && (
            <Hero
              onNavigate={navigate}
              onInspectProject={setSelectedProject}
              onOpenResume={() => setIsResumeOpen(true)}
            />
          )}

          {currentRoute === 'projects' && (
            <ProjectsSection
              activeDiscipline={activeDiscipline}
              onChangeDiscipline={setActiveDiscipline}
              onInspectProject={setSelectedProject}
              onNavigate={navigate}
            />
          )}

          {currentRoute === 'hackathons' && (
            <HackathonsSection onNavigate={navigate} onInspectProject={setSelectedProject} />
          )}

          {currentRoute === 'repositories' && (
            <GitHubSection
              repos={repos}
              status={status}
              lastSyncedAt={lastSyncedAt}
              onRefresh={refresh}
              onNavigate={navigate}
            />
          )}

          {currentRoute === 'about' && (
            <SkillsAndContact
              copiedEmail={copiedEmail}
              onCopyEmail={handleCopyEmail}
              onNavigate={navigate}
              onOpenResume={() => setIsResumeOpen(true)}
            />
          )}
        </main>

        <Footer onNavigate={navigate} />
      </div>

      {/* Slide-over Architecture Inspector */}
      <ArchitectureDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />

      {/* Resume PDF Viewer Modal */}
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />

      {/* Global Cmd+K Command Palette */}
      <CommandPalette
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
        onNavigate={navigate}
        onInspectProject={setSelectedProject}
        onFilterDiscipline={setActiveDiscipline}
        onCopyEmail={handleCopyEmail}
        onSyncGitHub={refresh}
        onOpenResume={() => setIsResumeOpen(true)}
      />
    </div>
  );
}
