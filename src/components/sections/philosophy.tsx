import { Container } from "@/components/ui/container";
import { principles } from "@/content/expertise";

export function Philosophy() {
  return (
    <section
      aria-labelledby="philosophy-title"
      className="relative border-y border-line bg-ink-900/40 py-20 sm:py-28"
    >
      <Container className="grid gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2
            id="philosophy-title"
            className="text-headline font-semibold text-fg"
          >
            Good Engineering Starts With Understanding the Problem.
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-fg-muted">
            Plenty of developers can connect an AI API. The harder work is
            understanding the business well enough to know where AI belongs,
            where it doesn&apos;t, and what has to be true for people to rely on
            it.
          </p>
        </div>
        <ul className="space-y-px overflow-hidden rounded-2xl border border-line bg-line">
          {principles.map((p) => (
            <li
              key={p.title}
              className="grid grid-cols-[1.5rem_1fr] gap-4 bg-ink-950 p-7 sm:p-8"
            >
              <span aria-hidden="true" className="mt-3.5 h-px w-4 bg-signal" />
              <div>
                <h3 className="text-xl font-medium text-fg">{p.title}</h3>
                <p className="mt-2.5 leading-relaxed text-fg-muted">{p.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
