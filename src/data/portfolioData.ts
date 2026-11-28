export type ProjectDiscipline = 'AI & ML' | 'Backend & Systems' | 'Full-Stack';

export type PageRoute = 'home' | 'projects' | 'hackathons' | 'repositories' | 'about';

export interface PipelineStep {
  stage: string;
  component: string;
  detail: string;
}

export interface EngineeringDecision {
  title: string;
  rationale: string;
}

export interface FlagshipProject {
  id: string;
  title: string;
  tagline: string;
  year: string;
  discipline: ProjectDiscipline;
  featured: boolean;
  logo?: string;
  mermaidCard: string;
  mermaidFull: string;
  stack: string[];
  summary: string;
  highlightMetric: string;
  links: {
    github?: string;
    demo?: string;
    live?: string;
  };
  architecture: {
    overview: string;
    pipeline: PipelineStep[];
    decisions: EngineeringDecision[];
  };
}

export interface HackathonWin {
  id: string;
  event: string;
  date: string;
  placement: string;
  prize: string;
  location: string;
  projectTitle: string;
  projectId?: string;
  summary: string;
  highlights: string[];
  stack: string[];
  links: {
    github?: string;
    demo?: string;
  };
}

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics: string[];
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  fork: boolean;
}

export interface SkillGroup {
  category: string;
  focus: string;
  items: string[];
}

export const PROFILE = {
  name: 'Divyansh Chawla',
  handle: 'divy13ansh',
  role: 'Backend Systems & Applied AI Engineer',
  location: 'Chandigarh, India',
  academicStatus: 'Pre-Final Year · B.E. CSE (AI & ML), Class of 2028',
  university: 'Chitkara University',
  cgpa: '9.64/10',
  email: 'chawladivyansh131106@gmail.com',
  githubUrl: 'https://github.com/divy13ansh',
  linkedinUrl: 'https://linkedin.com/in/divyansh-chawla13',
  leetcodeUrl: 'https://leetcode.com/u/divy13ansh/',
  xUrl: 'https://x.com/_divy13ansh',
  resumeUrl: '/assets/aistudio/resume_divyansh_sde_intern_7d92a9f0.pdf',
  avatarUrl: '/assets/aistudio/divyansh_pfp_b3883fcb.jpeg',
  altAvatarUrl: '/assets/aistudio/181671379_86dae1f2.jpeg',
};

export const CURRENTLY_FOCUS = [
  {
    label: 'Building',
    title: 'ShipYard & Akara',
    detail: 'Self-hosted deployment tooling and distributed multilingual voice AI pipelines.',
  },
  {
    label: 'Exploring',
    title: 'System Design & Infrastructure',
    detail: 'Distributed backend architectures, container workflows, and scalable systems.',
  },
  {
    label: 'Academic',
    title: 'Pre-Final Year · B.E. CSE (AI & ML)',
    detail: 'Chitkara University (9.64 CGPA) · Open Source Chandigarh · Amazon MLSS ’26 Alumnus.',
  },
];

export const CREDENTIALS = [
  {
    title: 'Technical Team Member — Open Source Chandigarh',
    meta: '2025 – Present · Backend & Open Source',
    detail:
      'Contributed backend features to OryCon and GITx across 3 merged pull requests, performing root cause analysis on regressions and resolving merge conflicts.',
  },
  {
    title: 'Amazon ML Summer School 2026',
    meta: 'Alumnus · July–August 2026 Cohort',
    detail:
      'Selected for Amazon’s competitive ML summer school covering applied machine learning fundamentals, large-scale systems thinking, and structured problem-solving.',
  },
  {
    title: '5× Hackathon Podiums & Finals',
    meta: '2025 – 2026 · National & Regional',
    detail:
      '1st Place at DU Hacks 5.0 and GenAI Chandigarh, Top 30 Finalist at Wadhwani AI SahAI, plus podiums at Plaksha Medithon and HackXios 2k25.',
  },
  {
    title: 'Microsoft Azure Certified & Hacktoberfest SuperContributor',
    meta: 'AI-900 · AZ-900 · DP-900 · Hacktoberfest 2025',
    detail:
      'Earned three Azure foundational certifications (AI, Cloud, Data) and achieved Hacktoberfest 2025 SuperContributor status.',
  },
  {
    title: 'Chitkara University, Punjab',
    meta: 'B.E. Computer Science & Engineering (AI & ML) · 2024 – 2028',
    detail: 'Pre-final year standing with a 9.64 / 10 CGPA.',
  },
];

