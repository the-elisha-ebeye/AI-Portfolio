import { PageHeader } from "@/components/page-header";
import { FinalCta } from "@/components/sections/final-cta";
import { ProjectCard } from "@/components/sections/project-card";
import { Container } from "@/components/ui/container";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Projects",
  description:
    "Case studies in AI engineering and business software: HokmAI, an AI marketing and sales platform; a property management system; and a forex research system.",
  path: "/projects",
});

export default function ProjectsPage() {
  const [featured, ...rest] = projects;
  return (
    <>
      <PageHeader
        title="Systems built for real operations."
        intro={
          <p>
            Each case study describes what was actually built and the
            engineering decisions behind it. Work in progress is labelled, and
            visuals are conceptual illustrations rather than screenshots, to
            protect client and customer data.
          </p>
        }
      />
      <Container className="py-16 sm:py-24">
        <h2 className="sr-only">All projects</h2>
        <div className="grid gap-6">
          <ProjectCard project={featured} featured />
          <div className="grid gap-6 md:grid-cols-2">
            {rest.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </Container>
      <FinalCta />
    </>
  );
}
