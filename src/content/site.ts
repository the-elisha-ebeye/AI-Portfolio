export const site = {
  name: "Elisha Ebeye",
  role: "AI Engineer & Business Automation Specialist",
  identifier: ["AI Engineer", "AI Agents", "Business Automation"],
  headline: "Engineering Intelligent Solutions for Business.",
  intro:
    "I build AI agents, intelligent automation systems, and custom AI applications that transform how businesses work, serve customers, and grow.",
  philosophy:
    "Turning business problems into intelligent AI-powered solutions.",
  description:
    "Elisha Ebeye is an independent AI Engineer who designs and builds AI agents, business process automation, and custom AI applications for businesses that want to operate smarter and scale efficiently.",
  email: "elishaebeye@gmail.com",
  github: "https://github.com/the-elisha-ebeye",
  linkedin: "https://www.linkedin.com/in/the-elisha-ebeye/",
  keywords: [
    "AI Engineer",
    "AI Automation Specialist",
    "AI agents development",
    "business process automation",
    "custom AI solutions",
    "AI engineering services",
    "AI solutions for businesses",
  ],
} as const;

/** Public origin, configurable per deployment. No trailing slash. */
export function siteUrl(): string {
  const raw = process.env.SITE_URL ?? "https://elishaebeye.vercel.app";
  return raw.replace(/\/+$/, "");
}

export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];
