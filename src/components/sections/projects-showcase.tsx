import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { projects } from "@/content/projects";
import { ProjectCard } from "./project-card";

export function ProjectsShowcase() {
  const [featured, ...rest] = projects;
  return (
    <Section
      id="work"
      title="Selected Work"
      intro={
        <p>
          Real systems built for real operational problems: an AI sales and
          marketing platform, a property management system, and a disciplined
          trading research project. Every capability described is implemented;
          work in progress is labelled.
        </p>
      }
      aside={
        <ButtonLink href="/projects" variant="secondary">
          All projects
        </ButtonLink>
      }
    >
      <div className="grid gap-6">
        <ProjectCard project={featured} featured />
        <div className="grid gap-6 md:grid-cols-2">
          {rest.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </div>
    </Section>
  );
}
