"use client";

import { AnimatePresence, m } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { solutions, traceStages } from "@/content/solutions";

export function SolutionsExplorer() {
  const [active, setActive] = useState(0);
  const [replay, setReplay] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const solution = solutions[active];

  function select(i: number) {
    setActive(i);
    setReplay((r) => r + 1);
  }

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    let next: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown")
      next = (i + 1) % solutions.length;
    if (e.key === "ArrowLeft" || e.key === "ArrowUp")
      next = (i - 1 + solutions.length) % solutions.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = solutions.length - 1;
    if (next === null) return;
    e.preventDefault();
    select(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-12">
      <div
        role="tablist"
        aria-label="Business areas"
        aria-orientation="vertical"
        className="-mx-5 flex [scrollbar-width:none] gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0 lg:flex-col lg:flex-nowrap lg:gap-1"
      >
        {solutions.map((s, i) => {
          const selected = i === active;
          return (
            <button
              key={s.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              role="tab"
              type="button"
              id={`${baseId}-tab-${s.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`relative min-h-11 shrink-0 rounded-full border px-4 text-left text-[0.95rem] transition-colors lg:rounded-lg lg:border-transparent lg:py-3 ${
                selected
                  ? "border-signal/60 bg-ink-800 text-fg lg:border-line-strong"
                  : "border-line text-fg-muted hover:text-fg lg:hover:bg-ink-900"
              }`}
            >
              {selected ? (
                <span
                  aria-hidden="true"
                  className="absolute top-3 bottom-3 left-0 hidden w-0.5 rounded bg-signal lg:block"
                />
              ) : null}
              {s.department}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${solution.id}`}
        className="min-w-0 rounded-2xl border border-line bg-ink-900/60"
      >
        <div className="grid gap-px border-b border-line bg-line md:grid-cols-3">
          {(
            [
              ["The challenge", solution.challenge],
              ["The AI-powered approach", solution.approach],
              ["The operational benefit", solution.benefit],
            ] as const
          ).map(([label, text]) => (
            <div key={label} className="bg-ink-900 p-6 sm:p-7">
              <h3 className="text-sm font-medium text-fg">{label}</h3>
              <p className="mt-3 leading-relaxed text-fg-muted">{text}</p>
            </div>
          ))}
        </div>

        <div className="p-6 sm:p-7">
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-sm font-medium text-fg">
              How it could work{" "}
              <span className="font-normal text-fg-subtle">
                (illustrative example)
              </span>
            </h3>
            <button
              type="button"
              onClick={() => setReplay((r) => r + 1)}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 text-xs text-fg-muted hover:bg-ink-800 hover:text-fg"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              Replay
            </button>
          </div>
          <AnimatePresence mode="wait">
            <m.ol
              key={`${solution.id}-${replay}`}
              className="mt-5 grid gap-3 md:grid-cols-5"
              initial="hidden"
              animate="show"
              exit={{ opacity: 0, transition: { duration: 0.12 } }}
              variants={{ show: { transition: { staggerChildren: 0.28 } } }}
            >
              {traceStages.map((stage, i) => (
                <m.li
                  key={stage.id}
                  variants={{
                    hidden: { opacity: 0, y: 8 },
                    show: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
                    },
                  }}
                  className={`relative rounded-xl border p-4 ${
                    stage.id === "review"
                      ? "border-ok/30 bg-ok/[0.04]"
                      : stage.id === "understand"
                        ? "border-agent/40 bg-agent/[0.05]"
                        : "border-line-strong bg-ink-850"
                  }`}
                >
                  <p className="flex items-center gap-2 text-xs font-medium text-fg-muted">
                    <span className="flex size-5 items-center justify-center rounded-full border border-line-strong font-mono text-[10px] text-fg-subtle">
                      {i + 1}
                    </span>
                    {stage.label}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-fg">
                    {solution.trace[stage.id]}
                  </p>
                </m.li>
              ))}
            </m.ol>
          </AnimatePresence>
          <p className="mt-5 text-xs leading-relaxed text-fg-subtle">
            A simplified example to show the shape of a solution. Real systems
            are designed around your own processes, data and approval rules.
          </p>
        </div>
      </div>
    </div>
  );
}
