import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { StatusBadge } from "@/components/ui/status-badge";
import { TagList } from "@/components/ui/tag-list";
import { ProjectVisual } from "@/components/visuals/project-visual";
import type { Project } from "@/content/projects";

export function ProjectCard({
  project,
  featured = false,
}: {
  project: Project;
  featured?: boolean;
}) {
  const href = `/projects/${project.slug}`;
  return (
    <article
      className={`group relative grid overflow-hidden rounded-2xl border border-line bg-ink-900/60 transition-colors duration-300 hover:border-line-strong ${
        featured ? "lg:grid-cols-[1.15fr_1fr]" : ""
      }`}
    >
      <ProjectVisual
        visual={project.visual}
        className={`border-line ${featured ? "border-b lg:order-2 lg:border-b-0 lg:border-l" : "border-b"}`}
      />
      <div
        className={`flex flex-col p-7 sm:p-9 ${featured ? "lg:justify-center lg:p-12" : ""}`}
      >
        <div className="flex flex-wrap items-center gap-3">
          <StatusBadge status={project.status} />
          <span className="text-xs text-fg-subtle">{project.kind}</span>
        </div>
        <h3
          className={`mt-5 font-semibold text-fg ${featured ? "text-3xl sm:text-4xl" : "text-2xl"}`}
        >
          <Link
            href={href}
            className="after:absolute after:inset-0 focus-visible:outline-none"
          >
            {project.name}
          </Link>
        </h3>
        <p className="mt-2 text-signal-soft">{project.tagline}</p>
        <p className="mt-4 leading-relaxed text-fg-muted">{project.summary}</p>
        <div className="mt-6">
          <TagList
            items={project.stack.slice(0, featured ? 6 : 5)}
            label={`${project.name} technologies`}
          />
        </div>
        <span className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-fg transition-colors group-hover:text-signal-soft">
          Explore case study
          <ArrowUpRight
            className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 ring-2 ring-signal group-has-[a:focus-visible]:opacity-100"
      />
    </article>
  );
}
