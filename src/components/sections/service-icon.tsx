import {
  AppWindow,
  Bot,
  Headset,
  Plug,
  TrendingUp,
  Workflow,
} from "lucide-react";
import type { ServiceIcon as IconName } from "@/content/services";

const icons = {
  bot: Bot,
  workflow: Workflow,
  headset: Headset,
  trending: TrendingUp,
  app: AppWindow,
  plug: Plug,
} satisfies Record<IconName, unknown>;

export function ServiceIcon({
  name,
  className,
}: {
  name: IconName;
  className?: string;
}) {
  const Icon = icons[name];
  return <Icon className={className} aria-hidden="true" strokeWidth={1.6} />;
}
