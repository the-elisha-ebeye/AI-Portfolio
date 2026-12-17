import { PageHeader } from "@/components/page-header";
import { AboutIntro } from "@/components/sections/about-intro";
import { Expertise } from "@/components/sections/expertise";
import { FinalCta } from "@/components/sections/final-cta";
import { Philosophy } from "@/components/sections/philosophy";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Elisha Ebeye is an AI Engineer and software developer who builds AI agents, automation and custom AI applications around how businesses actually work.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="An engineer who starts with the business."
        intro={
          <p>
            I design and build AI agents, intelligent automation systems and
            custom AI-powered applications that help businesses operate smarter,
            improve customer experiences and scale efficiently.
          </p>
        }
      />
      <AboutIntro showMoreLink={false} />
      <Philosophy />
      <Expertise />
      <FinalCta />
    </>
  );
}
