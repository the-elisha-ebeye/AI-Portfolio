import { ArrowLeft, ArrowRight, Info } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { FinalCta } from "@/components/sections/final-cta";
import { Container } from "@/components/ui/container";
import { StatusBadge } from "@/components/ui/status-badge";
import { TagList } from "@/components/ui/tag-list";
import { ProjectVisual } from "@/components/visuals/project-visual";
import { getProject, projects, type CaseSection } from "@/content/projects";
import { site, siteUrl } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({
    title: `${project.name}: ${project.tagline}`,
    description: project.summary,
    path: `/projects/${project.slug}`,
    type: "article",
  });
}

function CaseList({ section }: { section: CaseSection }) {
  return (
    <section aria-labelledby={`${section.title}-h`} className="mt-16">
      <h2
        id={`${section.title}-h`}
        className="text-2xl font-semibold text-fg sm:text-3xl"
      >
        {section.title}
      </h2>
      <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
        {section.items.map((item) => (
          <div key={item.name} className="bg-ink-950 p-6 sm:p-7">
            <dt className="font-medium text-fg">{item.name}</dt>
            <dd className="mt-2 leading-relaxed text-fg-muted">
              {item.detail}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <article>
        <header className="relative overflow-hidden border-b border-line">
          <div
            aria-hidden="true"
            className="blueprint pointer-events-none absolute inset-0"
          />
          <Container className="relative pt-10 pb-14 sm:pt-14 sm:pb-20">
            <Link
              href="/projects"
              className="inline-flex min-h-11 items-center gap-2 text-sm text-fg-muted hover:text-fg"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              All projects
            </Link>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <StatusBadge status={project.status} />
              <span className="text-sm text-fg-subtle">{project.kind}</span>
            </div>
            <h1 className="mt-6 max-w-4xl text-display font-semibold text-fg">
              {project.name}
            </h1>
            <p className="mt-4 text-xl text-signal-soft">{project.tagline}</p>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-fg-muted">
              {project.summary}
            </p>
          </Container>
        </header>

        <Container className="py-14 sm:py-20">
          <ProjectVisual
            visual={project.visual}
            className="rounded-2xl border border-line"
          />
          {project.note ? (
            <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-fg-subtle">
              <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              {project.note}
            </p>
          ) : null}

          <div className="mt-16 grid gap-14 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
            <div>
              <section aria-labelledby="problem-h">
                <h2
                  id="problem-h"
                  className="text-2xl font-semibold text-fg sm:text-3xl"
                >
                  The business problem
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-fg-muted">
                  {project.problem}
                </p>
              </section>
              <section aria-labelledby="approach-h" className="mt-14">
                <h2
                  id="approach-h"
                  className="text-2xl font-semibold text-fg sm:text-3xl"
                >
                  The engineering approach
                </h2>
                <div className="mt-5 space-y-5 text-lg leading-relaxed text-fg-muted">
                  {project.approach.map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                </div>
              </section>
            </div>
            <aside className="space-y-8 lg:pt-2">
              <div className="rounded-2xl border border-line bg-ink-900/60 p-6">
                <h2 className="text-sm font-medium text-fg">Technology</h2>
                <div className="mt-4">
                  <TagList
                    items={project.stack}
                    label={`${project.name} technologies`}
                  />
                </div>
              </div>
              <div className="rounded-2xl border border-line bg-ink-900/60 p-6">
                <h2 className="text-sm font-medium text-fg">Business value</h2>
                <p className="mt-3 leading-relaxed text-fg-muted">
                  {project.value}
                </p>
              </div>
            </aside>
          </div>

          <CaseList section={project.capabilities} />
          <CaseList section={project.decisions} />

          {project.notBuilt.length ? (
            <section
              aria-labelledby="scope-h"
              className="mt-16 rounded-2xl border border-dashed border-line-strong p-7 sm:p-9"
            >
              <h2 id="scope-h" className="text-xl font-semibold text-fg">
                Not built yet, by design or by timeline
              </h2>
              <ul className="mt-5 space-y-2.5 text-fg-muted">
                {project.notBuilt.map((n) => (
                  <li key={n} className="flex gap-3 leading-relaxed">
                    <span
                      aria-hidden="true"
                      className="mt-3 h-px w-3 shrink-0 bg-pending"
                    />
                    {n}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <nav
            aria-label="Next project"
            className="mt-20 border-t border-line pt-10"
          >
            <Link
              href={`/projects/${next.slug}`}
              className="group inline-flex flex-col gap-2"
            >
              <span className="text-sm text-fg-subtle">Next case study</span>
              <span className="inline-flex items-center gap-3 font-display text-2xl font-medium text-fg sm:text-3xl">
                {next.name}
                <ArrowRight
                  className="size-6 text-signal transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </Link>
          </nav>
        </Container>
      </article>
      <FinalCta />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.name,
          description: project.summary,
          url: `${siteUrl()}/projects/${project.slug}`,
          creator: { "@type": "Person", name: site.name, url: siteUrl() },
          keywords: project.stack.join(", "),
        }}
      />
    </>
  );
}
