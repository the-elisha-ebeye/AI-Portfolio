import { ArrowUpRight } from "lucide-react";
import { ButtonLink, ExternalButton } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { BrandMark } from "@/components/ui/brand-mark";
import { site } from "@/content/site";

export const aboutParagraphs = [
  "I'm Elisha Ebeye, an AI Engineer and software developer. I build intelligent systems that solve real problems for the people who use them.",
  "My work sits where software engineering, AI and business operations meet. Before writing code, I want to understand how a business actually runs: where enquiries come from, how decisions get made, what slows the team down. Then I design systems around that reality, using AI where it adds something rules alone can't.",
  "I'm most interested in AI agents, business automation and applications that help organisations work more efficiently. The projects on this site show the approach: an AI sales and marketing platform being piloted by a real business, a complete operations system for a property company, and a research system built on strict data discipline.",
  "I believe technology should do more than look impressive. It should solve the problem in front of it, create value you can measure, and keep working long after launch.",
];

export function AboutIntro({
  showMoreLink = true,
}: {
  showMoreLink?: boolean;
}) {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="py-20 sm:py-28"
    >
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <div>
          <h2 id="about-title" className="text-headline font-semibold text-fg">
            Meet the Engineer Behind the Solutions.
          </h2>
          <div className="mt-10 flex items-center gap-4 rounded-2xl border border-line bg-ink-900/60 p-5">
            <span className="flex size-14 shrink-0 items-center justify-center rounded-xl border border-line-strong bg-ink-850">
              <BrandMark className="size-8 text-signal" />
            </span>
            <div>
              <p className="font-display text-lg font-medium text-fg">
                {site.name}
              </p>
              <p className="text-sm text-fg-muted">{site.role}</p>
            </div>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-fg-subtle">
            Clients work directly with me, the engineer who understands the
            problem and builds the solution. No account managers, no hand-offs.
          </p>
        </div>
        <div>
          <div className="space-y-5 text-lg leading-relaxed text-fg-muted">
            {aboutParagraphs.map((p, i) => (
              <p
                key={i}
                className={
                  i === 0 ? "text-xl text-fg sm:text-2xl sm:leading-snug" : ""
                }
              >
                {p}
              </p>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <ExternalButton href={site.linkedin}>
              LinkedIn <ArrowUpRight className="size-4" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </ExternalButton>
            <ExternalButton href={site.github}>
              GitHub <ArrowUpRight className="size-4" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </ExternalButton>
            {showMoreLink ? (
              <ButtonLink href="/about" variant="ghost">
                More about how I work
              </ButtonLink>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
