import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/section";
import { problems } from "@/content/problems";

export function Problems() {
  return (
    <Section
      id="problems"
      title="Business Problems. Intelligent Solutions."
      intro={
        <p>
          Many businesses lose hours every week to repetitive tasks, manual
          workflows, slow customer interactions and information scattered across
          tools. Well-designed AI systems can take on much of that work, with
          people staying in charge of the decisions that matter.
        </p>
      }
    >
      <ul className="divide-y divide-line border-y border-line">
        {problems.map((p) => (
          <li
            key={p.id}
            className="group grid gap-6 py-9 md:grid-cols-[1fr_auto_1fr] md:gap-10 md:py-10"
          >
            <div>
              <h3 className="text-xl font-medium text-fg sm:text-2xl">
                {p.problem}
              </h3>
              <p className="mt-3 leading-relaxed text-fg-muted">{p.symptom}</p>
            </div>
            <div
              aria-hidden="true"
              className="flex items-center md:items-start md:pt-1.5"
            >
              <span className="flex size-10 items-center justify-center rounded-full border border-line-strong text-signal transition-colors duration-300 group-hover:border-signal group-hover:bg-signal/10">
                <ArrowRight className="size-4 rotate-90 md:rotate-0" />
              </span>
            </div>
            <div>
              <h3 className="text-xl font-medium text-signal-soft sm:text-2xl">
                <span className="sr-only">Solution: </span>
                {p.solution}
              </h3>
              <p className="mt-3 leading-relaxed text-fg-muted">{p.how}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-8 max-w-2xl text-sm leading-relaxed text-fg-subtle">
        AI is not the answer to every problem. Each engagement starts by
        checking whether a simpler process change or plain automation would do
        the job better.
      </p>
    </Section>
  );
}
