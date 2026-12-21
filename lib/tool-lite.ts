import { toolReviews } from "@/data/tool-reviews";
import { tools } from "@/data/tools";
import { planPresets } from "@/data/subscription-plans";
import { toolProfiles } from "@/data/tool-profiles";
import { usdToEur } from "@/data/fx";
import type { CompareTool } from "@/components/resources/tool-comparator";

export const liteTools: CompareTool[] = tools
  .map((tool) => {
    const review = toolReviews[tool.slug];
    const profile = toolProfiles[tool.slug];
    const plans = planPresets.filter((plan) => plan.slug === tool.slug && plan.monthly > 0);
    const eur = (plan: (typeof plans)[number]) => (plan.currency === "USD" ? usdToEur(plan.monthly) : plan.monthly);
    const money = (plan: (typeof plans)[number]) => `${plan.plan}: ${new Intl.NumberFormat("es-ES", { style: "currency", currency: plan.currency }).format(plan.monthly)}/mes`;
    return {
      slug: tool.slug, name: tool.name, category: tool.category, tagline: tool.tagline, pricing: tool.pricing,
      bestFor: tool.bestFor ?? [], useCases: tool.useCases, description: tool.description,
      verifiedFree: review?.access === "free", freeNote: review?.note, freeSource: review?.source, checked: review?.checked,
      lowestPaidEur: plans.length ? Math.min(...plans.map(eur)) : undefined,
      priceLine: plans.length ? plans.slice(0, 4).map(money).join("; ") : undefined,
      spanish: profile?.spanish, commercial: profile?.commercial[0], privacy: profile?.privacy[0],
      company: tool.company, platforms: tool.platforms, api: tool.api,
    };
  })
  .sort((a, b) => a.name.localeCompare(b.name, "es"));
