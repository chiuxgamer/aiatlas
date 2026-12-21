"use client";

import { trackEvent } from "@/lib/track";

export function TrackedLink({ href, slug, className, children }: { href: string; slug: string; className?: string; children: React.ReactNode }) {
  return <a href={href} className={className} onClick={() => trackEvent("outbound_official", { tool: slug })}>{children}</a>;
}
