import { ChevronDown } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { services } from "@/content/services";
import { ServiceIcon } from "./service-icon";

/** Homepage services: summary visible, full detail in an accessible disclosure. */
export function ServicesGrid() {
  return (
    <Section
      id="services"
      title="AI Engineering That Moves Business Forward."
      intro={
        <p>
          Six ways I help businesses put AI to work, from a single automated
          workflow to a complete AI-powered application.
        </p>
      }
      aside={
        <ButtonLink href="/services" variant="secondary">
          All service details
        </ButtonLink>
      }
    >
      <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <li
            key={s.id}
            className="flex flex-col bg-ink-950 p-7 transition-colors duration-300 hover:bg-ink-900 sm:p-8"
          >
            <span className="flex size-11 items-center justify-center rounded-xl border border-line-strong bg-ink-850 text-signal">
              <ServiceIcon name={s.icon} className="size-5" />
            </span>
            <h3 className="mt-6 text-xl font-medium text-fg">{s.title}</h3>
            <p className="mt-3 leading-relaxed text-fg-muted">{s.summary}</p>
            <p className="mt-4 mb-6 text-sm leading-relaxed text-fg-subtle">
              <span className="text-fg-muted">Suited to: </span>
              {s.suitedFor}
            </p>
            <details className="group mt-auto border-t border-line pt-4 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between text-sm font-medium text-fg-muted hover:text-fg">
                What&apos;s involved and delivered
                <ChevronDown
                  className="size-4 transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="mt-3 space-y-4 text-sm leading-relaxed text-fg-muted">
                <p>{s.involves}</p>
                <div>
                  <h4 className="font-sans font-medium text-fg">
                    Problems it addresses
                  </h4>
                  <ul className="mt-2 space-y-1.5">
                    {s.addresses.map((a) => (
                      <li key={a} className="flex gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-px w-2.5 shrink-0 bg-signal"
                        />
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-sans font-medium text-fg">
                    What you receive
                  </h4>
                  <ul className="mt-2 space-y-1.5">
                    {s.deliverables.map((d) => (
                      <li key={d} className="flex gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-px w-2.5 shrink-0 bg-signal"
                        />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </details>
          </li>
        ))}
      </ul>
      <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <ButtonLink href="/contact">Discuss a Project</ButtonLink>
        <p className="text-sm text-fg-subtle">
          Not sure which fits? Describe the problem and we&apos;ll work it out
          together.
        </p>
      </div>
    </Section>
  );
}
