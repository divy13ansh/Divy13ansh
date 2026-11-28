import { ArrowLeft, ArrowUpRight, Check, Copy, Download, FileText } from 'lucide-react';
import { CREDENTIALS, PROFILE, PageRoute, SKILL_GROUPS } from '../data/portfolioData';

interface AboutPageProps {
  copiedEmail: boolean;
  onCopyEmail: () => void;
  onNavigate: (route: PageRoute) => void;
  onOpenResume: () => void;
}

export function SkillsAndContact({ copiedEmail, onCopyEmail, onNavigate, onOpenResume }: AboutPageProps) {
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

      {/* Bio Intro */}
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="font-mono text-xs text-[#d98a5c]">About</p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl text-balance">
            Engineering systems that ship cleanly and scale under real load.
          </h1>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
            <p>
              I’m <span className="text-zinc-200">{PROFILE.name}</span>, a pre-final year B.E. CSE (AI &amp; ML) student
              at {PROFILE.university} ({PROFILE.cgpa} CGPA) in {PROFILE.location}. I focus on backend systems,
              distributed APIs, and applied AI pipelines—where data orchestration, OS-level tooling, and model
              inference meet.
            </p>
            <p>
              Alongside shipping systems like ShipYard, Akara, and sh13, I’m a Technical Team Member at Open Source
              Chandigarh (contributing backend features to OryCon and GITx), an Amazon ML Summer School 2026 alumnus,
              and a 5× national/regional hackathon podium &amp; finalist builder.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 rounded-lg bg-[#d98a5c] px-4 py-2.5 text-xs font-medium text-[#09090b] transition-colors hover:bg-[#e8a67d] cursor-pointer whitespace-nowrap shrink-0"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View Resume</span>
            </button>

            <a
              href={PROFILE.resumeUrl}
              download="Divyansh_Chawla_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-zinc-200 transition-colors hover:border-[#d98a5c]/50 hover:text-white whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5 text-[#d98a5c]" aria-hidden="true" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>

        {/* Balanced Credentials List */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-white/[0.08] bg-[#0d0d10] p-6">
            <h2 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
              Education &amp; Recognition
            </h2>
            <div className="mt-4 divide-y divide-white/[0.07]">
              {CREDENTIALS.map((cred) => (
                <div key={cred.title} className="py-4 first:pt-0 last:pb-0">
                  <div className="font-display text-base font-medium text-white">{cred.title}</div>
                  <div className="mt-0.5 font-mono text-[11px] text-[#d98a5c]">{cred.meta}</div>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{cred.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Technical Stack */}
      <div className="mt-16 border-t border-white/[0.06] pt-14">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs text-[#d98a5c]">Technical Stack</p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Languages, systems &amp; infrastructure.
            </h2>
          </div>
          <p className="text-sm text-zinc-400">Tools I use across backend services, OS tooling, and ML workflows.</p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((group) => (
            <div key={group.category} className="rounded-2xl border border-white/[0.08] bg-[#0d0d10] p-6">
              <h3 className="font-display text-base font-semibold text-white">{group.category}</h3>
              <p className="mt-1 text-xs leading-relaxed text-zinc-500">{group.focus}</p>
              <ul className="mt-5 space-y-2.5 border-t border-white/[0.07] pt-4">
                {group.items.map((item) => (
                  <li key={item} className="font-mono text-xs text-zinc-300">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Card */}
      <div className="mt-16 border-t border-white/[0.06] pt-14">
        <div className="rounded-2xl border border-white/[0.08] bg-[#0d0d10] p-8 sm:p-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
            <div className="md:col-span-7">
              <p className="font-mono text-xs text-[#d98a5c]">Get in Touch</p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl text-balance">
                Open to SDE &amp; AI/Backend internships.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400">
                Always up for conversations around backend engineering, system design, distributed pipelines in
                Go/Python, or collaborating on hackathon and open-source ideas.
              </p>
            </div>

            <div className="flex flex-col gap-4 md:col-span-5 md:items-end">
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="rounded-lg bg-[#d98a5c] px-4 py-2.5 font-mono text-xs font-medium text-[#09090b] transition-colors hover:bg-[#e8a67d] whitespace-nowrap shrink-0"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={onCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-xs font-medium text-zinc-200 transition-colors hover:border-[#d98a5c]/50 hover:text-white cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d98a5c]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#e8a67d]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-5 text-sm text-zinc-400">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-white"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.xUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-white"
                >
                  <span>X</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-white"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.leetcodeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-white"
                >
                  <span>LeetCode</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer({ onNavigate }: { onNavigate: (route: PageRoute) => void }) {
  return (
    <footer className="border-t border-white/[0.06] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-xs text-zinc-500 sm:flex-row">
        <p className="font-mono">
          {PROFILE.name} · {PROFILE.location}
        </p>

        <div className="flex items-center gap-5 font-mono">
          <button type="button" onClick={() => onNavigate('home')} className="hover:text-zinc-300 cursor-pointer">
            home
          </button>
          <button type="button" onClick={() => onNavigate('projects')} className="hover:text-zinc-300 cursor-pointer">
            projects
          </button>
          <button type="button" onClick={() => onNavigate('hackathons')} className="hover:text-zinc-300 cursor-pointer">
            hackathons
          </button>
          <button
            type="button"
            onClick={() => onNavigate('repositories')}
            className="hover:text-zinc-300 cursor-pointer"
          >
            repos
          </button>
          <button type="button" onClick={() => onNavigate('about')} className="hover:text-zinc-300 cursor-pointer">
            about
          </button>
        </div>

        <p className="font-mono tabular-nums">© 2026</p>
      </div>
    </footer>
  );
}
