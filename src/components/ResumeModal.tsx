import { useEffect } from 'react';
import { Download, FileText, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#09090b] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <FileText className="h-4 w-4 text-[#d98a5c] shrink-0" aria-hidden="true" />
            <div>
              <h2 id="resume-modal-title" className="font-display text-base font-semibold text-white">
                {PROFILE.name} — Resume
              </h2>
              <p className="font-mono text-[11px] text-zinc-400">
                B.E. CSE (AI &amp; ML) · CGPA {PROFILE.cgpa}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={PROFILE.resumeUrl}
              download="Divyansh_Chawla_Resume.pdf"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#d98a5c] px-3.5 py-2 text-xs font-medium text-[#09090b] transition-colors hover:bg-[#e8a67d] whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume viewer"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-white/[0.03] text-zinc-400 transition-colors hover:border-white/25 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Embedded PDF Viewer */}
        <div className="flex-1 bg-[#111115]">
          <iframe
            src={PROFILE.resumeUrl}
            title="Divyansh Chawla Resume PDF"
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
