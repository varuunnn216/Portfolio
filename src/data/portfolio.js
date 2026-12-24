import { EXPERIENCE_METRICS } from "./experienceMetrics";

export const SITE_URL =
  typeof __SITE_URL__ !== "undefined" ? __SITE_URL__ : "https://varun-singh-portfolio.vercel.app";

export const PROFILE = {
  name: "Varun Singh",
  headline: "AI engineer and full-stack developer building agents that ship production code",
  subline:
    "Agents, MCP and RAG, measured with evals. React, Angular, TypeScript and Python (FastAPI). Based in Hyderabad.",
  availability:
    "Open to Forward Deployed Engineer and AI Engineer roles (remote, Hyderabad, Bengaluru, Chennai).",
  about:
    "Software developer at Accenture since February 2024. On the AI in SDLC team I built the agentic orchestrator that takes an Azure DevOps story or bug to a pull request ready for review, now used daily by 60 to 70 developers. I work full stack in React, Angular, TypeScript and Python (FastAPI), and I measure the AI systems I build with evals.",
  email: "the.varun216@gmail.com",
  github: "https://github.com/varuunnn216",
  linkedin: "https://www.linkedin.com/in/varunn216",
};

export const FEATURED_PROJECTS = [
  {
    id: "data-chaos-lab",
    title: "Data Chaos Lab",
    status: "Live",
    domain: "data-chaos-lab.vercel.app",
    liveUrl: "https://data-chaos-lab.vercel.app/",
    repoUrl: "https://github.com/varuunnn216/data-chaos-lab",
    image: "/projects/data-chaos-lab.png",
    imageAlt:
      "Data Chaos Lab in-browser benchmark interface showing Cell Repair F1 scores, cell-level diff viewer, and held-out leaderboard",
    summary:
      "In-browser data-cleaning benchmark powered by Pyodide (WebAssembly): generates synthetic tables, injects deterministic ledger-tracked corruptions, runs cleaners in an isolated Web Worker, and scores every cell on Cell Repair F1, collateral damage, and idempotency.",
    tech: ["Pyodide (WASM)", "Python", "pandas", "React", "TypeScript", "Vite", "Playwright"],
    evalLabel:
      "Frozen held-out seeds 2001–2020 (180 unique cases, 1,140 Pyodide sandbox trials; LLM coverage partial)",
    metrics: [
      { label: "Author baseline F1", end: 34.6, suffix: "%", decimals: 1, note: "not like-for-like" },
      { label: "Generic baseline F1", end: 25.0, suffix: "%", decimals: 1, note: "schema-only, 30/180 idempotent" },
      { label: "Baseline damage", end: 0.0, suffix: "%", decimals: 1, note: "180/180 cases" },
      { label: "Sandbox trials", end: 1140, suffix: "", decimals: 0, note: "180 unique cases" },
      { label: "WASM transfer", end: 13.0, suffix: " MiB", decimals: 1, note: "on-demand, SW cached" },
      { label: "Scoring (2k rows)", end: 310, suffix: " ms", decimals: 0, note: "mean in Pyodide" },
    ],
    improvements: [
      "Fix generic_baseline idempotency (currently 30/180) and re-evaluate on new frozen seeds 3001–3020 for v1.1.",
      "Author Prompt v3 with explicit guidance for invalid dates (e.g. 2024-02-31) without try/except exceptions.",
      "Investigate gemini-3.6-flash transport timeouts under longer request timeouts for thinking models.",
    ],
  },
  {
    id: "rag-workbench",
    title: "RAG Workbench",
    status: "Live",
    domain: "rag-eval-service.vercel.app",
    liveUrl: "https://rag-eval-service.vercel.app/",
    repoUrl: "https://github.com/varuunnn216/rag-eval-service",
    image: "/projects/rag-workbench.webp",
    imageAlt:
      "RAG Workbench web interface showing grounded Q&A, hybrid retrieval pipeline, and evaluation workflow",
    summary:
      "FastAPI + pgvector RAG service with hybrid retrieval (dense + full-text, merged with Reciprocal Rank Fusion), cross-encoder reranking, inline citations and abstention when evidence is weak.",
    tech: ["FastAPI", "PostgreSQL", "pgvector", "Cross-Encoder", "Python", "React"],
    evalLabel: "Own golden set (72 questions: 59 answerable, 13 unanswerable)",
    metrics: [
      { label: "Recall@5", end: 100, suffix: "%", decimals: 0 },
      { label: "MRR@5", end: 0.966, suffix: "", decimals: 3 },
      { label: "Answer accuracy", end: 73.7, suffix: "%", decimals: 1, note: "dense-only 66.2%" },
      { label: "Faithfulness", end: 100, suffix: "%", decimals: 0 },
      {
        label: "Abstention accuracy",
        end: 92.3,
        suffix: "%",
        decimals: 1,
        note: "without rerank 61.5%",
      },
      { label: "Avg retrieval latency", end: 747, suffix: " ms", decimals: 0 },
    ],
    improvements: [
      "Expand the 72-question golden set with harder multi-hop synthesis queries (multi-hop accuracy is currently 37.4%).",
      "Batch or ONNX-quantize the MiniLM cross-encoder to bring down the 747 ms CPU reranking latency.",
      "Add automated CI regression checks on every pull request.",
    ],
  },
  {
    id: "sdlc-orchestrator",
    title: "SDLC Agent Orchestrator",
    status: "Live",
    domain: "sdlc-ai-flow.vercel.app",
    liveUrl: "https://sdlc-ai-flow.vercel.app/",
    repoUrl: "https://github.com/varuunnn216/sdlc-agent-orchestrator",
    image: "/projects/sdlc-orchestrator.webp",
    imageAlt:
      "SDLC Agent Orchestrator: the MCP server's nine tools with their rules, and the recorded diff from a BUG-1 run",
    summary:
      "Four agents (planner, coder, tester, reviewer) in a LangGraph workflow take a ticket from a sample shop's backlog, change the code only through an MCP server I wrote, run Vitest, and wait for my approval before any commit or PR.",
    tech: ["Python", "LangGraph", "MCP", "FastAPI", "React", "Astryx", "Vitest"],
    evalLabel: null,
    metrics: [],
    improvements: [
      "Finish the 15-case eval on the multi-agent workflow and publish pass rate, tool calls and tokens per case (2 of 15 run so far).",
      "Make the coder's handoff to the tester count only re-reads of files it edited, so multi-file changes are not cut short.",
    ],
  },
];

