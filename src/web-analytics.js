import { inject } from "./vendor/vercel-analytics.mjs";
import config from "./web-analytics-config.mjs";

// Preview deployments and local development must not inflate visitor counts.
if (["visualplate.app", "www.visualplate.app", "visual-plate.vercel.app"].includes(location.hostname)) {
  inject({
    mode: "production",
    beforeSend(event) {
      const url = new URL(event.url);
      // This static site has no dynamic public routes. Reject unknown paths and
      // strip all query strings/fragments, including accidental tokens or emails.
      const path = url.pathname.replace(/\/$/, "") || "/";
      if (!["/", "/support", "/terms", "/privacy", "/analytics", "/photo-improvement", "/ai-processing", "/terms-privacy"].includes(path)) return null;
      url.search = "";
      url.hash = "";
      return { ...event, url: url.href };
    },
  }, config);
}