export const HACKATHONS: HackathonWin[] = [
  {
    id: 'duhacks-5',
    event: 'DU Hacks 5.0',
    date: 'February 2026',
    placement: '1st Prize Winner',
    prize: '₹10,000 + Sponsor Credits',
    location: 'National Online · 4,000+ Participants',
    projectTitle: 'Dermora.ai',
    projectId: 'dermora',
    summary:
      'Won 1st prize overall among 350+ projects and 4,000+ participants by re-architecting Dermora.ai into an Android app backed by retrained vision transformers and async FastAPI endpoints.',
    highlights: [
      'Retrained DINOv2 skin condition classifier from scratch with refined preprocessing.',
      'Migrated backend services from Django to async FastAPI inference endpoints.',
      'Shipped native Android build (.apk) integrating mood tracking and voice support.',
    ],
    stack: ['FastAPI', 'PyTorch', 'DINOv2', 'Azure', 'Android'],
    links: {
      demo: 'https://www.youtube.com/watch?v=3qIusry2wh8',
      github: 'https://github.com/rachitgoyal14/dermora-DUHacks',
    },
  },
  {
    id: 'wadhwani-sahai',
    event: 'Wadhwani AI SahAI Hackathon',
    date: '2026',
    placement: 'Top 30 Finalist',
    prize: 'National Top 30',
    location: 'National AI Challenge',
    projectTitle: 'Applied AI Pipeline',
    summary:
      'Selected among the Top 30 Finalists nationally in the Wadhwani AI SahAI Hackathon for building high-impact applied AI workflows.',
    highlights: [
      'Designed scalable backend inference and evaluation pipelines for social-impact AI tasks.',
      'Built resilient prompt orchestration and structured output verification.',
    ],
    stack: ['Python', 'FastAPI', 'LLMs', 'RAG'],
    links: {},
  },
  {
    id: 'plaksha-medithon',
    event: 'Plaksha Medithon',
    date: 'February 2026',
    placement: 'Special Mention Podium',
    prize: '₹10,000',
    location: 'Plaksha University, Mohali',
    projectTitle: 'Prism Motion',
    projectId: 'prism-motion',
    summary:
      'Awarded Special Mention for tackling the regulated pharmaceutical AI video production problem statement—building an automated, compliance-first medical communication pipeline.',
    highlights: [
      'Combined Remotion UI templates with programmatic Manim scientific animations.',
      'Integrated SadTalker presenter synthesis and FFmpeg loudness-normalized mastering.',
      'Generated sample HCP drug explainers and patient awareness videos under strict citation checks.',
    ],
    stack: ['Python', 'Remotion', 'Manim', 'FFmpeg', 'SadTalker'],
    links: {
      demo: 'https://youtu.be/dv5grFenOPc',
      github: 'https://github.com/rachitgoyal14/prismMotion-EvolveAI',
    },
  },
  {
    id: 'hackxios-2k25',
    event: 'HackXios 2k25 (IIIT Bhopal × AWS)',
    date: 'January 2026',
    placement: '2nd Place Open Innovation · 1st AWS Blog',
    prize: 'Open Innovation Podium + $50 AWS Track',
    location: 'IIIT Bhopal · 36-Hour Sprint',
    projectTitle: 'BLOOP',
    projectId: 'bloop',
    summary:
      'Secured 2nd Place in the Open Innovation track alongside 1st Place in the AWS Technical Blog track during a 36-hour build sprint with an autonomous STEM video generation pipeline.',
    highlights: [
      'Built FastAPI orchestration chaining LLM scene planning, Azure TTS, and Manim rendering.',
      'Implemented isolated scene execution and post-render validation for silent failure detection.',
      'Authored the winning architectural deep-dive blog documenting the media pipeline.',
    ],
    stack: ['LangChain', 'FastAPI', 'Manim', 'FFmpeg', 'Docker'],
    links: {
      github: 'https://github.com/divy13ansh/dockerizing_bloop',
    },
  },
  {
    id: 'genai-chandigarh',
    event: 'GenAI Hackathon Chandigarh',
    date: 'December 2025',
    placement: '1st Prize Winner',
    prize: '₹10,000 Amazon Credits',
    location: 'Chandigarh, India',
    projectTitle: 'BLOOP',
    projectId: 'bloop',
    summary:
      'Took 1st Prize by building an autonomous text-to-video generation engine for STEM learning, turning conceptual prompts into narrated, mathematically accurate animations.',
    highlights: [
      'Automated prompt-to-Manim scene compilation with error-driven code regeneration.',
      'Synchronized Azure TTS audio timestamps directly with rendered visual frame durations.',
      'Validated final outputs via post-render inspection before delivery.',
    ],
    stack: ['LangChain', 'FastAPI', 'Manim', 'Azure TTS', 'FFmpeg'],
    links: {
      github: 'https://github.com/divy13ansh/BLOOP',
    },
  },
];

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: 'shipyard',
    title: 'ShipYard',
    tagline: 'Self-hosted deployment canvas & container control plane',
    year: '2026',
    discipline: 'Backend & Systems',
    featured: true,
    mermaidCard: `flowchart TD
  G[Service Graph] --> API[Express + PG API]
  API -->|AES-256-GCM| V[Vercel Frontend]
  API --> Q[(Redis CMS Queue)]
  Q --> CDS[Docker CDS Worker]`,
    mermaidFull: `flowchart TD
  Canvas[Visual Topology Canvas] --> Control[Express Control API + Zod]
  Control --> PG[(PostgreSQL State)]
  Control -->|Encrypted Secrets| Vercel[User Vercel Account]
  Control --> CMS[FastAPI CMS]
  CMS --> Redis[(Redis Job Queue)]
  Redis --> CDS[FastAPI CDS + asyncpg]
  CDS --> Docker[Host Docker Engine]`,
    stack: ['Express', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker', 'AES-256-GCM'],
    summary:
      'A self-hosted deployment platform in the spirit of Railway and Render where services deploy directly onto your own Vercel, Docker host, and Neon/Atlas accounts—keeping infrastructure and secrets entirely yours.',
    highlightMetric: 'Polyglot Control Plane · AES-256-GCM Secrets · Zero Lock-In',
    links: {
      github: 'https://github.com/divy13ansh/SHIPYARD',
    },
    architecture: {
      overview:
        'ShipYard separates graph topology editing from control-plane orchestration and worker execution across four services: a visual topology canvas, an Express + PostgreSQL Control API, a FastAPI container queue manager (CMS), and an async Docker deployment worker (CDS).',
      pipeline: [
        {
          stage: '01. Service Canvas',
          component: 'Node & Dependency Graph',
          detail:
            'Models frontends, backends, and databases as graph nodes where dependency edges automatically inject live URLs and connection strings.',
        },
        {
          stage: '02. Control API',
          component: 'Express + PostgreSQL + Zod',
          detail:
            'Validates project graphs, enforces ownership, and encrypts provider tokens and environment secrets server-side with AES-256-GCM.',
        },
        {
          stage: '03. Job Enqueue',
          component: 'FastAPI CMS + Redis',
          detail:
            'Dispatches build and container lifecycle jobs onto Redis queues while routing frontend nodes directly to the user’s Vercel account.',
        },
        {
          stage: '04. Container Worker',
          component: 'FastAPI CDS + asyncpg + Docker',
          detail:
            'Pulls source repos, builds container images, wires environment variables on the host Docker engine, and persists deployment state.',
        },
      ],
      decisions: [
        {
          title: 'Zero Infrastructure Custody',
          rationale:
            'Deploys exclusively into the user’s own Vercel, Docker host, and Neon/Atlas stores—revoking ShipYard never takes down running production services.',
        },
        {
          title: 'Split Control API & Async Worker',
          rationale:
            'Isolating long-running Docker builds inside dedicated FastAPI + Redis workers keeps the PostgreSQL-backed Express Control API fast and responsive.',
        },
      ],
    },
  },
  {
    id: 'akara',
    title: 'Akara',
    tagline: 'Distributed multilingual AI learning & voice platform',
    year: '2026',
    discipline: 'AI & ML',
    featured: true,
    logo: '/assets/logos/akara.png',
    mermaidCard: `flowchart TD
  LK[LiveKit Voice Room] --> ASR[IndicConformer + TTS]
  LK --> GW[FastAPI Gateway]
  GW --> R[(Redis Lock & Cache)]
  R --> Workers[Manim + LLM Workers]`,
    mermaidFull: `flowchart TD
  Client[Learner Voice & Web] <--> LK[LiveKit WebRTC]
  LK <--> Speech[IndicConformer ASR + Indic-TTS]
  Client --> GW[FastAPI Gateway]
  GW --> PG[(PostgreSQL State)]
  GW --> Redis[(Redis Lock & Cache)]
  Redis --> Workers[Async Manim & LLM Workers]
  Workers --> R2[(Cloudflare R2 Storage)]`,
    stack: ['FastAPI', 'PostgreSQL', 'Redis', 'Docker', 'LiveKit', 'R2', 'LLMs'],
    summary:
      'Multilingual AI learning platform with a distributed architecture comprising a FastAPI gateway, asynchronous workers, LiveKit real-time voice agents, Manim rendering, and self-hosted Indic speech services.',
    highlightMetric: 'LiveKit Voice · IndicConformer · Redis Locking',
    links: {
      github: 'https://github.com/divy13ansh/Akara',
    },
    architecture: {
      overview:
        'Akara orchestrates a FastAPI API gateway, asynchronous background workers, LiveKit real-time voice rooms, Cloudflare R2 media storage, and self-hosted speech/LLM services via Docker Compose.',
      pipeline: [
        {
          stage: '01. Real-Time Ingress',
          component: 'LiveKit + IndicConformer',
          detail: 'Streams low-latency multilingual speech through LiveKit rooms into self-hosted IndicConformer ASR.',
        },
        {
          stage: '02. Gateway & State',
          component: 'FastAPI + PostgreSQL',
          detail: 'Coordinates session mastery, RAG retrieval, and assessment generation over persistent user state.',
        },
        {
          stage: '03. Async Orchestration',
          component: 'Redis Queue & Distributed Locks',
          detail: 'Schedules Manim STEM renders and content generation jobs with Redis distributed locking and caching.',
        },
        {
          stage: '04. Speech & Media Egress',
          component: 'Indic-TTS + R2 Storage',
          detail: 'Synthesizes multilingual voice narration and serves rendered artifacts directly from Cloudflare R2.',
        },
      ],
      decisions: [
        {
          title: 'Redis Distributed Locking & Caching',
          rationale:
            'Prevents duplicate compute on concurrent heavy Manim/LLM jobs while caching generated lesson segments for instant replay.',
        },
        {
          title: 'Self-Hosted Indic Speech Stack',
          rationale:
            'Combining IndicConformer and Indic-TTS keeps voice latency low and supports regional languages without third-party API lock-in.',
        },
      ],
    },
  },
  {
    id: 'sh13',
    title: 'sh13',
    tagline: 'POSIX-compliant interactive Unix shell in Go',
    year: '2026',
    discipline: 'Backend & Systems',
    featured: true,
    mermaidCard: `flowchart TD
  TTY[Raw Terminal Mode] -->|Tab| Trie[256-ary Trie]
  TTY -->|Parse| Tok[State Tokenizer]
  Tok --> Redir[4x POSIX Redirects]
  Redir --> Exec[Linux Fork & Signals]`,
    mermaidFull: `flowchart TD
  TTY[Raw Linux TTY I/O] -->|Tab Key| Trie[256-ary Trie Completion]
  TTY -->|Command Line| Tok[State-Machine Tokenizer]
  Tok --> Builtins[Shell Built-ins & PATH]
  Tok --> Redir["FD Wiring: >, >>, <, 2>"]
  Builtins --> Exec[Process Fork / Exec + Signals]
  Redir --> Exec`,
    stack: ['Go', 'POSIX', 'Linux', 'Raw Terminal I/O'],
    summary:
      'Built a POSIX-compliant interactive shell in Go using raw terminal mode and Linux system interfaces for process creation, signal handling, PATH resolution, all four POSIX redirection operators, and 256-ary Trie tab completion.',
    highlightMetric: 'Raw Terminal I/O · 256-ary Trie · 4 POSIX Redirects',
    links: {
      github: 'https://github.com/divy13ansh/shell-go',
    },
    architecture: {
      overview:
        'sh13 implements low-level terminal control and Unix process orchestration in Go—avoiding external shell wrappers to manage raw keystrokes, signal propagation, file descriptors, and buffered I/O directly.',
      pipeline: [
        {
          stage: '01. Raw Terminal I/O',
          component: 'Linux TTY + 256-ary Trie',
          detail: 'Captures raw terminal input byte-by-byte and resolves context-aware tab completion via a 256-ary Trie.',
        },
        {
          stage: '02. Lexical Analysis',
          component: 'State-Machine Tokenizer',
          detail: 'Parses quotes, escape sequences, pipelines, and redirection operators deterministically.',
        },
        {
          stage: '03. Stream Wiring',
          component: '4 POSIX Redirections',
          detail: 'Configures file descriptors and stdout/stderr buffering across >, >>, <, and 2> operators.',
        },
        {
          stage: '04. Process Control',
          component: 'PATH & Signal Lifecycle',
          detail: 'Resolves executables via PATH, spawns child processes, and forwards OS signals cleanly.',
        },
      ],
      decisions: [
        {
          title: 'State-Machine Tokenizer + 256-ary Trie',
          rationale:
            'Supports arbitrary ASCII binary names and context-aware completions in O(L) lookup time while preserving strict POSIX quoting rules.',
        },
      ],
    },
  },
  {
    id: 'bloop',
    title: 'BLOOP',
    tagline: 'Autonomous LLM-to-Manim educational video pipeline',
    year: '2026',
    discipline: 'Backend & Systems',
    featured: true,
    logo: '/assets/logos/bloop.png',
    mermaidCard: `flowchart TD
  Prompt[STEM Prompt] --> Plan[LangChain + FastAPI]
  Plan --> Sandbox[Isolated Manim]
  Sandbox -->|Error Regen| Plan
  Sandbox --> Mux[FFmpeg + Validation]`,
    mermaidFull: `flowchart TD
  Prompt[STEM Concept Prompt] --> Plan[LangChain + FastAPI Planner]
  Plan --> Sandbox[Dockerized Manim Sandbox]
  Sandbox -->|Traceback| Regen[Error-Driven Regeneration]
  Regen --> Sandbox
  Plan --> TTS[Azure TTS Narration]
  Sandbox --> Mux[FFmpeg Frame-Audio Sync]
  TTS --> Mux
  Mux --> Check[Post-Render Video Validator]`,
    stack: ['LangChain', 'FastAPI', 'Manim', 'Azure TTS', 'FFmpeg', 'Docker'],
    summary:
      '2× Hackathon-winning autonomous pipeline converting educational prompts into narrated STEM animations using LLM scene planning, Manim, Azure TTS, and FFmpeg—with isolated scene execution and post-render validation.',
    highlightMetric: '1st GenAI Chandigarh · 2nd HackXios 2k25',
    links: {
      github: 'https://github.com/divy13ansh/BLOOP',
    },
    architecture: {
      overview:
        'BLOOP wraps fragile programmatic animation generation in a fault-tolerant execution loop that isolates Manim scene compilation, regenerates failing code from tracebacks, and verifies rendered video frames.',
      pipeline: [
        {
          stage: '01. Scene Planning',
          component: 'LangChain + FastAPI',
          detail: 'Decomposes conceptual STEM prompts into structured narration beats and Manim scene specs.',
        },
        {
          stage: '02. Isolated Execution',
          component: 'Dockerized Manim Sandbox',
          detail: 'Compiles and renders generated scenes in isolated containers with error-driven code regeneration.',
        },
        {
          stage: '03. Voice & Synthesis',
          component: 'Azure TTS + FFmpeg',
          detail: 'Generates narration audio and muxes synchronized tracks into cohesive instructional video.',
        },
        {
          stage: '04. Post-Render Check',
          component: 'Silent Failure Validator',
          detail: 'Inspects rendered stream duration, frame integrity, and audio sync to catch silent rendering failures.',
        },
      ],
      decisions: [
        {
          title: 'Error-Driven Regeneration & Post-Render Validation',
          rationale:
            'LLMs occasionally emit syntactically valid Manim code that renders blank frames; post-render checks catch silent failures automatically.',
        },
      ],
    },
  },
  {
    id: 'chessmovenet',
    title: 'ChessMoveNet',
    tagline: 'Learning-to-rank human move predictor trained on elite games',
    year: '2026',
    discipline: 'AI & ML',
    featured: false,
    mermaidCard: `flowchart TD
  PGN[Lichess Elite PGN] --> Feat[Board & Legal Moves]
  Feat --> Rank[LightGBM LambdaRank]
  Rank --> Out[Human Top-k Moves]`,
    mermaidFull: `flowchart LR
  PGN[Lichess PGN Stream] --> Filter[Rating Band Filter]
  Filter --> Feat[Board & Mobility Featurizer]
  Feat --> Rank[LightGBM LambdaRank / NN]
  Rank --> TopK[Ranked Human Moves]`,
    stack: ['Python', 'LightGBM LambdaRank', 'PyTorch', 'scikit-learn'],
    summary:
      'Learning-to-rank chess AI predicting human move choices from board positions, trained on elite Lichess games using LightGBM LambdaRank and deep learning experiments.',
    highlightMetric: 'LightGBM LambdaRank · Human Move Modeling',
    links: {
      github: 'https://github.com/divy13ansh/ChessMoveNet',
    },
    architecture: {
      overview:
        'Frames chess move prediction as a listwise ranking problem over legal candidate moves extracted from each board FEN.',
      pipeline: [
        {
          stage: '01. Game Ingestion',
          component: 'PGN Stream Parser',
          detail: 'Filters elite Lichess classical and rapid games across rating bands.',
        },
        {
          stage: '02. Candidate Encoding',
          component: 'Board & Move Featurizer',
          detail: 'Generates tactical, piece-mobility, and positional features for every legal move.',
        },
        {
          stage: '03. Listwise Ranking',
          component: 'LambdaRank / Neural Scorer',
          detail: 'Optimizes NDCG over legal candidate sets so human-played moves rank highest.',
        },
      ],
      decisions: [
        {
          title: 'Learning-to-Rank Over Classification',
          rationale:
            'Legal move spaces vary per board state; LambdaRank handles variable-length candidate lists natively.',
        },
      ],
    },
  },
  {
    id: 'clarify',
    title: 'Clarify',
    tagline: 'RAG-driven insurance policy parser & claim evaluator',
    year: '2026',
    discipline: 'Backend & Systems',
    featured: false,
    mermaidCard: `flowchart TD
  PDF[Policy PDF] --> Chunk[Hierarchy Chunker]
  Chunk --> Store[(Hybrid Index)]
  Store --> Verdict[Cited Claim Verdict]`,
    mermaidFull: `flowchart LR
  PDF[Multi-Page Policy PDF] --> Chunk[Layout-Aware Chunker]
  Chunk --> Index[(Dense + Lexical Store)]
  Index --> RAG[Claim Evaluator API]
  RAG --> Verdict[Clause-Cited Verdict]`,
    stack: ['Python', 'FastAPI', 'RAG', 'PDF Extraction', 'Vector Search'],
    summary:
      'AI-powered insurance policy intelligence platform that parses multi-page PDFs, extracts structured coverage clauses, enables policy Q&A, and evaluates claim scenarios using RAG.',
    highlightMetric: 'Clause-Grounded RAG · Claim Evaluation',
    links: {
      github: 'https://github.com/divy13ansh/clarify',
    },
    architecture: {
      overview:
        'Bridges unstructured legal PDF layouts with verifiable retrieval so coverage determinations cite exact policy sections and exclusions.',
      pipeline: [
        { stage: '01. Document Ingestion', component: 'Layout-Aware PDF Chunker', detail: 'Preserves section headers and exclusion riders.' },
        { stage: '02. Hybrid Indexing', component: 'Dense + Lexical Store', detail: 'Indexes clauses with waiting-period and deductible metadata.' },
        { stage: '03. Claim Reasoning', component: 'Citation Response API', detail: 'Returns eligibility verdicts with verbatim source snippets.' },
      ],
      decisions: [
        {
          title: 'Hierarchy-Preserving Chunking',
          rationale:
            'Attaching structural breadcrumbs prevents context-less false positives on nested policy exclusions.',
        },
      ],
    },
  },
  {
    id: 'prism-motion',
    title: 'Prism Motion',
    tagline: 'Compliant automated video pipeline for regulated pharma',
    year: '2026',
    discipline: 'Backend & Systems',
    featured: false,
    logo: '/assets/logos/prism-motion.png',
    mermaidCard: `flowchart TD
  Spec[Compliant Script] --> Rem[Remotion UI]
  Spec --> Manim[Manim Plots]
  Rem & Manim --> Master[SadTalker + FFmpeg]`,
    mermaidFull: `flowchart TD
  Spec[Medically Grounded Scene Spec] --> Rem[Remotion UI Templates]
  Spec --> Manim[Manim Scientific Plots]
  Spec --> Pres[SadTalker Presenter]
  Rem & Manim & Pres --> FFmpeg[FFmpeg Loudness Master]`,
    stack: ['Python', 'Remotion', 'Manim', 'FFmpeg', 'SadTalker'],
    summary:
      'Automated AI video production pipeline for pharmaceutical workflows (Plaksha Medithon Special Mention), combining compliant medical scripting with deterministic rendering.',
    highlightMetric: 'Plaksha Medithon Podium · Multi-Engine Render',
    links: {
      demo: 'https://youtu.be/dv5grFenOPc',
      github: 'https://github.com/rachitgoyal14/prismMotion-EvolveAI',
    },
    architecture: {
      overview:
        'Separates compliance-verified copy generation from multi-engine media synthesis across Remotion, Manim, SadTalker, and FFmpeg.',
      pipeline: [
        { stage: '01. Compliant Scripting', component: 'Structured Scene Spec', detail: 'Generates medically grounded narration blocks.' },
        { stage: '02. Dual Render Engines', component: 'Remotion + Manim', detail: 'Renders UI overlays and scientific plots deterministically.' },
        { stage: '03. Master Assembly', component: 'SadTalker + FFmpeg', detail: 'Composites presenter segments and normalizes audio.' },
      ],
      decisions: [
        {
          title: 'Template-Constrained Scene Schemas',
          rationale:
            'Strict schema validation ensures regulated medical claims never drift during automated rendering.',
        },
      ],
    },
  },
  {
    id: 'model-finder',
    title: 'Model Finder',
    tagline: 'Vision-LLM ranked 3D asset search & viewer',
    year: '2026',
    discipline: 'Backend & Systems',
    featured: false,
    mermaidCard: `flowchart TD
  Query[3D Asset Query] --> SF[Sketchfab Proxy]
  SF --> VLM[Vision Reranker]
  VLM --> View[3D Viewer Mount]`,
    mermaidFull: `flowchart LR
  Query[Search Intent] --> SF[Sketchfab Catalog Proxy]
  SF --> VLM[Azure OpenAI Vision Scorer]
  VLM --> UID[Top-Ranked Model UID]
  UID --> Viewer[Sketchfab 3D Viewer]`,
    stack: ['Python', 'FastAPI', 'Azure OpenAI', 'Sketchfab API'],
    summary:
      'FastAPI app that queries Sketchfab 3D catalogs, ranks candidate thumbnails via multimodal vision scoring, and loads the best match in the Sketchfab Viewer API.',
    highlightMetric: 'Multimodal Thumbnail Reranking',
    links: {
      github: 'https://github.com/divy13ansh/model-finder',
    },
    architecture: {
      overview:
        'Adds a lightweight vision reranking pass over 2D asset thumbnails before hydrating heavy WebGL meshes.',
      pipeline: [
        { stage: '01. Candidate Fetch', component: 'Sketchfab Search Proxy', detail: 'Retrieves top-N 3D models and preview thumbnails.' },
        { stage: '02. Visual Reranker', component: 'Azure OpenAI Vision', detail: 'Scores thumbnail fidelity against user intent.' },
        { stage: '03. 3D Hydration', component: 'Sketchfab Viewer API', detail: 'Mounts the highest-ranked model UID.' },
      ],
      decisions: [
        {
          title: 'Thumbnail Reranking Before WebGL Mount',
          rationale:
            'Scoring lightweight 2D thumbnails cuts latency dramatically compared to loading multiple 3D meshes.',
        },
      ],
    },
  },
  {
    id: 'dermora',
    title: 'Dermora.ai',
    tagline: 'ViT dermatology screening + voice mental health companion',
    year: '2026',
    discipline: 'AI & ML',
    featured: false,
    logo: '/assets/logos/dermora.png',
    mermaidCard: `flowchart TD
  APK[Android Client] --> API[FastAPI Async]
  API --> ViT[DINOv2 Classifier]
  API --> Voice[Mood + Voice Agent]`,
    mermaidFull: `flowchart TD
  APK[Android Client .apk] --> API[FastAPI Async Endpoints]
  API --> ViT[Retrained DINOv2 ViT]
  API --> Voice[Voice & Mood Tracker]
  ViT & Voice --> Care[Integrated Triage Summary]`,
    stack: ['FastAPI', 'PyTorch', 'DINOv2', 'Azure', 'Android'],
    summary:
      'DU Hacks 5.0 1st-Prize winning health system pairing fine-tuned DINOv2 vision transformers for skin condition detection with mood tracking and a voice-based mental health agent.',
    highlightMetric: '1st Prize · DU Hacks 5.0',
    links: {
      demo: 'https://www.youtube.com/watch?v=3qIusry2wh8',
      github: 'https://github.com/rachitgoyal14/dermora-DUHacks',
    },
    architecture: {
      overview:
        'Connects dermatological flare-ups with psychological stress markers via an Android client and async FastAPI inference backend.',
      pipeline: [
        { stage: '01. Image Capture', component: 'Android Client (.apk)', detail: 'Captures lesion imagery and daily stress/mood logs.' },
        { stage: '02. Vision Inference', component: 'DINOv2 Classifier', detail: 'Runs retrained PyTorch backbone on FastAPI.' },
        { stage: '03. Voice Support', component: 'Conversational Agent', detail: 'Links flare patterns to mood trends.' },
      ],
      decisions: [
        {
          title: 'DINOv2 Self-Supervised Backbone',
          rationale:
            'Fine-grained texture representations generalize better on limited clinical skin datasets.',
        },
      ],
    },
  },
  {
    id: 'mime-ai',
    title: 'Mime.ai',
    tagline: 'Real-time speech/text to 3D sign language translation',
    year: '2026',
    discipline: 'Full-Stack',
    featured: false,
    logo: '/assets/logos/mime-ai.png',
    mermaidCard: `flowchart TD
  In[Speech / Text / Video] --> MP[MediaPipe Pose]
  In --> NLP[Django Gloss NLP]
  MP & NLP --> Avatar[3D Sign Avatar]`,
    mermaidFull: `flowchart TD
  In[Audio / Video / Text Input] --> MP[MediaPipe Landmarks]
  In --> NLP[Django Gloss Translator]
  MP & NLP --> Rig[Keyframe Interpolator]
  Rig --> Avatar[3D Sign Avatar Playback]`,
    stack: ['Django', 'MediaPipe', 'TensorFlow', 'NLP'],
    summary:
      'Multimodal accessibility platform converting text, speech, audio, and video into sign language gloss sequences rendered through interactive 3D avatar animations.',
    highlightMetric: '1000+ Hours ASL Footage · 3D Avatar',
    links: {
      live: 'https://mime-ai-7vxu.vercel.app/',
      github: 'https://github.com/divy13ansh/Mime_ai',
    },
    architecture: {
      overview:
        'Bridges spoken/written language and sign grammar using a Django NLP gloss translator paired with skeletal keyframe interpolation.',
      pipeline: [
        { stage: '01. Multimodal Input', component: 'Audio / Video / Text', detail: 'Extracts transcripts and MediaPipe landmarks.' },
        { stage: '02. Gloss Translation', component: 'Django NLP Service', detail: 'Maps English syntax into sign-language gloss.' },
        { stage: '03. 3D Playback', component: 'Rigged Avatar', detail: 'Interpolates bone rotations for sign playback.' },
      ],
      decisions: [
        {
          title: 'Gloss Intermediate Representation',
          rationale:
            'Translating to sign gloss preserves sign language grammar and spatial ordering.',
        },
      ],
    },
  },
  {
    id: 'oaktrek',
    title: 'Oaktrek',
    tagline: 'Real-time sneaker auction & e-commerce platform',
    year: '2025',
    discipline: 'Full-Stack',
    featured: false,
    logo: '/assets/logos/oaktrek.png',
    mermaidCard: `flowchart TD
  Drop[Auction Drop] --> ORM[Django Views & ORM]
  ORM --> Lock[Atomic Bid Lock]
  Lock --> Pay[Razorpay HMAC]`,
    mermaidFull: `flowchart LR
  Drop[Live Auction Room] --> ORM[Django Views & ORM]
  ORM --> Lock[Atomic Bid Engine]
  Lock --> Webhook[Razorpay HMAC Verifier]
  Webhook --> Order[Order Settlement]`,
    stack: ['Django', 'Razorpay', 'SQLite', 'Server Templates'],
    summary:
      'Full-stack sneaker commerce platform featuring live auction bidding rooms, inventory state locking, and Razorpay payment verification.',
    highlightMetric: 'Live Bidding · Razorpay Checkout',
    links: {
      live: 'https://divy13ansh.pythonanywhere.com/',
      github: 'https://github.com/rachitgoyal14/oaktrek_v3',
    },
    architecture: {
      overview:
        'Manages concurrent bid increments, auction expiry windows, and transactional order fulfillment inside Django.',
      pipeline: [
        { stage: '01. Catalog & Rooms', component: 'Django Views & ORM', detail: 'Serves drop listings and auction state.' },
        { stage: '02. Bid Validation', component: 'Atomic Bid Engine', detail: 'Enforces minimum bid deltas and safe updates.' },
        { stage: '03. Settlement', component: 'Razorpay Webhook', detail: 'Verifies HMAC payment signatures server-side.' },
      ],
      decisions: [
        {
          title: 'Server-Verified Payment Signatures',
          rationale:
            'Validates HMAC signatures server-side via webhooks so client tampering cannot bypass settlement.',
        },
      ],
    },
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages',
    focus: 'Systems, backend & competitive problem solving',
    items: ['Java', 'C / C++', 'Python', 'Go', 'SQL'],
  },
  {
    category: 'Systems & OS',
    focus: 'Low-level Unix, processes & concurrency',
    items: ['Linux / Unix', 'POSIX APIs', 'Concurrency', 'Operating Systems', 'Computer Networks'],
  },
  {
    category: 'Distributed & Backend',
    focus: 'APIs, async workers, queues & databases',
    items: ['FastAPI', 'Django', 'Flask', 'PostgreSQL', 'Redis', 'Docker', 'REST APIs'],
  },
  {
    category: 'AI / ML & Core CS',
    focus: 'Applied ML, retrieval & CS fundamentals',
    items: ['PyTorch', 'scikit-learn', 'LangChain', 'LLMs & RAG', 'DSA & OOP', 'DBMS'],
  },
];