export const SCIENTIFIC_PROJECT = {
  title: "Scientific Compound Data Explorer",
  domain: "scientific-dashboard-ui.vercel.app",
  description:
    "Interactive chemical compound explorer with D3 visualizations and a FastAPI + PostgreSQL backend.",
  liveUrl: "https://scientific-dashboard-ui.vercel.app/",
  repoUrl: "https://github.com/varuunnn216/Scientific-Dashboard",
  image: "/projects/scientific-explorer-dark.webp",
  imageAlt:
    "Dark Scientific Compound Data Explorer dashboard showing compound metrics, molecular weight scatter plot, and binding affinity bar chart",
  tech: ["React", "TypeScript", "D3", "FastAPI", "PostgreSQL"],
};

export const COMPACT_PROJECTS = [
  {
    title: "URL Shortener",
    description: "Fast URL shortening web server and CLI tool built with Rust and Warp.",
    repoUrl: "https://github.com/varuunnn216/url_shortener",
    tech: ["Rust", "Warp", "CLI"],
  },
  {
    title: "Self-Driving RC Car",
    description:
      "Autonomous RC car using computer vision and real-time obstacle detection on Raspberry Pi.",
    repoUrl: "https://github.com/varuunnn216/Self-Driving-RC-Car",
    tech: ["Python", "OpenCV", "Raspberry Pi"],
  },
];

export const EXPERIENCE = [
  {
    id: "accenture",
    company: "Accenture",
    location: "Hyderabad",
    role: "Packaged App Development Analyst (Software Developer)",
    period: "Feb 2024 – Present",
    highlights: EXPERIENCE_METRICS.accenture,
    groups: [
      {
        title: "AI in SDLC team",
        period: "Since Feb 2026",
        points: [
          "Built an agentic orchestrator that takes an Azure DevOps story or bug to a pull request ready for review.",
          "It reads the requirement docs, fetches the APIs, changes frontend and backend services, writes and runs tests, commits, opens the PR and runs CI/CD.",
          "Playwright lets the agent check its own changes in a real browser. Built on Claude Code, GitHub Copilot, an MCP server and the Azure CLI.",
        ],
      },
      {
        title: "External client delivery",
        period: null,
        points: [
          "Sole developer who migrated 4 .NET apps to React and took them to production.",
          "Owned requirements and production support for those apps.",
          "Fixed a regression from an Angular upgrade (standalone imports and version conflicts).",
        ],
      },
    ],
  },
];

export const EDUCATION = {
  degree: "B.E. in Information Technology",
  institution: "Chaitanya Bharathi Institute of Technology",
  year: "2019 – 2023",
};

export const CERTIFICATIONS = [
  { name: "Oracle Certified Agentic AI Foundations Associate", date: "Oct 2026" },
  { name: "Reinvention with Agentic AI, Accenture", date: "Jun 2026" },
];

export const SKILL_GROUPS = [
  {
    group: "AI and Agents",
    items: [
      "AI agents",
      "MCP",
      "tool calling",
      "RAG",
      "reranking",
      "LLM evaluation",
      "prompt engineering",
      "Claude Code",
      "GitHub Copilot",
    ],
  },
  {
    group: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "SQL"],
  },
  {
    group: "Frameworks and Libraries",
    items: ["React", "Angular", "Next.js", "FastAPI", "Node.js", "pandas", "NumPy", "D3.js"],
  },
  {
    group: "Data, Testing and Delivery",
    items: [
      "PostgreSQL",
      "pgvector",
      "Playwright",
      "Vitest",
      "pytest",
      "Docker",
      "GitLab CI/CD",
      "Azure DevOps",
      "Azure CLI",
      "Git",
    ],
  },
];

export const DELIVERY_SKILLS = [
  "requirements analysis",
  "stakeholder communication",
  "production support",
  "root cause analysis",
  "technical documentation",
];
