import { toolReviews } from "@/data/tool-reviews";
import { tools } from "@/data/tools";
import type { CompareTool } from "@/components/resources/tool-comparator";

export const liteTools: CompareTool[] = tools
  .map((tool) => {
    const review = toolReviews[tool.slug];
    return {
      slug: tool.slug, name: tool.name, category: tool.category, tagline: tool.tagline, pricing: tool.pricing,
      bestFor: tool.bestFor ?? [], useCases: tool.useCases, description: tool.description,
      verifiedFree: review?.access === "free", freeNote: review?.note, freeSource: review?.source, checked: review?.checked,
      company: tool.company, platforms: tool.platforms, api: tool.api, pros: tool.pros, cons: tool.cons,
    };
  })
  .sort((a, b) => a.name.localeCompare(b.name, "es"));
