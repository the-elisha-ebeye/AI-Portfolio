import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-start justify-center py-24">
      <p className="font-mono text-sm text-signal-soft">404</p>
      <h1 className="mt-4 text-headline font-semibold text-fg">
        This page doesn&apos;t exist.
      </h1>
      <p className="mt-5 max-w-lg text-lg leading-relaxed text-fg-muted">
        The link may be outdated or mistyped. Head back to the homepage or
        browse the projects.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <ButtonLink href="/">Go to homepage</ButtonLink>
        <ButtonLink href="/projects" variant="secondary">
          View projects
        </ButtonLink>
      </div>
    </Container>
  );
}
