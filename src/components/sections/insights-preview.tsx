import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { articles } from "@/content/insights";
import { ArticleCard } from "./article-card";

export function InsightsPreview() {
  return (
    <Section
      id="insights"
      title="Insights"
      intro={
        <p>
          Practical writing on AI agents, automation and finding where AI
          genuinely helps a business.
        </p>
      }
      aside={
        <ButtonLink href="/insights" variant="secondary">
          All insights
        </ButtonLink>
      }
    >
      <ul className="grid gap-5 md:grid-cols-3">
        {articles.slice(0, 3).map((a) => (
          <li key={a.slug}>
            <ArticleCard article={a} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
