import { marked } from "marked";
import { createHash } from "node:crypto";
import { mkdir, rm, cp, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
const root = new URL("../", import.meta.url);
const out = new URL("dist/", root);
const content = JSON.parse(
  await readFile(new URL("src/content/landing.json", root), "utf8"),
);
if (
  content.language !== "en" ||
  content.trial?.dishes !== 5 ||
  content.trial?.recurring !== false
)
  throw new Error("Invalid product content");
const escape = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        char
      ],
  );
// A changed file gets a new address, so browsers never pair a new page with a stored older stylesheet.
const versioned = async (name) =>
  `/${name}?v=${createHash("sha256").update(await readFile(new URL(`src/${name}`, root))).digest("hex").slice(0, 10)}`;
const template = (await readFile(new URL("src/index.html", root), "utf8"))
  .replace('href="/styles.css"', `href="${await versioned("styles.css")}"`)
  .replace('src="/site.js"', `src="${await versioned("site.js")}"`);
const faq = content.faq
  .map(
    ({ q, a }) =>
      `<details><summary>${escape(q)}</summary><p>${escape(a)}</p></details>`,
  )
  .join("\n");
const expectedPlans = [
  { name: "Standard", price: 6.99, quota: 100, period: "month" },
  { name: "Standard Yearly", price: 39.99, quota: 100, period: "year" },
  { name: "Plus", price: 14.99, quota: 300, period: "month" },
];
if (content.plans.items.length !== expectedPlans.length) throw new Error("Expected three launch plans");
const standardPlan = content.plans.items[0];
const plans = content.plans.items.map((plan, index) => {
  const expected = expectedPlans[index];
  if (plan.publicName !== expected.name || plan.price !== expected.price ||
      plan.monthlyDishAllowance !== expected.quota || plan.currency !== "USD" ||
      plan.billingPeriod !== expected.period || plan.detailEntitlements !== "basic" ||
      JSON.stringify(plan.features) !== JSON.stringify(standardPlan.features)) {
    throw new Error("Plan does not match the approved launch offer");
  }
  // Like the app: the yearly plan names its saving on twelve Standard months, Plus its extra dishes.
  const isYearly = plan.billingPeriod === "year";
  const tag = isYearly
    ? `Save ${Math.floor((1 - plan.price / (standardPlan.price * 12)) * 100)}%`
    : plan.monthlyDishAllowance > standardPlan.monthlyDishAllowance
      ? `${plan.monthlyDishAllowance / standardPlan.monthlyDishAllowance}× dishes` : "";
  // Side by side like the app's plans: the tab on top, the name, the price and its period, then the dishes.
  return `<article class="plan-card${isYearly ? " plan-card-featured" : ""}${tag ? "" : " plan-card-plain"}">
    ${tag ? `<p class="plan-tag">${escape(tag)}</p>` : ""}
    <h3>${escape(isYearly ? "Yearly" : plan.publicName)}</h3>
    <p class="plan-price"><strong>$${escape(plan.price.toFixed(2))}</strong> <span>/ ${escape(plan.billingPeriod)}</span></p>
    <p class="plan-allowance">${escape(plan.monthlyDishAllowance)} dishes a month</p>
  </article>`;
}).join("\n");
const sharedFeatures = `<div class="plan-shared"><h3>${escape(content.plans.sharedTitle)}</h3><p>${escape(content.plans.sharedBody)}</p><ul>${content.plans.items[0].features.map(({ title, body }) => `<li><strong>${escape(title)}</strong><span>${escape(body)}</span></li>`).join("")}</ul></div>`;

