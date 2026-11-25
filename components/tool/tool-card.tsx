import Link from "next/link";
import { ToolLogo } from "./tool-logo";
import type { Tool } from "@/data/tools";

export type ToolCardData = Pick<Tool, "slug" | "name" | "category" | "tagline" | "logo">;

export function ToolCard({ tool, headingLevel = 2 }: { tool: ToolCardData; headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <Link href={`/herramienta/${tool.slug}`} className="flex h-full min-w-0 items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 hover:border-violet-400">
      <ToolLogo logo={tool.logo} slug={tool.slug} size="md" />
      <div className="min-w-0">
        <p className="text-xs text-violet-300">{tool.category}</p>
        <Heading className="mt-1 wrap-break-word text-lg font-semibold">{tool.name}</Heading>
        <p className="mt-1 text-sm text-zinc-300">{tool.tagline}</p>
      </div>
    </Link>
  );
}
