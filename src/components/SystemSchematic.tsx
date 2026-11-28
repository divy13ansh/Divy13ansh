import { useEffect, useId, useRef, useState } from 'react';
import mermaid from 'mermaid';

interface SystemSchematicProps {
  diagram: string;
  compact?: boolean;
  detailed?: boolean;
  label?: string;
}

let mermaidInitialized = false;
let renderQueue: Promise<void> = Promise.resolve();
const svgCache = new Map<string, string>();

function ensureMermaidInitialized() {
  if (mermaidInitialized) return;
  mermaid.initialize({
    startOnLoad: false,
    securityLevel: 'strict',
    theme: 'base',
    darkMode: true,
    fontFamily: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
    flowchart: {
      htmlLabels: false,
      curve: 'basis',
      nodeSpacing: 24,
      rankSpacing: 34,
      padding: 10,
      useMaxWidth: true,
    },
    themeVariables: {
      darkMode: true,
      background: 'transparent',
      fontFamily: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
      fontSize: '12px',
      primaryColor: '#121217',
      primaryTextColor: '#e4e4e7',
      primaryBorderColor: '#d98a5c',
      lineColor: '#d98a5c',
      secondaryColor: '#161312',
      tertiaryColor: '#0c0c10',
      edgeLabelBackground: '#08080b',
      clusterBkg: '#0a0a0d',
      clusterBorder: '#27272a',
    },
    themeCSS: `
      .node rect, .node circle, .node ellipse, .node polygon, .node path {
        fill: #121218 !important;
        stroke: rgba(217, 138, 92, 0.45) !important;
        stroke-width: 1.25px !important;
        rx: 6px;
        ry: 6px;
      }
      .node .label, .nodeLabel, .label text, .node text {
        fill: #e4e4e7 !important;
        font-family: "JetBrains Mono", ui-monospace, monospace !important;
        font-size: 12px !important;
      }
      .edgePath .path, .flowchart-link {
        stroke: rgba(217, 138, 92, 0.58) !important;
        stroke-width: 1.4px !important;
      }
      .arrowheadPath, marker path {
        fill: #d98a5c !important;
        stroke: #d98a5c !important;
      }
      .edgeLabel rect {
        fill: #08080b !important;
        stroke: rgba(255, 255, 255, 0.08) !important;
        stroke-width: 1px !important;
        rx: 4px;
        ry: 4px;
      }
      .edgeLabel text, .edgeLabel tspan {
        fill: #e8a67d !important;
        font-family: "JetBrains Mono", ui-monospace, monospace !important;
        font-size: 10.5px !important;
      }
    `,
  });
  mermaidInitialized = true;
}

export function SystemSchematic({
  diagram,
  compact = false,
  detailed = false,
  label,
}: SystemSchematicProps) {
  const reactId = useId().replace(/:/g, '');
  const containerRef = useRef<HTMLDivElement>(null);
  const [svgMarkup, setSvgMarkup] = useState<string>(() => svgCache.get(diagram) ?? '');
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const cached = svgCache.get(diagram);
    if (cached) {
      setSvgMarkup(cached);
      setFailed(false);
      return;
    }

    let cancelled = false;
    ensureMermaidInitialized();

    const uniqueRenderId = `mmd-${reactId}-${Math.random().toString(36).slice(2, 7)}`;

    renderQueue = renderQueue
      .then(async () => {
        if (cancelled) return;
        const { svg } = await mermaid.render(uniqueRenderId, diagram);
        svgCache.set(diagram, svg);
        if (!cancelled) {
          setSvgMarkup(svg);
          setFailed(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setFailed(true);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [diagram, reactId]);

  useEffect(() => {
    const host = containerRef.current;
    if (!host || !svgMarkup) return;

    host.innerHTML = svgMarkup;
    const svgEl = host.querySelector('svg');
    if (svgEl) {
      svgEl.setAttribute('width', '100%');
      svgEl.removeAttribute('height');
      svgEl.style.maxWidth = '100%';
      svgEl.style.height = 'auto';
      svgEl.style.maxHeight = detailed ? '380px' : compact ? '176px' : '228px';
      svgEl.style.display = 'block';
      svgEl.style.margin = '0 auto';
    }
  }, [svgMarkup, compact, detailed]);

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-white/[0.07] bg-[#070709] transition-colors duration-200 group-hover:border-[#d98a5c]/35 ${
        detailed ? 'p-4 sm:p-5' : compact ? 'p-3' : 'p-3.5 sm:p-4'
      }`}
    >
      {/* Subtle blueprint dot matrix */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.14) 1px, transparent 1px)',
          backgroundSize: '14px 14px',
        }}
      />

      {label && (
        <div className="relative mb-2.5 flex items-center justify-between font-mono text-[10.5px] text-zinc-500">
          <span>{label}</span>
          <span className="text-[#d98a5c]/80">mermaid · flow</span>
        </div>
      )}

      {failed ? (
        <pre className="relative overflow-x-auto font-mono text-[11px] leading-relaxed text-zinc-400">
          {diagram}
        </pre>
      ) : (
        <div
          ref={containerRef}
          aria-label="System architecture diagram"
          className={`relative flex w-full items-center justify-center ${
            detailed ? 'min-h-[220px]' : compact ? 'min-h-[140px]' : 'min-h-[168px]'
          }`}
        />
      )}
    </div>
  );
}
