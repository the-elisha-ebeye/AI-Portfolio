"use client";

import { m } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

/**
 * Animated, illustrative orchestration trace: a business request moving
 * through channels, an AI agent, business rules, actions and human review.
 * Simulated in the browser; no AI is called.
 */

type NodeId =
  | "chat"
  | "email"
  | "form"
  | "agent"
  | "rules"
  | "knowledge"
  | "crm"
  | "doc"
  | "followup"
  | "review"
  | "done";

type NodeDef = {
  x: number;
  y: number;
  label: string;
  kind: "source" | "agent" | "logic" | "action" | "human";
};

const W = 600;
const H = 500;

const nodes: Record<NodeId, NodeDef> = {
  chat: { x: 100, y: 46, label: "Chat", kind: "source" },
  email: { x: 300, y: 46, label: "Email", kind: "source" },
  form: { x: 500, y: 46, label: "Web form", kind: "source" },
  agent: { x: 300, y: 150, label: "AI agent", kind: "agent" },
  rules: { x: 165, y: 258, label: "Business rules", kind: "logic" },
  knowledge: { x: 435, y: 258, label: "Knowledge", kind: "logic" },
  crm: { x: 100, y: 362, label: "CRM", kind: "action" },
  doc: { x: 300, y: 362, label: "Quote / docs", kind: "action" },
  followup: { x: 500, y: 362, label: "Follow-up", kind: "action" },
  review: { x: 200, y: 456, label: "Human review", kind: "human" },
  done: { x: 420, y: 456, label: "Outcome", kind: "human" },
};

type Edge = [NodeId, NodeId];

const edges: Edge[] = [
  ["chat", "agent"],
  ["email", "agent"],
  ["form", "agent"],
  ["agent", "rules"],
  ["agent", "knowledge"],
  ["rules", "crm"],
  ["rules", "doc"],
  ["knowledge", "doc"],
  ["rules", "followup"],
  ["crm", "review"],
  ["doc", "review"],
  ["followup", "review"],
  ["review", "done"],
];

type Step = { lit: NodeId[]; log: string };
type Scenario = { name: string; steps: Step[] };

const scenarios: Scenario[] = [
  {
    name: "Sales enquiry",
    steps: [
      {
        lit: ["chat"],
        log: "in    chat   “Quote for a 40-guest birthday on the 14th?”",
      },
      {
        lit: ["agent"],
        log: "agent  extract {occasion: birthday, guests: 40, date: 14th}",
      },
      {
        lit: ["rules", "knowledge"],
        log: "rules  qualified: ready to quote · price list matched",
      },
      {
        lit: ["crm", "doc", "followup"],
        log: "act    lead saved · draft quote · follow-up in 24h",
      },
      {
        lit: ["review"],
        log: "human  owner checks prices before anything is sent",
      },
      { lit: ["done"], log: "out    quote approved and sent by owner" },
    ],
  },
  {
    name: "Support question",
    steps: [
      {
        lit: ["form"],
        log: "in    form   “Can I move my booking to next week?”",
      },
      { lit: ["agent"], log: "agent  intent: reschedule · booking found" },
      {
        lit: ["rules", "knowledge"],
        log: "rules  policy allows changes up to 7 days ahead",
      },
      {
        lit: ["crm", "followup"],
        log: "act    request logged · customer told next steps",
      },
      { lit: ["review"], log: "human  staff confirm the new date" },
      { lit: ["done"], log: "out    customer answered in seconds, not hours" },
    ],
  },
  {
    name: "Invoice document",
    steps: [
      { lit: ["email"], log: "in    email  supplier_invoice.pdf" },
      {
        lit: ["agent"],
        log: "agent  extract {supplier, date, 6 lines, total}",
      },
      { lit: ["rules"], log: "rules  totals reconcile · supplier approved" },
      { lit: ["crm", "doc"], log: "act    expense recorded · file linked" },
      { lit: ["review"], log: "human  only mismatches reach a person" },
      { lit: ["done"], log: "out    books updated without re-typing" },
    ],
  },
];

const STEP_MS = 1500;

function edgePath([a, b]: Edge) {
  const p = nodes[a];
  const q = nodes[b];
  if (p.y === q.y) return `M ${p.x} ${p.y} L ${q.x} ${q.y}`;
  const my = (p.y + q.y) / 2;
  return `M ${p.x} ${p.y} C ${p.x} ${my}, ${q.x} ${my}, ${q.x} ${q.y}`;
}

const kindStyle: Record<NodeDef["kind"], string> = {
  source: "border-line-strong bg-ink-850 text-fg-muted",
  agent: "border-agent/50 bg-[#151433] text-fg",
  logic: "border-line-strong bg-ink-850 text-fg-muted",
  action: "border-line-strong bg-ink-850 text-fg-muted",
  human: "border-line-strong bg-ink-850 text-fg-muted",
};

