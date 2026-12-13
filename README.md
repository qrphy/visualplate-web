<p align="center">
  <img src="public/brand/app-icon.png" width="104" alt="Visual Plate app icon">
</p>

<h1 align="center">Visual Plate</h1>

<p align="center">See what’s on the menu before you order.</p>
<p align="center"><a href="https://visual-plate.vercel.app">Visit the website</a></p>

Visual Plate is an iPhone app for exploring unfamiliar dishes. Take a menu photo or choose one from your gallery to discover dish images and descriptions, then revisit opened results and save favorites in your Library.

Eligible new accounts receive a **one-time allowance for 5 dish results**. The allowance counts opened dishes, not menu photos; it is not a recurring subscription trial. Standard includes **100 dish results for US$4.99/month**; Plus includes **300 for US$9.99/month**. Both plans include the same features, including all profile characters and app icons. Allowances renew each billing period without rollover. Local App Store prices may vary. Subscriptions and purchase restoration are handled inside the iPhone app. A Visual Plate account is required to purchase, restore and use a subscription.

<p align="center">
  <img src="public/screens/results-current.webp" width="280" alt="Visual Plate menu results listing five Mexican dishes with their photos">
</p>

## What this repository contains

The public source for Visual Plate’s responsive marketing website and support and legal pages. The iPhone app and backend are maintained separately. This static website does not perform menu recognition or handle accounts or payments. Vercel Web Analytics measures aggregate page views on production domains; preview and local hosts are excluded. Page URL query strings and fragments are stripped, unknown paths are dropped, and no custom events or account identifiers are sent. Current privacy and analytics pages disclose this website measurement; pinned app consent snapshots remain unchanged.

- Menu scanning and dish discovery overview
- One-time free allowance and subscription FAQ
- App artwork and a simulator capture of the Scan screen
- Support and legal notice routes

Dish information and images are for discovery. Confirm ingredients, allergens and dietary needs directly with the restaurant.

## Local development

Requires Node.js 22+ and Python 3. Run `npm ci` to install the pinned dependencies. Text uses the visitor’s system font, and the analytics SDK module is served locally; Vercel supplies the measurement endpoint and optional build-time configuration.

```sh
npm run check
npm run build
npm run preview
```

Open http://127.0.0.1:4321 . Build output is written to `dist/`.

| Path | Contents |
| --- | --- |
| `src/content/landing.json` | English copy, FAQ and product content |
| `src/index.html`, `src/styles.css`, `src/site.js` | Responsive landing page |
| `public/brand/` | App icon and character artwork |
| `public/screens/` | App screen capture |
| `src/review/` | Earlier SVG design compositions |
| `scripts/build.mjs` | Static site build and content validation |
| `scripts/og-image.html` | Source of the share image `public/brand/og-image.png`; the render command is in the file |

Routes: `/`, `/support`, `/terms`, `/privacy`, `/analytics`, `/photo-improvement`.

## Publication status

The App Store link and App Store Connect configuration/purchase verification are pending. The approved US launch offer is reflected on the site. Legal routes display an explicit unpublished notice until final policies are approved. The build currently blocks search-engine indexing. App screenshots do not make AI requests from the website.

Brand assets come from Visual Plate’s app resources. Bundling these assets does not grant permission to reuse the Visual Plate name or artwork.

## Support

General enquiries and app support: [hello@visualplate.app](mailto:hello@visualplate.app). Please do not send passwords, payment details or sensitive photos.

### Legal documents

Published policy sources are in `src/legal/`. Versioned HTML and pinned hashes preserve the documents linked to consent records. Local review drafts are excluded from production builds. Support: support@visualplate.app.

On `visualplate.app` and `www.visualplate.app`, all published dated legal URLs (21 October, 22 October, Google sign-in and email-authentication revisions) redirect to the corresponding current policy pages, which display the domain support address. `vercel.json` limits these redirects to the custom domain: the original `visual-plate.vercel.app/legal/...` URLs used in consent records continue to serve their pinned document bytes.

### Website screen captures — 13 December 2026

The camera, results, dish detail and Library images show the 1.0.3 design. They were captured from the app on an iPhone 18 Pro simulator, with the dishes and photos of the sample menu bundled in the app; `src/content/photo-credits.json` lists every photo. The phone images are 1206 × 2622 or 804 × 1748 WebP files. The iPhone Duo image comes from the inner display of an unfolded iPhone Duo simulator, placed in Apple’s device frame. Every iPhone capture is shown inside Apple’s iPhone 18 Pro (Silver) frame: `public/brand/iphone-18-pro-silver.webp` is laid over the capture by the `.device` rules in `src/styles.css`, so captures stay plain screenshots.

### Home page layout — 14 December 2026

The opening shows the sample menu bundled in the app next to an iPhone. Touching a dish on the menu moves the scan frame to its line and opens that dish on the phone (`.hero-stage` in `src/index.html`, last block of `src/site.js`). The line positions are percentages of `public/screens/sample-menu.webp`; measure them again if that picture changes. The picture is the bundled menu without its tiled border. On arrival the frame reads the menu once from top to bottom, unless the visitor asks for reduced motion. Without JavaScript the menu and one dish stay visible and the buttons are hidden.

After the opening: three steps, four story templates, iPhone Duo, plans, questions and the download panel. The page keeps to one gray surface (`--page`), one corner radius (`--radius`), straight elements and a shared three-column grid; the steps show the phone at one size. Orange marks the scan frame and fills only the download panel. Avoid CSS `filter` on pictures: it drew a black square in WebKit.

Checked with Playwright in Chromium and WebKit: 320 to 1920 px without horizontal overflow, every dish by touch and by keyboard, reduced motion and no JavaScript. Playwright’s WebKit is not enough for layout: it showed the opening correctly while Safari squeezed its text column to nothing, because automatic grid columns took the pictures’ own width. Keep explicit column widths there and look at layout changes in Safari itself.
