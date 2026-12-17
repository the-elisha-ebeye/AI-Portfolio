import type { Metadata } from "next";
import { site, siteUrl } from "@/content/site";
import { services } from "@/content/services";

export function pageMetadata({
  title,
  description,
  path,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      type,
      siteName: site.name,
      locale: "en_GB",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export function personJsonLd() {
  const url = siteUrl();
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${url}/#person`,
        name: site.name,
        jobTitle: site.role,
        description: site.description,
        url,
        email: `mailto:${site.email}`,
        sameAs: [site.github, site.linkedin],
        knowsAbout: [
          "Artificial intelligence engineering",
          "AI agents",
          "Business process automation",
          "Large language models",
          "Retrieval-augmented generation",
          "Next.js",
          "TypeScript",
          "PostgreSQL",
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${url}/#service`,
        name: `${site.name}, AI Engineer`,
        description: site.description,
        url,
        email: site.email,
        founder: { "@id": `${url}/#person` },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "AI engineering services",
          itemListElement: services.map((s) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: s.title,
              description: s.summary,
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${url}/#website`,
        url,
        name: site.name,
        publisher: { "@id": `${url}/#person` },
      },
    ],
  };
}
