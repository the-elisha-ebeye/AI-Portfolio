import { Section } from "@/components/ui/section";
import { SolutionsExplorer } from "@/components/interactive/solutions-explorer";

export function SolutionsSection() {
  return (
    <Section
      id="solutions"
      title="Practical AI Solutions for Real Business Needs."
      intro={
        <p>
          Choose an area of your business to see a typical challenge, how an
          AI-powered system could approach it, and what changes day to day.
        </p>
      }
    >
      <SolutionsExplorer />
    </Section>
  );
}
