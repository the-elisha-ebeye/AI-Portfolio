import { Section } from "@/components/ui/section";
import { OpportunityFinder } from "@/components/interactive/opportunity-finder";

export function FinderSection() {
  return (
    <Section
      id="opportunity-finder"
      title="Where Could AI Help Your Business?"
      intro={
        <p>
          Three quick questions to find a sensible first AI project for your
          business, and how to measure whether it worked.
        </p>
      }
    >
      <OpportunityFinder />
    </Section>
  );
}
