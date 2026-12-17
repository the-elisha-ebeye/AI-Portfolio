import { ArrowUpRight } from "lucide-react";
import { ButtonLink, ExternalButton } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { BrandMark } from "@/components/ui/brand-mark";
import { site } from "@/content/site";

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="py-20 sm:py-28">
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-line-strong bg-ink-900 px-6 py-16 sm:px-14 sm:py-20">
          <div
            aria-hidden="true"
            className="blueprint pointer-events-none absolute inset-0 opacity-70"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -bottom-40 size-[480px] rounded-full bg-[radial-gradient(closest-side,rgba(47,111,235,0.25),transparent)]"
          />
          <BrandMark className="pointer-events-none absolute top-10 right-10 hidden size-40 text-line-strong/60 lg:block" />
          <div className="relative max-w-2xl">
            <h2 id="cta-title" className="text-headline font-semibold text-fg">
              Let&apos;s Build Something Intelligent.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-fg-muted">
              Have a business challenge that could benefit from AI? Let&apos;s
              explore how an intelligent solution can help.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact">Start a Conversation</ButtonLink>
              <ExternalButton href={site.linkedin}>
                Connect on LinkedIn{" "}
                <ArrowUpRight className="size-4" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </ExternalButton>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
