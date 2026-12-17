import { Section } from "@/components/ui/section";
import { skillGroups } from "@/content/expertise";

export function Expertise({ as }: { as?: "h1" | "h2" }) {
  return (
    <Section
      id="expertise"
      as={as}
      title="Engineering Across the AI Stack."
      intro={
        <p>
          AI features are only as dependable as the software around them. These
          are the tools and practices used in the projects above, with areas
          I&apos;m currently developing listed separately.
        </p>
      }
    >
      <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
        {skillGroups.map((g) => (
          <div key={g.id} className="bg-ink-950 p-7 sm:p-9">
            <h3 className="text-xl font-medium text-fg">{g.title}</h3>
            <p className="mt-2 leading-relaxed text-fg-muted">
              {g.description}
            </p>
            <h4 className="mt-6 text-sm font-medium text-fg-muted">
              Used in my project work
            </h4>
            <ul className="mt-3 flex flex-wrap gap-2">
              {g.demonstrated.map((s) => (
                <li
                  key={s}
                  className="rounded-md border border-line-strong bg-ink-850 px-2.5 py-1 text-sm text-fg"
                >
                  {s}
                </li>
              ))}
            </ul>
            {g.developing ? (
              <>
                <h4 className="mt-6 text-sm font-medium text-fg-muted">
                  Currently developing
                </h4>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {g.developing.map((s) => (
                    <li
                      key={s}
                      className="rounded-md border border-dashed border-line-strong px-2.5 py-1 text-sm text-fg-muted"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
          </div>
        ))}
      </div>
    </Section>
  );
}
