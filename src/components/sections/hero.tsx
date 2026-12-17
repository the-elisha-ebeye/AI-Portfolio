import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { OrchestrationVisual } from "@/components/visuals/orchestration-visual";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="blueprint pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[620px] w-[720px] rounded-full bg-[radial-gradient(closest-side,rgba(47,111,235,0.22),transparent)]"
      />
      <Container className="relative grid grid-cols-[minmax(0,1fr)] items-center gap-14 pt-12 pb-20 sm:pt-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-12 lg:pt-24 lg:pb-28">
        <div>
          <p className="text-[0.78rem] font-medium tracking-[0.18em] text-signal-soft">
            {site.identifier.map((item, i) => (
              <span key={item} className="inline-block whitespace-nowrap">
                {item.toUpperCase()}
                {i < site.identifier.length - 1 ? (
                  <span aria-hidden="true" className="mx-2 text-line-strong">
                    |
                  </span>
                ) : null}
              </span>
            ))}
          </p>
          <h1
            id="hero-title"
            className="mt-6 text-display font-semibold text-fg"
          >
            Engineering Intelligent Solutions for Business.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-fg-muted sm:text-xl">
            {site.intro}
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact">Discuss a Project</ButtonLink>
            <ButtonLink href="/#work" variant="secondary">
              Explore My Work
            </ButtonLink>
          </div>
          <p className="mt-10 flex items-center gap-2.5 text-sm text-fg-subtle">
            <span aria-hidden="true" className="size-2 rounded-full bg-ok" />
            Open to new client projects and AI engineering roles.
          </p>
        </div>
        <OrchestrationVisual />
      </Container>
    </section>
  );
}