const stories = content.stories;
if (stories.templates.map(({ id }) => id).join(",") !== "terracotta,cozy,instant,diary") {
  throw new Error("Expected the four approved story templates");
}
const storySection = `<section class="story-section section" id="share-your-discoveries" aria-labelledby="story-title">
  <div class="wrap">
    <h2 id="story-title">${escape(stories.title)}</h2>
    <p class="story-intro">${escape(stories.body)}</p>
  </div>
  <ul class="story-cards wrap" aria-label="${escape(stories.galleryLabel)}" tabindex="0">${stories.templates.map(({ id, label, alt }) => `<li class="story-card"><a href="/screens/story/${escape(id)}-720.webp" aria-label="Open full-size ${escape(label)} story example"><img src="/screens/story/${escape(id)}-720.webp" width="720" height="1280" alt="${escape(alt)}" loading="lazy"><span>${escape(label)}</span></a></li>`).join("")}</ul>
  <p class="story-preview-note wrap">${escape(stories.previewNote)} <a href="/credits/">Photo credits</a></p>
</section>`;

const appStoreUrl = new URL(content.appStoreUrl);
if (appStoreUrl.protocol !== "https:" || appStoreUrl.hostname !== "apps.apple.com" || !appStoreUrl.pathname.endsWith("/id6825001762")) throw new Error("Invalid Visual Plate App Store URL");
const origin = content.productionOrigin;
if (origin !== "https://visualplate.app") throw new Error("Canonical URLs must use the production origin");
const seo = content.seo;
const ogImage = `${origin}/brand/og-image.png`;
const appStoreId = appStoreUrl.pathname.match(/id(\d+)$/)[1];
// Search and share metadata; canonical URLs always point at the production domain, never a preview alias.
const seoHead = ({ title, description, path, structuredData = null }) => {
  if (!title || !description || description.length > 170) throw new Error(`Missing or overlong SEO metadata: ${path}`);
  const url = `${origin}${path}`;
  const tags = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    `<link rel="canonical" href="${escape(url)}" />`,
    `<meta name="apple-itunes-app" content="app-id=${appStoreId}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Visual Plate" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:url" content="${escape(url)}" />`,
    `<meta property="og:image" content="${ogImage}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escape(seo.imageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ];
  if (structuredData) tags.push(`<script type="application/ld+json">${JSON.stringify(structuredData).replace(/</g, "\\u003c")}</script>`);
  return tags.join("\n    ");
};
// No ratings or reviews: structured data describes only verifiable facts.
const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", name: "Visual Plate", alternateName: seo.appStoreName, url: `${origin}/` },
    {
      "@type": "MobileApplication",
      name: seo.appStoreName,
      operatingSystem: "iOS 18.0 or later",
      applicationCategory: "TravelApplication",
      description: seo.home.description,
      url: `${origin}/`,
      installUrl: appStoreUrl.href,
      image: `${origin}/brand/app-icon.png`,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    },
  ],
};
const shell = template.replace("{{STORIES}}", storySection).replace("{{FAQ}}", faq).replace("{{PLANS}}", plans).replace("{{PLAN_TITLE}}", escape(content.plans.title)).replace("{{PLAN_BODY}}", escape(content.plans.body)).replace("{{PLAN_COUNT}}", escape(content.plans.countNote)).replace("{{PLAN_NOTE}}", escape(content.plans.releaseNote)).replace("{{SHARED_FEATURES}}", sharedFeatures).replaceAll("{{APP_STORE_URL}}", escape(appStoreUrl.href));
const home = shell.replace("{{SEO_HEAD}}", seoHead({ ...seo.home, path: "/", structuredData: homeStructuredData }));
if (home.includes("{{")) throw new Error("Unresolved template token");
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
await cp(new URL("public/", root), out, { recursive: true });
// Contact-only revision: preserve the exact document shown during consent.
for (const version of ["2026-10-24-domain", "2026-12-03", "2026-12-04-analytics", "2026-12-15", "2026-12-20", "2026-12-26", "2026-12-28"]) {
  const hashes = JSON.parse(await readFile(new URL(`src/legal/${version}/sha256.json`, root), "utf8"));
  for (const [slug, expectedHash] of Object.entries(hashes)) {
    const bytes = await readFile(new URL(`public/legal/${version}/${slug}/index.html`, root));
    if (createHash("sha256").update(bytes).digest("hex") !== expectedHash) throw new Error(`Immutable notice changed: ${version}/${slug}`);
  }
}
await cp(new URL("src/styles.css", root), new URL("styles.css", out));
await cp(new URL("src/site.js", root), new URL("site.js", out));
await cp(new URL("src/web-analytics.js", root), new URL("web-analytics.js", out));
await mkdir(new URL("vendor/", out), { recursive: true });
await cp(new URL("node_modules/@vercel/analytics/dist/index.mjs", root), new URL("vendor/vercel-analytics.mjs", out));
await writeFile(new URL("web-analytics-config.mjs", out), `export default ${JSON.stringify(process.env.VERCEL_OBSERVABILITY_CLIENT_CONFIG || null)};\n`);
await writeFile(new URL("index.html", out), home);
const supportSections = content.support.sections.map(({ id, title, paragraphs = [], steps = [], links = [] }) =>
  `<section aria-labelledby="${escape(id)}"><h2 id="${escape(id)}">${escape(title)}</h2>${steps.length ? `<ol>${steps.map(step => `<li>${escape(step)}</li>`).join("")}</ol>` : ""}${paragraphs.map(paragraph => `<p>${escape(paragraph)}</p>`).join("")}${links.length ? `<ul>${links.map(({ label, href }) => `<li><a href="${escape(href)}">${escape(label)}</a></li>`).join("")}</ul>` : ""}</section>`
).join("\n");
const support = `<p>${escape(content.support.body)}</p><p><a href="mailto:${escape(content.support.email)}">${escape(content.support.email)}</a></p><ul>${content.support.topics.map((topic) => `<li>${escape(topic)}</li>`).join("")}</ul>${supportSections}`;
const legalVersion = "2026-10-21";
const privacyVersion = "2026-10-23-email";
const privacyHashes = JSON.parse(await readFile(new URL(`src/legal/${privacyVersion}/sha256.json`, root), "utf8"));
const pinnedLegalHashes = JSON.parse(await readFile(new URL(`src/legal/${legalVersion}/sha256.json`, root), "utf8"));
// Each current document keeps its own version; only a changed text gets a new one.
const currentLegalVersions = { terms: "2026-12-15", privacy: "2026-12-29", "photo-improvement": "2026-12-03", "ai-processing": "2026-12-26", "terms-privacy": "2026-12-29" };
const currentLegalSlugs = Object.keys(currentLegalVersions);
const currentLegalHashes = {};
for (const [slug, version] of Object.entries(currentLegalVersions)) {
  currentLegalHashes[`legal/${version}/${slug}`] = JSON.parse(await readFile(new URL(`src/legal/${version}/sha256.json`, root), "utf8"))[slug];
}
const legalTitles = { terms: "Terms of Use", privacy: "Privacy Policy", analytics: "Analytics Notice", "photo-improvement": "Photo Improvement Notice", "ai-processing": "AI Processing Notice" };
const accountRequirement = "A Visual Plate account is required to purchase, restore and use a subscription.";
const routes = [["support", "How can we help?", `${support}<p>${accountRequirement} Your Apple Account handles payment; it does not replace your Visual Plate account.</p>`]];
const legalBodies = {};
for (const [slug, title] of Object.entries(legalTitles)) {
  const markdown = await readFile(new URL(`src/legal/${slug === "privacy" ? privacyVersion : legalVersion}/${slug}.md`, root), "utf8");
  if (!markdown.includes(slug === "privacy" ? "Effective: 23 October 2026" : "Effective: 21 October 2026") || /release-candidate|\[BEFORE PUBLICATION\]/.test(markdown)) throw new Error(`Unreleased legal document: ${slug}`);
  const body = marked.parse(markdown.replace(/^# .*\n/, ""));
  legalBodies[slug] = body;
}
const combinedLegalBody = (bodies) => `<h2>Terms of Use</h2>${bodies.terms}<hr><h2>Privacy Policy</h2>${bodies.privacy}`;
for (const [slug, body] of Object.entries({ ...legalBodies, "terms-privacy": combinedLegalBody(legalBodies) })) {
  routes.push([`legal/${["privacy", "terms-privacy"].includes(slug) ? privacyVersion : legalVersion}/${slug}`, legalTitles[slug] ?? "Terms of Use and Privacy Policy", body]);
}
const currentLegalBodies = {};
for (const slug of currentLegalSlugs.filter(slug => slug !== "terms-privacy")) {
  const version = currentLegalVersions[slug];
  const markdown = await readFile(new URL(`src/legal/${version}/${slug}.md`, root), "utf8");
  if (!markdown.includes(`Version: ${version}. Effective upon publication;`) || /release-candidate|\[BEFORE PUBLICATION\]|DRAFT|<!--/.test(markdown)) throw new Error(`Unreleased current legal document: ${slug}`);
  currentLegalBodies[slug] = marked.parse(markdown.replace(/^# .*\n/, ""));
}
// The Terms keep their own version, so their links to the other documents are brought up to date here.
currentLegalBodies["terms-privacy"] = combinedLegalBody(currentLegalBodies)
  .replace(/\/legal\/[^/"]+\/(terms|privacy|photo-improvement|ai-processing)\//g, (_, slug) => `/legal/${currentLegalVersions[slug]}/${slug}/`);
for (const [slug, body] of Object.entries(currentLegalBodies)) {
  const title = legalTitles[slug] ?? "Terms of Use and Privacy Policy";
  routes.push([slug, title, body], [`legal/${currentLegalVersions[slug]}/${slug}`, title, body]);
}
// The current analytics notice exists only as the pinned page the app records consent to, so its text is read from there.
const analyticsVersion = "2026-12-04";
const analyticsPage = await readFile(new URL(`public/legal/${analyticsVersion}-analytics/analytics/index.html`, root), "utf8");
const analyticsBody = analyticsPage.match(/<main>\s*<h1>Analytics Notice<\/h1>([\s\S]*?)<\/main>/)?.[1];
if (!analyticsBody?.includes(`Version: ${analyticsVersion}.`)) throw new Error("Current analytics notice not found");
routes.push(["analytics", legalTitles.analytics, analyticsBody]);
const photoCredits = JSON.parse(await readFile(new URL("src/content/photo-credits.json", root), "utf8"));
const creditBody = `<p>These photos illustrate Visual Plate’s app screens and story templates. They are sample photos, not user submissions. App screens were captured in the simulator; they do not demonstrate a physical camera capture.</p>
  ${photoCredits.map(photo => `<section><h2>${escape(photo.dish)}</h2><p>Photo: ${escape(photo.creator === "Grueslayer" ? "Grueslayer @Wikipedia" : photo.creator)}. <a href="${escape(photo.source)}">Original photograph and source</a> · <a href="${escape(photo.license_url)}">${escape(photo.license)}</a>.</p><p>${escape(photo.usage)}</p><p>Changes by Visual Plate: ${escape(photo.changes)}</p>${photo.license.startsWith("CC BY-SA ") ? `<p>The adapted photograph is available under <a href="${escape(photo.license_url)}">${escape(photo.license)}</a>, with no additional restrictions on that licensed material.</p>` : ""}</section>`).join("\n")}
  <h2>App and device presentation</h2><p>Visual Plate interface, story graphics and branding are presented separately from the licensed photographs. Photo licenses apply to the photographs and their adaptations; they do not imply the photographers endorse Visual Plate. Device artwork is from Apple Design Resources; Apple does not sponsor or endorse this presentation. The standard iPhone outline is a simplified website illustration.</p>`;
routes.push(["credits", "Photo credits", creditBody]);
for (const [slug, title, body] of routes) {
  // Current pages use the forwarding alias; pinned consent documents retain their original bytes.
  // A newer current page explains the practice; it does not replace the notice the app recorded consent to.
  const websiteAnalyticsNotice = `<h2>Website analytics</h2><p>Our website uses Vercel Web Analytics to measure visits and page views in aggregate, including referral sources, approximate location, and browser and device information. It does not use analytics cookies or advertising identifiers, and we do not send account details, menu photos or menu text. We remove query strings and fragments from page URLs before sending page views. This website measurement is separate from optional analytics in the iPhone app. Vercel processes network information to provide this service. See <a href="https://vercel.com/docs/analytics/privacy-policy">Vercel Web Analytics privacy information</a>.</p>`;
  const pageSeo = slug.startsWith("legal/") ? null : seo.pages[slug];
  if (!slug.startsWith("legal/") && !pageSeo) throw new Error(`Missing SEO metadata: ${slug}`);
  const page = slug.startsWith("legal/") ? "" : shell
    .replace(
      "{{SEO_HEAD}}",
      seoHead({ title: `${pageSeo.title ?? title} | Visual Plate`, description: pageSeo.description, path: `/${slug}/` }),
    )
    .replace(
      /<main id="main">[\s\S]*?<\/main>/,
      `<main id="main" class="legal-main wrap"><p class="eyebrow">VISUAL PLATE</p><h1>${escape(title)}</h1>${slug === "analytics" ? websiteAnalyticsNotice : ""}${body.replaceAll("visualplate800@gmail.com", content.support.email).replace(/\/legal\/2026-1[02]-[^/"]+\/(terms|privacy|photo-improvement|ai-processing)\//g, "/$1/")}<a class="back-link" href="/">← Back to Visual Plate</a></main>`,
    );
  // Stable consent shell: subsequent landing-page changes must not alter its hash.
  const immutablePage = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escape(title)} — Visual Plate</title><style>body{font:17px/1.65 system-ui,sans-serif;color:#242424;max-width:780px;margin:auto;padding:28px 20px}h1,h2{line-height:1.25}table{border-collapse:collapse;width:100%;font-size:15px}td,th{border:1px solid #ddd;padding:10px;text-align:left;vertical-align:top}a{color:#a13224;overflow-wrap:anywhere}@media(max-width:540px){table{display:block;overflow-x:auto}}</style></head><body><main><h1>${escape(title)}</h1>${body}</main></body></html>\n`;
  if (slug.startsWith("legal/") && createHash("sha256").update(immutablePage).digest("hex") !== (currentLegalHashes[slug] ?? (slug.startsWith(`legal/${privacyVersion}/`) ? privacyHashes : pinnedLegalHashes)[slug.split("/").at(-1)])) throw new Error(`Immutable consent content changed: ${slug}; publish a new version instead`);
  await mkdir(new URL(`${slug}/`, out), { recursive: true });
  await writeFile(
    new URL(`${slug}/index.html`, out),
    slug.startsWith('legal/') ? immutablePage : page.replaceAll('href="#', 'href="/#'),
  );
}
await writeFile(
  new URL("404.html", out),
  '<!doctype html><html lang="en"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page not found | Visual Plate</title><h1>Page not found</h1><a href="/">Back to Visual Plate</a></html>',
);
await writeFile(new URL("robots.txt", out), `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);
// Canonical, indexable pages only: versioned legal snapshots and the combined page stay out.
const sitemapPaths = ["/", ...["support", "terms", "privacy", "analytics", "photo-improvement", "ai-processing", "credits"].map(slug => `/${slug}/`)];
for (const path of sitemapPaths) {
  if (path !== "/" && !routes.some(([slug]) => `/${slug}/` === path)) throw new Error(`Sitemap path has no page: ${path}`);
}
await writeFile(
  new URL("sitemap.xml", out),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapPaths.map(path => `  <url><loc>${origin}${path}</loc></url>`).join("\n")}\n</urlset>\n`,
);
console.log(`Responsive design preview built: ${fileURLToPath(out)}`);
