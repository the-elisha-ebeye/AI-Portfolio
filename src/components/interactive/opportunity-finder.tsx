"use client";

import { AnimatePresence, m } from "framer-motion";
import { ArrowLeft, Check, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { buttonClass } from "@/components/ui/button";
import { finderQuestions, recommend, type FinderAnswers } from "@/lib/finder";

type Draft = { [K in keyof FinderAnswers]?: FinderAnswers[K] };

export function OpportunityFinder() {
  const [answers, setAnswers] = useState<Draft>({});
  const [step, setStep] = useState(0);
  // Set by user actions; the next heading to mount takes focus so keyboard and
  // screen reader users follow along. AnimatePresence mounts it after the exit
  // animation, so focusing from a ref callback is reliable where an effect isn't.
  const focusNext = useRef(false);
  const headingRef = (el: HTMLHeadingElement | null) => {
    if (el && focusNext.current) {
      focusNext.current = false;
      el.focus();
    }
  };

  const done = step >= finderQuestions.length;
  const result =
    done && answers.pain && answers.source && answers.goal
      ? recommend(answers as FinderAnswers)
      : null;

  function choose<K extends keyof FinderAnswers>(
    key: K,
    value: FinderAnswers[K],
  ) {
    focusNext.current = true;
    setAnswers((a) => ({ ...a, [key]: value }));
    setStep((s) => s + 1);
  }

  function restart() {
    focusNext.current = true;
    setAnswers({});
    setStep(0);
  }

  const contactHref = result
    ? `/contact?service=${encodeURIComponent(result.service)}&topic=${encodeURIComponent(result.title)}`
    : "/contact";

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-ink-900/60">
      <div className="flex items-center gap-2 border-b border-line px-6 py-4 sm:px-8">
        {finderQuestions.map((q, i) => (
          <span
            key={q.key}
            aria-hidden="true"
            className={`h-1 flex-1 rounded-full transition-colors duration-500 ${i < step ? "bg-signal" : "bg-line-strong"}`}
          />
        ))}
        <span className="ml-3 text-xs text-fg-subtle tabular-nums">
          {done
            ? "Result"
            : `Question ${step + 1} of ${finderQuestions.length}`}
        </span>
      </div>

      <div className="min-h-[22rem] p-6 sm:p-8">
        <AnimatePresence mode="wait" initial={false}>
          {!done ? (
            <m.div
              key={`q-${step}`}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <h3
                ref={headingRef}
                tabIndex={-1}
                className="text-2xl font-medium text-fg outline-none sm:text-3xl"
              >
                {finderQuestions[step].question}
              </h3>
              <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
                {finderQuestions[step].options.map((o) => {
                  const q = finderQuestions[step];
                  const selected = answers[q.key] === o.value;
                  return (
                    <li key={o.value}>
                      <button
                        type="button"
                        onClick={() => choose(q.key, o.value as never)}
                        aria-pressed={selected}
                        className={`flex min-h-14 w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-colors ${
                          selected
                            ? "border-signal bg-signal/10 text-fg"
                            : "border-line-strong bg-ink-850 text-fg-muted hover:border-signal/60 hover:text-fg"
                        }`}
                      >
                        {o.label}
                        {selected ? (
                          <Check
                            className="size-4 shrink-0 text-signal"
                            aria-hidden="true"
                          />
                        ) : null}
                      </button>
                    </li>
                  );
                })}
              </ul>
              {step > 0 ? (
                <button
                  type="button"
                  onClick={() => {
                    focusNext.current = true;
                    setStep((s) => s - 1);
                  }}
                  className="mt-6 inline-flex min-h-10 items-center gap-1.5 text-sm text-fg-muted hover:text-fg"
                >
                  <ArrowLeft className="size-4" aria-hidden="true" />
                  Back
                </button>
              ) : null}
            </m.div>
          ) : result ? (
            <m.div
              key="result"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-sm text-fg-subtle">A good place to start</p>
              <h3
                ref={headingRef}
                tabIndex={-1}
                className="mt-2 text-2xl font-medium text-fg outline-none sm:text-3xl"
              >
                {result.title}
              </h3>
              <dl className="mt-7 grid gap-6 md:grid-cols-3">
                <div>
                  <dt className="text-sm font-medium text-fg">First project</dt>
                  <dd className="mt-2 leading-relaxed text-fg-muted">
                    {result.firstProject}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-fg">
                    Why this shape
                  </dt>
                  <dd className="mt-2 leading-relaxed text-fg-muted">
                    {result.why}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-fg">
                    How to know it worked
                  </dt>
                  <dd className="mt-2 leading-relaxed text-fg-muted">
                    {result.measure}
                  </dd>
                </div>
              </dl>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link href={contactHref} className={buttonClass("primary")}>
                  Discuss this idea
                </Link>
                <button
                  type="button"
                  onClick={restart}
                  className={buttonClass("ghost")}
                >
                  <RotateCcw className="size-4" aria-hidden="true" />
                  Start again
                </button>
              </div>
            </m.div>
          ) : null}
        </AnimatePresence>
      </div>
      <p className="border-t border-line px-6 py-4 text-xs leading-relaxed text-fg-subtle sm:px-8">
        This guide uses fixed rules in your browser, not AI, and your answers
        aren&apos;t stored or sent anywhere. It suggests a starting point; a
        proper recommendation comes from a conversation.
      </p>
    </div>
  );
}
