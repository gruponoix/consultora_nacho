"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

// One delegated listener for the site-wide clicks Kietel measures in GA4 (see lib/analytics.ts).
// Works the same for mouse clicks and taps on mobile. Only link text and placement are sent,
// never personal data.
const clean = (s: string | null) => (s || "").replace(/\s+/g, " ").replace("→", "").trim().slice(0, 80);
// Card-style links contain a heading plus description: report just the heading.
const linkText = (a: HTMLAnchorElement) =>
  clean(a.getAttribute("aria-label") || a.querySelector("h2, h3, h4")?.textContent || a.textContent);

const isDiagnosticCta = (a: HTMLAnchorElement, path: string) =>
  path === "/contacto" && (a.classList.contains("btn") || /diagn[oó]stico|an[aá]lisis/i.test(a.textContent || ""));

export default function AnalyticsEvents() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href") || "";
      const location = a.closest("header, .drawer") ? "header" : a.closest("footer") ? "footer" : "content";
      const path = href.startsWith("/") ? href.split(/[?#]/)[0].replace(/\/$/, "") || "/" : "";

      if (href.startsWith("mailto:")) {
        track("click_email", { cta_location: location });
      } else if (href.startsWith("tel:")) {
        track("click_telefono", { cta_location: location });
      } else if (/linkedin\.com/i.test(href)) {
        track("click_linkedin", { cta_location: location });
      } else if (path === "/servicios" || path.startsWith("/servicios/")) {
        track("click_servicios", {
          service: path.split("/")[2] || "todos",
          cta_text: linkText(a),
          cta_location: location,
        });
      } else if (isDiagnosticCta(a, path)) {
        track("click_diagnostico", { cta_text: linkText(a), cta_location: location });
      }
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
