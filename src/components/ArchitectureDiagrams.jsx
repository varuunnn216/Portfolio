/**
 * Inline architecture diagrams for the project cards. Every colour comes from the Astryx
 * theme tokens, so they follow dark and light mode with the rest of the page.
 */

const BOX = {
  fill: "var(--color-background-surface)",
  stroke: "var(--color-border-emphasized)",
  strokeWidth: 1.2,
};
const LINE = {
  fill: "none",
  stroke: "var(--color-text-secondary)",
  strokeOpacity: 0.6,
  strokeWidth: 1.4,
};
const LABEL = {
  fill: "var(--color-text-primary)",
  fontFamily: "var(--font-family-code)",
  fontSize: 11,
  textAnchor: "middle",
};
const NOTE = { ...LABEL, fill: "var(--color-text-secondary)", fontSize: 10 };

function Arrow({ id }) {
  return (
    <marker
      id={id}
      viewBox="0 0 10 10"
      refX="8"
      refY="5"
      markerWidth="6"
      markerHeight="6"
      orient="auto-start-reverse"
    >
      <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--color-text-secondary)" />
    </marker>
  );
}

export function RagDiagram() {
  return (
    <svg
      viewBox="0 0 720 150"
      width="100%"
      role="img"
      aria-label="RAG Workbench: a query goes to dense pgvector search and sparse full-text search, the results merge with Reciprocal Rank Fusion, a cross-encoder reranks them, and the answer is given with citations or the service abstains"
    >
      <defs>
        <Arrow id="arrow-rag" />
      </defs>
      <g {...BOX}>
        <rect x="8" y="50" width="88" height="48" rx="8" />
        <rect x="128" y="14" width="128" height="46" rx="8" />
        <rect x="128" y="88" width="128" height="46" rx="8" />
        <rect x="288" y="50" width="112" height="48" rx="8" />
        <rect x="432" y="50" width="126" height="48" rx="8" />
        <rect x="590" y="50" width="122" height="48" rx="8" />
      </g>
      <g {...LINE} markerEnd="url(#arrow-rag)">
        <path d="M 96 68 L 126 40" />
        <path d="M 96 80 L 126 108" />
        <path d="M 256 38 L 286 66" />
        <path d="M 256 110 L 286 82" />
        <path d="M 400 74 L 430 74" />
        <path d="M 558 74 L 588 74" />
      </g>
      <g {...LABEL}>
        <text x="52" y="78">Query</text>
        <text x="192" y="34">Dense</text>
        <text x="192" y="108">Sparse</text>
        <text x="344" y="71">RRF merge</text>
        <text x="495" y="71">Cross-encoder</text>
        <text x="651" y="71">Cite or abstain</text>
      </g>
      <g {...NOTE}>
        <text x="192" y="49">pgvector HNSW</text>
        <text x="192" y="123">tsvector</text>
        <text x="344" y="86">k = 60</text>
        <text x="495" y="86">MiniLM rerank</text>
        <text x="651" y="86">threshold gate</text>
      </g>
    </svg>
  );
}

export function SdlcDiagram() {
  return (
    <svg
      viewBox="0 0 720 190"
      width="100%"
      role="img"
      aria-label="SDLC Agent Orchestrator: a ticket goes to the planner, then the coder; the tester runs Vitest and sends failures back to the coder; the reviewer checks the diff; a person approves before any commit. Every file read, write and test run goes through the project's MCP server."
    >
      <defs>
        <Arrow id="arrow-sdlc" />
      </defs>
      <g {...BOX}>
        <rect x="8" y="30" width="88" height="48" rx="8" />
        <rect x="128" y="30" width="104" height="48" rx="8" />
        <rect x="264" y="30" width="104" height="48" rx="8" />
        <rect x="400" y="30" width="104" height="48" rx="8" />
        <rect x="536" y="30" width="80" height="48" rx="8" />
        <rect x="640" y="30" width="72" height="48" rx="8" />
        <rect x="128" y="128" width="376" height="44" rx="8" />
      </g>
      <g {...LINE} markerEnd="url(#arrow-sdlc)">
        <path d="M 96 54 L 126 54" />
        <path d="M 232 54 L 262 54" />
        <path d="M 368 54 L 398 54" />
        <path d="M 504 54 L 534 54" />
        <path d="M 616 54 L 638 54" />
        <path d="M 452 30 C 452 8, 316 8, 316 28" />
      </g>
      <g {...LINE} strokeDasharray="3 4" strokeOpacity={0.45}>
        <path d="M 180 78 L 180 126" />
        <path d="M 316 78 L 316 126" />
        <path d="M 452 78 L 452 126" />
      </g>
      <g {...LABEL}>
        <text x="52" y="58">Ticket</text>
        <text x="180" y="58">Planner</text>
        <text x="316" y="58">Coder</text>
        <text x="452" y="58">Tester</text>
        <text x="576" y="58">Reviewer</text>
        <text x="676" y="58">You</text>
        <text x="316" y="154">MCP server</text>
      </g>
      <g {...NOTE}>
        <text x="384" y="14">failures go back to the coder</text>
        <text x="316" y="168">read_file, write_file, run_tests, get_diff, open_pr</text>
      </g>
    </svg>
  );
}
