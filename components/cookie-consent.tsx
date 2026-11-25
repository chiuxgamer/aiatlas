"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const key = "aiatlas-analytics-v1";
const changed = "aiatlas-consent";
const year = 365 * 24 * 60 * 60;

function subscribe(onChange: () => void) {
  window.addEventListener(changed, onChange);
  return () => window.removeEventListener(changed, onChange);
}

function readConsent() {
  const value = document.cookie.split("; ").find((cookie) => cookie.startsWith(`${key}=`))?.split("=")[1];
  return value === "yes" || value === "no" ? value : null;
}

export function CookieConsent({ analyticsId }: { analyticsId?: string }) {
  const consent = useSyncExternalStore(subscribe, readConsent, () => undefined);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [sessionChoice, setSessionChoice] = useState<"yes" | "no" | null>(null);
  const settingsButton = useRef<HTMLButtonElement>(null);
  const preferencesHeading = useRef<HTMLHeadingElement>(null);
  const channel = useRef<BroadcastChannel | null>(null);
  const analyticsEnabled = analyticsId && /^G-[A-Z0-9]+$/.test(analyticsId);
  const choice = consent ?? sessionChoice;
  const showBanner = settingsOpen || (analyticsEnabled && consent !== undefined && !choice);

  useEffect(() => {
    if (!analyticsEnabled) return;

    function refreshConsent() {
      if (consent === "yes" && readConsent() !== "yes") {
        Reflect.set(window, `ga-disable-${analyticsId}`, true);
        location.reload();
        return;
      }
      window.dispatchEvent(new Event(changed));
    }

    const updates = typeof BroadcastChannel === "undefined" ? null : new BroadcastChannel(changed);
    channel.current = updates;
    updates?.addEventListener("message", refreshConsent);
    window.addEventListener("focus", refreshConsent);
    window.addEventListener("pageshow", refreshConsent);
    return () => {
      updates?.close();
      channel.current = null;
      window.removeEventListener("focus", refreshConsent);
      window.removeEventListener("pageshow", refreshConsent);
    };
  }, [analyticsEnabled, analyticsId, consent]);

  useEffect(() => {
    if (settingsOpen) preferencesHeading.current?.focus();
  }, [settingsOpen]);

  function save(value: "yes" | "no") {
    const wasEnabled = choice === "yes";
    const secure = location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${key}=${value}; Path=/; Max-Age=${year}; SameSite=Lax${secure}`;
    window.dispatchEvent(new Event(changed));
    channel.current?.postMessage(value);
    // A browser that blocks cookies can still reject for this page view.
    setSessionChoice(value === "no" ? value : null);
    setSettingsOpen(false);

    if (value === "no" && wasEnabled) {
      Reflect.set(window, `ga-disable-${analyticsId}`, true);
      for (const cookie of document.cookie.split("; ")) {
        const name = cookie.split("=")[0];
        if (/^_ga(?:_|$)/.test(name)) {
          document.cookie = `${name}=; Path=/; Max-Age=0`;
          document.cookie = `${name}=; Path=/; Max-Age=0; Domain=${location.hostname}`;
          const baseDomain = location.hostname.replace(/^www\./, "");
          if (baseDomain !== location.hostname) {
            document.cookie = `${name}=; Path=/; Max-Age=0; Domain=${baseDomain}`;
          }
        }
      }
      location.reload();
    } else {
      settingsButton.current?.focus();
    }
  }

  return (
    <>
      <button
        type="button"
        ref={settingsButton}
        aria-expanded={Boolean(showBanner)}
        aria-controls="preferencias-cookies"
        className="min-h-11 text-sm text-violet-300 underline underline-offset-4"
        onClick={() => setSettingsOpen(!settingsOpen)}
      >
        Preferencias de cookies
      </button>
      <section
        id="preferencias-cookies"
        aria-labelledby="cookies-titulo"
        hidden={!showBanner}
        className="fixed inset-x-3 bottom-3 z-50 mx-auto max-h-[80vh] max-w-xl overflow-auto rounded-2xl border border-zinc-600 bg-zinc-900 p-4 shadow-xl sm:p-6"
      >
        <h2 id="cookies-titulo" ref={preferencesHeading} tabIndex={-1} className="text-lg font-semibold">Preferencias de cookies</h2>
        <p className="mt-2 text-sm text-zinc-300">
          {analyticsEnabled
            ? "Con tu permiso, Google Analytics mide cómo se usa AIAtlas. Puedes cambiar tu decisión desde el pie de página."
            : "La medición y la publicidad están desactivadas."}{" "}
          <Link href="/cookies" className="text-violet-300 underline">Política de cookies</Link>
        </p>
        {analyticsEnabled ? (
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" onClick={() => save("no")} className="min-h-11 rounded-lg border border-zinc-500 px-4 text-sm font-medium hover:bg-zinc-800">Rechazar analítica</button>
            <button type="button" onClick={() => save("yes")} className="min-h-11 rounded-lg border border-zinc-500 px-4 text-sm font-medium hover:bg-zinc-800">Aceptar analítica</button>
          </div>
        ) : (
          <button type="button" onClick={() => { setSettingsOpen(false); settingsButton.current?.focus(); }} className="mt-4 min-h-11 rounded-lg border border-zinc-500 px-4 text-sm font-medium">Cerrar</button>
        )}
      </section>
      {analyticsEnabled && consent === "yes" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${analyticsId}`} />
          <Script id="aiatlas-analytics">
            {`window.dataLayer = window.dataLayer || [];
              function gtag(){window.dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${analyticsId}', {cookie_domain: location.hostname, allow_google_signals: false, allow_ad_personalization_signals: false});`}
          </Script>
        </>
      )}
    </>
  );
}
