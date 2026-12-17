import { AboutIntro } from "@/components/sections/about-intro";
import { Expertise } from "@/components/sections/expertise";
import { FinalCta } from "@/components/sections/final-cta";
import { FinderSection } from "@/components/sections/finder-section";
import { FocusStrip } from "@/components/sections/focus-strip";
import { Hero } from "@/components/sections/hero";
import { InsightsPreview } from "@/components/sections/insights-preview";
import { Philosophy } from "@/components/sections/philosophy";
import { Problems } from "@/components/sections/problems";
import { ProjectsShowcase } from "@/components/sections/projects-showcase";
import { ServicesGrid } from "@/components/sections/services-grid";
import { SolutionsSection } from "@/components/sections/solutions-section";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FocusStrip />
      <Problems />
      <ServicesGrid />
      <SolutionsSection />
      <ProjectsShowcase />
      <Expertise />
      <Philosophy />
      <AboutIntro />
      <FinderSection />
      <InsightsPreview />
      <FinalCta />
    </>
  );
}
