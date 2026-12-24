/**
 * The hero figure: a ticket travels through the agent pipeline I build, from ticket to
 * planner, coder, tester and reviewer to a pull request. Each step lights as the pulse
 * reaches it, the agents call an MCP server above them, and a failed test loops back to
 * the coder. Plain SVG; app.css holds the motion and switches it off under reduced motion.
 */

const CYCLE_S = 8;
const TRAVEL_SHARE = 0.85;
const MAIN_PATH = "M70 150 H400 V270 H70";
const MAIN_LENGTH = 780;

const NODES = [
  { id: "ticket", label: "ticket", x: 70, y: 150, at: 0 },
  { id: "planner", label: "planner", x: 235, y: 150, at: 165 },
  { id: "coder", label: "coder", x: 400, y: 150, at: 330 },
  { id: "tester", label: "tester", x: 400, y: 270, at: 450 },
  { id: "reviewer", label: "reviewer", x: 235, y: 270, at: 615 },
  { id: "pr", label: "your PR", x: 70, y: 270, at: 780 },
];

const NODE_W = 108;
const NODE_H = 46;

function delayFor(distance) {
  return `${((distance / MAIN_LENGTH) * TRAVEL_SHARE * CYCLE_S).toFixed(2)}s`;
}

export function HeroPipeline() {
  return (
    <svg
      className="pipeline"
      viewBox="0 0 500 320"
      role="img"
      aria-label="An agent pipeline: a ticket goes to a planner, coder, tester and reviewer, then becomes a pull request for me to approve. The agents call an MCP server, and a failed test loops back to the coder."
    >
      {/* MCP server and the agents' calls to it */}
      <g className="pipeline-mcp">
        <rect x="40" y="16" width="380" height="48" rx="12" />
        <text x="60" y="45" className="pipeline-mcp-title">
          MCP server
        </text>
        <text x="404" y="45" textAnchor="end" className="pipeline-mcp-tools">
          read · write · run_tests
        </text>
      </g>
      <g className="pipeline-calls">
        <path d="M235 127 V64" />
        <path d="M400 127 V64" />
        <path d="M454 270 C492 270 492 40 420 40" />
      </g>

      {/* The ticket's route, and the trail it leaves */}
      <path className="pipeline-route" d={MAIN_PATH} pathLength={MAIN_LENGTH} />
      <path className="pipeline-trail" d={MAIN_PATH} pathLength={MAIN_LENGTH} />

      {/* A failed test goes back to the coder */}
      <path className="pipeline-retry" d="M362 247 C335 232 335 188 362 173" />
      <text x="328" y="214" textAnchor="end" className="pipeline-retry-label">
        retry
      </text>

      <circle className="pipeline-pulse" r="5" cx="0" cy="0" />

      {NODES.map((n) => (
        <g key={n.id} className="pipeline-node">
          <rect
            className="pipeline-node-base"
            x={n.x - NODE_W / 2}
            y={n.y - NODE_H / 2}
            width={NODE_W}
            height={NODE_H}
            rx="10"
          />
          <rect
            className="pipeline-node-lit"
            x={n.x - NODE_W / 2}
            y={n.y - NODE_H / 2}
            width={NODE_W}
            height={NODE_H}
            rx="10"
            style={{ animationDelay: delayFor(n.at) }}
          />
          <text
            x={n.x}
            y={n.y + 4.5}
            textAnchor="middle"
            style={{ animationDelay: delayFor(n.at) }}
          >
            {n.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

export default HeroPipeline;
