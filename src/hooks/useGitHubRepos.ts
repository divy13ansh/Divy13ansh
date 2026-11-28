import { useCallback, useEffect, useState } from 'react';
import { FALLBACK_GITHUB_REPOS, GitHubRepo } from '../data/portfolioData';

const CACHE_KEY = 'divy13ansh_github_repos_v1';
const CACHE_TTL_MS = 15 * 60 * 1000;

export type SyncStatus = 'loading' | 'live' | 'cached' | 'fallback';

interface CachedPayload {
  timestamp: number;
  repos: GitHubRepo[];
}

export function useGitHubRepos() {
  const [repos, setRepos] = useState<GitHubRepo[]>(FALLBACK_GITHUB_REPOS);
  const [status, setStatus] = useState<SyncStatus>('loading');
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);

  const fetchRepos = useCallback(async (bypassCache = false) => {
    setStatus('loading');

    if (!bypassCache) {
      try {
        const raw = sessionStorage.getItem(CACHE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as CachedPayload;
          if (Date.now() - parsed.timestamp < CACHE_TTL_MS && Array.isArray(parsed.repos) && parsed.repos.length > 0) {
            setRepos(parsed.repos);
            setStatus('cached');
            setLastSyncedAt(new Date(parsed.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
            return;
          }
        }
      } catch {
        // Ignore storage parse failures
      }
    }

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 7000);

    try {
      const response = await fetch('https://api.github.com/users/divy13ansh/repos?sort=pushed&per_page=30', {
        headers: { Accept: 'application/vnd.github+json' },
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error(`GitHub API HTTP ${response.status}`);
      }

      const data = (await response.json()) as GitHubRepo[];
      const cleaned = data
        .filter((repo) => repo.name.toLowerCase() !== 'divy13ansh' && repo.name.toLowerCase() !== 'bald')
        .sort((a, b) => new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime());

      if (cleaned.length > 0) {
        setRepos(cleaned);
        setStatus('live');
        const now = Date.now();
        setLastSyncedAt(new Date(now).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ timestamp: now, repos: cleaned }));
        } catch {
          // Ignore storage quota errors
        }
      } else {
        setRepos(FALLBACK_GITHUB_REPOS);
        setStatus('fallback');
      }
    } catch {
      setRepos(FALLBACK_GITHUB_REPOS);
      setStatus('fallback');
    } finally {
      window.clearTimeout(timeoutId);
    }
  }, []);

  useEffect(() => {
    fetchRepos(false);
  }, [fetchRepos]);

  return {
    repos,
    status,
    lastSyncedAt,
    refresh: () => fetchRepos(true),
  };
}