export function OrchestrationVisual() {
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const scenario = scenarios[scenarioIndex];
  const autoplay = playing && !reduced;

  useEffect(() => {
    if (!autoplay) return;
    const id = window.setTimeout(
      () => {
        if (step < scenario.steps.length - 1) {
          setStep((s) => s + 1);
        } else {
          setStep(0);
          setScenarioIndex((i) => (i + 1) % scenarios.length);
        }
      },
      step === scenario.steps.length - 1 ? STEP_MS * 2 : STEP_MS,
    );
    return () => window.clearTimeout(id);
  }, [autoplay, step, scenario.steps.length]);

  const litNow = useMemo(
    () => new Set(scenario.steps[step].lit),
    [scenario, step],
  );
  const litBefore = useMemo(
    () => new Set(scenario.steps.slice(0, step).flatMap((s) => s.lit)),
    [scenario, step],
  );
  const visited = (id: NodeId) => litNow.has(id) || litBefore.has(id);

  const activeEdges = edges.filter(
    ([a, b]) => litNow.has(b) && litBefore.has(a),
  );

  const visibleLog = scenario.steps.slice(Math.max(0, step - 3), step + 1);

  function selectScenario(i: number) {
    setScenarioIndex(i);
    setStep(0);
  }

  return (
    <figure className="relative w-full">
      <div className="relative overflow-hidden rounded-2xl border border-line bg-ink-900/70 shadow-[0_40px_120px_-40px_rgba(47,111,235,0.35)]">
        <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
          <div
            role="group"
            aria-label="Choose an example"
            className="flex flex-wrap gap-1"
          >
            {scenarios.map((s, i) => (
              <button
                key={s.name}
                type="button"
                onClick={() => selectScenario(i)}
                aria-pressed={i === scenarioIndex}
                className={`min-h-8 rounded-full px-3 text-xs transition-colors ${
                  i === scenarioIndex
                    ? "bg-ink-700 text-fg"
                    : "text-fg-subtle hover:text-fg"
                }`}
              >
                {s.name}
              </button>
            ))}
          </div>
          {reduced ? (
            <button
              type="button"
              onClick={() => setStep((s) => (s + 1) % scenario.steps.length)}
              className="min-h-8 shrink-0 rounded-full border border-line-strong px-3 text-xs text-fg-muted hover:text-fg"
            >
              Next step
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause animation" : "Play animation"}
              className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-line-strong text-fg-muted hover:text-fg"
            >
              {playing ? (
                <Pause className="size-3.5" aria-hidden="true" />
              ) : (
                <Play className="size-3.5" aria-hidden="true" />
              )}
            </button>
          )}
        </div>

        <div
          className="relative mx-auto aspect-[6/5] w-full"
          aria-hidden="true"
        >
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="absolute inset-0 size-full"
            fill="none"
          >
            {edges.map((e) => (
              <path
                key={`${e[0]}-${e[1]}`}
                d={edgePath(e)}
                stroke={visited(e[0]) && visited(e[1]) ? "#2a3f6b" : "#1c2842"}
                strokeWidth={1.5}
              />
            ))}
            {activeEdges.map((e) => (
              <m.path
                key={`${scenarioIndex}-${step}-${e[0]}-${e[1]}`}
                d={edgePath(e)}
                stroke="url(#signal)"
                strokeWidth={2.5}
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 1 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              />
            ))}
            <defs>
              <linearGradient id="signal" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#9a8cff" />
                <stop offset="1" stopColor="#4d8dff" />
              </linearGradient>
            </defs>
          </svg>

          {(Object.keys(nodes) as NodeId[]).map((id) => {
            const n = nodes[id];
            const now = litNow.has(id);
            const seen = litBefore.has(id);
            return (
              <div
                key={id}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{
                  left: `${(n.x / W) * 100}%`,
                  top: `${(n.y / H) * 100}%`,
                }}
              >
                <div
                  className={`relative rounded-lg border px-2 py-1 text-[10.5px] leading-tight font-medium whitespace-nowrap transition-[color,border-color,box-shadow] duration-500 sm:px-3 sm:py-1.5 sm:text-xs ${
                    kindStyle[n.kind]
                  } ${
                    now
                      ? n.kind === "agent"
                        ? "border-agent! text-fg shadow-[0_0_24px_-2px_rgba(154,140,255,0.6)]"
                        : "border-signal! text-fg shadow-[0_0_24px_-4px_rgba(77,141,255,0.7)]"
                      : seen
                        ? "text-fg"
                        : ""
                  } ${n.kind === "agent" ? "sm:px-4 sm:py-2 sm:text-sm" : ""}`}
                >
                  {n.kind === "agent" ? (
                    <span className="mr-1.5 inline-block size-1.5 rounded-full bg-agent align-middle" />
                  ) : null}
                  {n.label}
                </div>
              </div>
            );
          })}
        </div>

        <div
          className="border-t border-line bg-ink-950/60 px-4 py-3 font-mono text-[10.5px] leading-[1.7] sm:text-xs"
          aria-hidden="true"
        >
          <ol className="h-[6.8em] overflow-hidden">
            {visibleLog.map((line, i) => {
              const isLast = i === visibleLog.length - 1;
              return (
                <li
                  key={`${scenarioIndex}-${line.log}`}
                  className={`truncate whitespace-pre ${isLast ? "text-signal-soft" : "text-fg-subtle"}`}
                >
                  {line.log}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
      <figcaption className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-fg-subtle">
        <span
          aria-hidden="true"
          className="mt-1.5 size-1.5 shrink-0 rounded-full bg-agent"
        />
        <span>
          Illustrative simulation of how a request moves through an AI-assisted
          workflow: channel, AI agent, business rules, actions, then human
          review. It runs in your browser and calls no AI.
          <span className="sr-only">
            {" "}
            Current example: {scenario.name}. Step {step + 1} of{" "}
            {scenario.steps.length}: {scenario.steps[step].log}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}
