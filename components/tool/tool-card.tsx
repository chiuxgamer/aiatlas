import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Tool } from "@/data/tools";
import { ToolLogo } from "./tool-logo";

export type ToolCardData = Pick<Tool, "slug" | "name" | "category" | "tagline"> & {
  verifiedFree?: boolean;
  pricing?: string;
};

export function ToolCard({ tool, headingLevel = 2 }: { tool: ToolCardData; headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <Link href={`/herramienta/${tool.slug}`} prefetch={false} className="group flex h-full min-w-0 items-start gap-3 rounded-xl border border-rule bg-surface p-4 hover:border-accent">
      <ToolLogo name={tool.name} size="md" />
      <div className="min-w-0 flex-1">
        <p className="text-xs text-accent">{tool.category}</p>
        <Heading className="mt-1 wrap-break-word font-display text-xl font-semibold group-hover:underline">{tool.name}</Heading>
        <p className="mt-1 text-sm text-secondary">{tool.tagline}</p>
        {tool.verifiedFree && <span className="mt-3 inline-block border border-rule px-2 py-1 text-xs font-semibold text-secondary">Plan gratuito verificado</span>}
      </div>
      <ArrowUpRight size={16} aria-hidden="true" className="shrink-0 text-accent" />
    </Link>
  );
}
