import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";

export function PageHeader({
  title,
  intro,
  children,
}: {
  title: string;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="relative overflow-hidden border-b border-line">
      <div
        aria-hidden="true"
        className="blueprint pointer-events-none absolute inset-0"
      />
      <Container className="relative pt-16 pb-14 sm:pt-24 sm:pb-20">
        <h1 className="max-w-4xl text-display font-semibold text-fg">
          {title}
        </h1>
        {intro ? (
          <div className="mt-6 max-w-2xl text-lg leading-relaxed text-fg-muted sm:text-xl">
            {intro}
          </div>
        ) : null}
        {children}
      </Container>
    </div>
  );
}
