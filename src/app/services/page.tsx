import { PageHeader } from "@/components/page-header";
import { FinalCta } from "@/components/sections/final-cta";
import { FinderSection } from "@/components/sections/finder-section";
import { ServiceIcon } from "@/components/sections/service-icon";
import { SolutionsSection } from "@/components/sections/solutions-section";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "AI Engineering Services",
  description:
    "AI agents, business process automation, AI customer support, sales and marketing intelligence, custom AI applications, and AI integration consulting for businesses.",
  path: "/services",
});

const process = [
  {
    title: "Discover",
    body: "We talk through how the work happens today, where time and money are lost, and what a good outcome looks like. You get an honest view of whether AI is the right tool.",
  },
  {
    title: "Design",
    body: "A written proposal covering scope, how the system will work, where people stay in control, data and privacy considerations, and cost.",
  },
  {
    title: "Build",
    body: "Development in small, reviewable steps with working software you can try early, automated tests, and regular updates.",
  },
  {
    title: "Launch and improve",
    body: "Deployment, documentation and handover, then measuring the results against the goals we agreed and refining from real use.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="AI Engineering That Moves Business Forward."
        intro={
          <p>
            From a single automated workflow to a complete AI-powered
            application, each engagement is designed around your operations and
            built to be relied on.
          </p>
        }
      >
        <div className="mt-10">
          <ButtonLink href="/contact">Discuss a Project</ButtonLink>
        </div>
      </PageHeader>

      <Container className="py-16 sm:py-24">
        <h2 className="sr-only">Services</h2>
        <ul className="divide-y divide-line border-y border-line">
          {services.map((s) => (
            <li
              key={s.id}
              id={s.id}
              className="grid scroll-mt-28 gap-8 py-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16 lg:py-16"
            >
              <div>
                <span className="flex size-12 items-center justify-center rounded-xl border border-line-strong bg-ink-850 text-signal">
                  <ServiceIcon name={s.icon} className="size-6" />
                </span>
                <h3 className="mt-6 text-2xl font-semibold text-fg sm:text-3xl">
                  {s.title}
                </h3>
                <p className="mt-4 text-lg leading-relaxed text-fg-muted">
                  {s.summary}
                </p>
              </div>
              <div className="grid gap-8 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <h4 className="text-sm font-medium text-fg">
                    What it involves
                  </h4>
                  <p className="mt-2 leading-relaxed text-fg-muted">
                    {s.involves}
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-fg">
                    Problems it addresses
                  </h4>
                  <ul className="mt-3 space-y-2 text-fg-muted">
                    {s.addresses.map((a) => (
                      <li key={a} className="flex gap-2.5 leading-relaxed">
                        <span
                          aria-hidden="true"
                          className="mt-3 h-px w-2.5 shrink-0 bg-signal"
                        />
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-fg">
                    What you receive
                  </h4>
                  <ul className="mt-3 space-y-2 text-fg-muted">
                    {s.deliverables.map((d) => (
                      <li key={d} className="flex gap-2.5 leading-relaxed">
                        <span
                          aria-hidden="true"
                          className="mt-3 h-px w-2.5 shrink-0 bg-signal"
                        />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-line bg-ink-900/60 p-5 sm:col-span-2">
                  <h4 className="text-sm font-medium text-fg">Who it suits</h4>
                  <p className="mt-2 leading-relaxed text-fg-muted">
                    {s.suitedFor}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Container>

      <Section
        id="process"
        title="How an engagement works."
        intro={
          <p>
            A clear, low-risk path from first conversation to a system in daily
            use.
          </p>
        }
        className="border-t border-line bg-ink-900/40"
      >
        <ol className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
          {process.map((step, i) => (
            <li key={step.title} className="bg-ink-950 p-7 sm:p-8">
              <span className="font-display text-sm text-signal tabular-nums">
                Step {i + 1}
              </span>
              <h3 className="mt-3 text-xl font-medium text-fg">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-fg-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <SolutionsSection />
      <FinderSection />
      <FinalCta />
    </>
  );
}