export const FALLBACK_GITHUB_REPOS: GitHubRepo[] = [
  {
    id: 0,
    name: 'SHIPYARD',
    description:
      'A self-hosted deployment platform where services are nodes on an infinite canvas and deploy directly to your own Vercel, Docker host, and database accounts.',
    html_url: 'https://github.com/divy13ansh/SHIPYARD',
    homepage: null,
    language: 'TypeScript',
    topics: ['docker', 'fastapi', 'express', 'postgresql', 'redis', 'devops'],
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2026-10-27T12:49:22Z',
    fork: true,
  },
  {
    id: 1,
    name: 'Akara',
    description:
      'A sovereign, multilingual AI learning platform built around Socratic tutoring, generative STEM visualizations, and voice-first interaction.',
    html_url: 'https://github.com/divy13ansh/Akara',
    homepage: null,
    language: 'Python',
    topics: ['agentic-ai', 'asr', 'edtech', 'manim', 'multilingual-ai', 'tts'],
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2026-10-26T16:59:37Z',
    fork: false,
  },
  {
    id: 2,
    name: 'homelab_jarvis',
    description: 'Personal homelab automation and AI assistant tooling in Python.',
    html_url: 'https://github.com/divy13ansh/homelab_jarvis',
    homepage: null,
    language: 'Python',
    topics: ['homelab', 'automation'],
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2026-09-19T00:00:00Z',
    fork: false,
  },
  {
    id: 3,
    name: 'ChessMoveNet-DL',
    description: 'Deep learning architectures experimenting with human-like chess move modeling.',
    html_url: 'https://github.com/divy13ansh/ChessMoveNet-DL',
    homepage: null,
    language: 'Jupyter Notebook',
    topics: ['deep-learning', 'chess-ai'],
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2026-08-19T00:00:00Z',
    fork: false,
  },
  {
    id: 4,
    name: 'shell-go',
    description: 'sh13 — POSIX-compliant interactive Unix shell built from scratch in Go with raw TTY mode and 256-ary Trie completion.',
    html_url: 'https://github.com/divy13ansh/shell-go',
    homepage: null,
    language: 'Go',
    topics: ['systems', 'shell', 'golang', 'posix'],
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2026-08-02T00:00:00Z',
    fork: false,
  },
  {
    id: 5,
    name: 'model-finder',
    description:
      'FastAPI app that searches Sketchfab models, ranks thumbnails with Azure OpenAI vision, and loads the best match in the Sketchfab Viewer API.',
    html_url: 'https://github.com/divy13ansh/model-finder',
    homepage: null,
    language: 'Python',
    topics: ['fastapi', 'azure-openai', 'sketchfab'],
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2026-06-12T00:00:00Z',
    fork: false,
  },
  {
    id: 6,
    name: 'dockerizing_bloop',
    description:
      'Containerized AI learning platform using FastAPI, Manim, TTS, FFmpeg, and SadTalker for automated educational video pipelines.',
    html_url: 'https://github.com/divy13ansh/dockerizing_bloop',
    homepage: null,
    language: 'Python',
    topics: ['docker', 'fastapi', 'manim', 'ffmpeg'],
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2026-05-06T00:00:00Z',
    fork: false,
  },
  {
    id: 7,
    name: 'ChessMoveNet',
    description:
      'Learning-to-rank chess AI predicting human move choices from board positions, trained on elite Lichess games using LightGBM LambdaRank.',
    html_url: 'https://github.com/divy13ansh/ChessMoveNet',
    homepage: null,
    language: 'Jupyter Notebook',
    topics: ['lightgbm', 'learning-to-rank', 'classical-ml'],
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2026-04-29T00:00:00Z',
    fork: false,
  },
  {
    id: 8,
    name: 'clarify',
    description:
      'AI-powered insurance policy intelligence platform parsing PDFs, extracting coverage insights, and evaluating claim scenarios with RAG.',
    html_url: 'https://github.com/divy13ansh/clarify',
    homepage: null,
    language: 'Python',
    topics: ['rag', 'pdf-parsing', 'insurance-tech'],
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2026-04-21T00:00:00Z',
    fork: false,
  },
  {
    id: 9,
    name: 'Mime_ai',
    description:
      'Multimodal accessibility platform converting text, speech, audio, and video into sign language gloss notation and 3D avatar animations.',
    html_url: 'https://github.com/divy13ansh/Mime_ai',
    homepage: null,
    language: 'Python',
    topics: ['accessibility', 'mediapipe', 'computer-vision'],
    stargazers_count: 1,
    forks_count: 0,
    pushed_at: '2026-03-14T00:00:00Z',
    fork: false,
  },
  {
    id: 10,
    name: 'discord-bot-for-github',
    description:
      'Discord bot inspecting GitHub repositories with repo structure, commit history, and LLM-powered code analysis.',
    html_url: 'https://github.com/divy13ansh/discord-bot-for-github',
    homepage: null,
    language: 'Python',
    topics: ['discord-py', 'github-api'],
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2025-11-16T00:00:00Z',
    fork: false,
  },
];
