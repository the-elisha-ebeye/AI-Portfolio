import type { Project } from "@/content/projects";

/**
 * Original conceptual illustrations for each project. They depict the idea of
 * each system and are labelled as illustrations, not product screenshots.
 */

const C = {
  panel: "#0e1628",
  raised: "#131d33",
  line: "#1c2842",
  strong: "#2a3858",
  text: "#a3aec6",
  dim: "#7d8aa6",
  fg: "#e9eef8",
  signal: "#4d8dff",
  agent: "#9a8cff",
  ok: "#3dd6a3",
  pending: "#f2b65b",
};

function HokmAIVisual() {
  const columns = [
    { title: "New", cards: 3 },
    { title: "Qualified", cards: 2 },
    { title: "Quoted", cards: 2 },
    { title: "Booked", cards: 1 },
  ];
  return (
    <svg
      viewBox="0 0 640 400"
      className="size-full"
      role="img"
      aria-label="Conceptual illustration of HokmAI: a customer message is read by AI into structured enquiry fields, then tracked through a sales pipeline from new to booked."
    >
      {/* Incoming message */}
      <rect
        x="28"
        y="34"
        width="232"
        height="76"
        rx="14"
        fill={C.raised}
        stroke={C.strong}
      />
      <rect
        x="46"
        y="54"
        width="150"
        height="8"
        rx="4"
        fill={C.text}
        opacity="0.7"
      />
      <rect
        x="46"
        y="72"
        width="190"
        height="8"
        rx="4"
        fill={C.text}
        opacity="0.45"
      />
      <rect
        x="46"
        y="88"
        width="120"
        height="8"
        rx="4"
        fill={C.text}
        opacity="0.45"
      />
      {/* Extraction arrow */}
      <path
        d="M 260 72 C 300 72, 300 72, 334 72"
        stroke={C.agent}
        strokeWidth="2"
        strokeDasharray="4 5"
      />
      <circle cx="298" cy="72" r="12" fill="#151433" stroke={C.agent} />
      <circle cx="298" cy="72" r="3.5" fill={C.agent} />
      {/* Structured fields */}
      <rect
        x="338"
        y="26"
        width="274"
        height="96"
        rx="14"
        fill={C.panel}
        stroke={C.strong}
      />
      {["Occasion", "Guests", "Date", "Venue"].map((label, i) => (
        <g
          key={label}
          transform={`translate(${354 + (i % 2) * 130}, ${44 + Math.floor(i / 2) * 38})`}
        >
          <rect
            width="118"
            height="28"
            rx="7"
            fill={C.raised}
            stroke={i === 3 ? C.pending : C.line}
            strokeDasharray={i === 3 ? "3 3" : undefined}
          />
          <rect
            x="10"
            y="10"
            width={i === 3 ? 40 : 64}
            height="8"
            rx="4"
            fill={i === 3 ? C.pending : C.signal}
            opacity={i === 3 ? 0.8 : 0.9}
          />
        </g>
      ))}
      {/* Pipeline */}
      {columns.map((col, ci) => (
        <g key={col.title} transform={`translate(${28 + ci * 148}, 152)`}>
          <rect
            width="136"
            height="220"
            rx="14"
            fill={C.panel}
            stroke={C.line}
          />
          <text x="16" y="28" fill={C.text} fontSize="13" className="font-sans">
            {col.title}
          </text>
          {Array.from({ length: col.cards }).map((_, i) => (
            <g key={i} transform={`translate(12, ${44 + i * 56})`}>
              <rect
                width="112"
                height="46"
                rx="9"
                fill={C.raised}
                stroke={ci === 1 && i === 0 ? C.signal : C.strong}
              />
              <rect
                x="12"
                y="12"
                width="60"
                height="7"
                rx="3.5"
                fill={C.fg}
                opacity="0.7"
              />
              <rect x="12" y="27" width="40" height="6" rx="3" fill={C.dim} />
              <circle
                cx="96"
                cy="16"
                r="4"
                fill={
                  ci === 3 ? C.ok : ci === 0 && i === 2 ? C.pending : C.signal
                }
                opacity="0.85"
              />
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}

function HadiVisual() {
  const rows = 6;
  const days = 14;
  const x0 = 96;
  const cw = 36;
  const bookings = [
    { r: 0, s: 0, e: 5, c: C.signal },
    { r: 0, s: 6, e: 13, c: C.signal },
    { r: 1, s: 2, e: 9, c: C.agent },
    { r: 2, s: 0, e: 14, c: "#5d7bd6" },
    { r: 3, s: 4, e: 7, c: C.signal },
    { r: 3, s: 9, e: 12, c: C.signal },
    { r: 4, s: 1, e: 4, c: C.agent },
    { r: 5, s: 7, e: 14, c: "#5d7bd6" },
  ];
  return (
    <svg
      viewBox="0 0 640 400"
      className="size-full"
      role="img"
      aria-label="Conceptual illustration of the HADI system: a booking calendar of apartments across days, with stays as bars, turnover markers between stays and readiness indicators."
    >
      <rect
        x="20"
        y="24"
        width="600"
        height="352"
        rx="16"
        fill={C.panel}
        stroke={C.line}
      />
      {Array.from({ length: days }).map((_, d) => (
        <g key={d}>
          <rect
            x={x0 + d * cw + 6}
            y="44"
            width={cw - 12}
            height="8"
            rx="4"
            fill={d === 5 ? C.signal : C.dim}
            opacity={d === 5 ? 1 : 0.5}
          />
          <line
            x1={x0 + d * cw}
            x2={x0 + d * cw}
            y1="64"
            y2="356"
            stroke={C.line}
          />
        </g>
      ))}
      <line
        x1={x0 + 5.5 * cw}
        x2={x0 + 5.5 * cw}
        y1="58"
        y2="360"
        stroke={C.signal}
        strokeOpacity="0.5"
        strokeDasharray="3 4"
      />
      {Array.from({ length: rows }).map((_, r) => (
        <g key={r} transform={`translate(0, ${76 + r * 46})`}>
          <rect
            x="36"
            y="8"
            width="44"
            height="18"
            rx="6"
            fill={C.raised}
            stroke={C.strong}
          />
          <circle cx="66" cy="17" r="3.5" fill={r === 4 ? C.pending : C.ok} />
          <line x1="36" x2="604" y1="40" y2="40" stroke={C.line} />
        </g>
      ))}
      {bookings.map((b, i) => (
        <rect
          key={i}
          x={x0 + b.s * cw + 3}
          y={80 + b.r * 46}
          width={(b.e - b.s) * cw - 6}
          height="26"
          rx="8"
          fill={b.c}
          opacity="0.85"
        />
      ))}
      {/* Same-day turnover marker */}
      <g transform={`translate(${x0 + 5.5 * cw}, ${93})`}>
        <circle r="9" fill={C.panel} stroke={C.ok} strokeWidth="2" />
        <path
          d="M -3.5 0 L -1 2.5 L 4 -2.5"
          stroke={C.ok}
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

function ForexVisual() {
  const candles = [
    [210, 236, 200, 250],
    [236, 228, 220, 246],
    [228, 196, 188, 232],
    [196, 204, 184, 214],
    [204, 176, 168, 210],
    [176, 184, 170, 196],
    [184, 160, 150, 190],
    [160, 172, 152, 182],
    [172, 150, 142, 178],
    [150, 166, 140, 172],
    [166, 140, 132, 170],
    [140, 152, 128, 158],
    [152, 130, 122, 160],
    [130, 142, 120, 150],
  ];
  return (
    <svg
      viewBox="0 0 640 400"
      className="size-full"
      role="img"
      aria-label="Conceptual illustration of the forex research system: candlestick data with a flagged quality issue, linked to a raw file hash and an ingest run for full data lineage."
    >
      <rect
        x="20"
        y="24"
        width="600"
        height="352"
        rx="16"
        fill={C.panel}
        stroke={C.line}
      />
      {[100, 160, 220, 280].map((y) => (
        <line key={y} x1="44" x2="430" y1={y} y2={y} stroke={C.line} />
      ))}
      {candles.map(([o, c, hi, lo], i) => {
        const x = 60 + i * 26;
        const up = c < o;
        const flagged = i === 6;
        return (
          <g key={i}>
            <line
              x1={x}
              x2={x}
              y1={hi}
              y2={lo}
              stroke={flagged ? C.pending : C.dim}
            />
            <rect
              x={x - 7}
              y={Math.min(o, c)}
              width="14"
              height={Math.max(4, Math.abs(o - c))}
              rx="2"
              fill={flagged ? C.pending : up ? C.signal : C.raised}
              stroke={flagged ? C.pending : up ? C.signal : C.strong}
            />
          </g>
        );
      })}
      <circle
        cx="216"
        cy="135"
        r="16"
        fill="none"
        stroke={C.pending}
        strokeDasharray="3 3"
      />
      <line
        x1="232"
        y1="135"
        x2="452"
        y2="96"
        stroke={C.pending}
        strokeOpacity="0.5"
        strokeDasharray="3 4"
      />
      {/* Lineage chain */}
      {[
        { y: 70, label: "quality issue", c: C.pending },
        { y: 140, label: "ingest run", c: C.signal },
        { y: 210, label: "raw file hash", c: C.signal },
        { y: 280, label: "source", c: C.dim },
      ].map((n, i, arr) => (
        <g key={n.label}>
          <rect
            x="452"
            y={n.y}
            width="144"
            height="46"
            rx="10"
            fill={C.raised}
            stroke={n.c}
            strokeOpacity="0.8"
          />
          <text
            x="468"
            y={n.y + 28}
            fill={C.text}
            fontSize="13"
            className="font-mono"
          >
            {n.label}
          </text>
          {i < arr.length - 1 ? (
            <line
              x1="524"
              x2="524"
              y1={n.y + 46}
              y2={arr[i + 1].y}
              stroke={C.strong}
            />
          ) : null}
        </g>
      ))}
      <text x="44" y="336" fill={C.dim} fontSize="12" className="font-mono">
        research only · no execution
      </text>
    </svg>
  );
}

export function ProjectVisual({
  visual,
  className = "",
}: {
  visual: Project["visual"];
  className?: string;
}) {
  return (
    <div className={`relative overflow-hidden bg-ink-900 ${className}`}>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(47,111,235,0.12),transparent_60%)]"
      />
      <div className="relative aspect-[16/10] w-full">
        {visual === "hokmai" ? (
          <HokmAIVisual />
        ) : visual === "hadi" ? (
          <HadiVisual />
        ) : (
          <ForexVisual />
        )}
      </div>
      <span className="absolute right-3 bottom-3 rounded-md bg-ink-950/80 px-2 py-1 text-[11px] text-fg-subtle">
        Conceptual illustration
      </span>
    </div>
  );
}
