import { PageHeader } from "@/components/page-header";
import { ArticleCard } from "@/components/sections/article-card";
import { FinalCta } from "@/components/sections/final-cta";
import { Container } from "@/components/ui/container";
import { articles } from "@/content/insights";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Insights on AI Agents and Business Automation",
  description:
    "Practical articles on what AI agents can do for businesses, which processes to automate, and how to find AI opportunities worth pursuing.",
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <>
      <PageHeader
        title="Insights"
        intro={
          <p>
            Practical, hype-free writing for business owners and teams
            considering AI: what works today, where people should stay in
            control, and how to start.
          </p>
        }
      />
      <Container className="py-16 sm:py-24">
        <h2 className="sr-only">Articles</h2>
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <li key={a.slug}>
              <ArticleCard article={a} />
            </li>
          ))}
        </ul>
      </Container>
      <FinalCta />
    </>
  );
}
