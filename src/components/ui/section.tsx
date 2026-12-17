import type { ReactNode } from "react";
import { Container } from "./container";

type SectionProps = {
  id?: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
  /** Heading level. Pages with their own h1 use h2 (default). */
  as?: "h1" | "h2";
  aside?: ReactNode;
};

export function Section({
  id,
  title,
  intro,
  children,
  className = "",
  as = "h2",
  aside,
}: SectionProps) {
  const Heading = as;
  const headingId = id ? `${id}-title` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`py-20 sm:py-24 ${className}`}
    >
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <Heading
              id={headingId}
              className="text-headline font-semibold text-fg"
            >
              {title}
            </Heading>
            {intro ? (
              <div className="mt-5 max-w-2xl text-lg leading-relaxed text-fg-muted">
                {intro}
              </div>
            ) : null}
          </div>
          {aside ? <div className="shrink-0">{aside}</div> : null}
        </div>
        <div className="mt-12 sm:mt-16">{children}</div>
      </Container>
    </section>
  );
}
