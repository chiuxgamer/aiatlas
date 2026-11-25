"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";
import { useEffect, useRef } from "react";

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

export function SiteAnalytics({ id }: { id: string }) {
  const pathname = usePathname();
  const previousPage = useRef<string | null>(null);

  useEffect(() => {
    if (Reflect.get(window, `ga-disable-${id}`)) return;
    const page = window.location.origin + pathname;
    if (previousPage.current === page) return;

    function gtag(...command: unknown[]): void;
    function gtag() {
      // eslint-disable-next-line prefer-rest-params -- The Google tag uses the Arguments object for commands.
      (window.dataLayer ??= []).push(arguments);
    }

    const referrer = previousPage.current ?? (document.referrer ? new URL(document.referrer).origin : "");
    const fields = { page_location: page, page_referrer: referrer, page_title: document.title };
    if (!previousPage.current) {
      gtag("consent", "default", {
        analytics_storage: "granted",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      });
      gtag("js", new Date());
      gtag("set", fields);
      gtag("config", id, {
        send_page_view: false,
        cookie_domain: location.hostname,
        cookie_expires: 365 * 24 * 60 * 60,
        cookie_update: false,
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
      });
    } else {
      gtag("set", fields);
    }

    gtag("event", "page_view", fields);
    previousPage.current = page;
  }, [id, pathname]);

  return <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} />;
}
