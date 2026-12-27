<p align="center">
  <img src="public/brand/app-icon.png" width="104" alt="Visual Plate app icon">
</p>

<h1 align="center">Visual Plate</h1>

<p align="center">See what’s on the menu before you order.</p>
<p align="center"><a href="https://visualplate.app">Visit the website</a></p>

Visual Plate is an iPhone app for exploring unfamiliar dishes. Take a menu photo or choose one from your gallery to discover dish images and descriptions, then revisit opened results and save favorites in your Library.

Eligible new accounts receive a **one-time allowance for 5 dish results**. The allowance counts opened dishes, not menu photos; it is not a recurring subscription trial. Standard includes **100 dish results for US$6.99/month**; Standard Yearly includes the same **100 each month for US$39.99/year**; Plus includes **300 for US$14.99/month**. All plans include the same features, including all profile characters and app icons. Allowances renew each billing period without rollover. Local App Store prices may vary. Subscriptions and purchase restoration are handled inside the iPhone app. A Visual Plate account is required to purchase, restore and use a subscription.

<p align="center">
  <img src="public/screens/scan-menu.webp" width="280" alt="Visual Plate Scan menu screen with a Japanese menu inside the camera frame">
</p>

## What this repository contains

The public source for Visual Plate’s responsive marketing website and support and legal pages. The iPhone app and backend are maintained separately. This static website does not perform menu recognition or handle accounts or payments. Vercel Web Analytics measures aggregate page views on production domains; preview and local hosts are excluded. Page URL query strings and fragments are stripped, unknown paths are dropped, and no custom events or account identifiers are sent. Current privacy and analytics pages disclose this website measurement; pinned app consent snapshots remain unchanged.

- Menu scanning and dish discovery overview
- One-time free allowance and subscription FAQ
- App artwork, simulator captures of the app and story examples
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
| `public/screens/` | App screen captures, story examples and dish photos |
| `public/hero/`, `public/cutouts/` | Pictures of the opening scene and of the four steps |
| `src/review/` | Earlier SVG design compositions; not part of the published site |
| `scripts/build.mjs` | Static site build and content validation |
| `scripts/og-image.html` | Source of the share image `public/brand/og-image.png`; the render command is in the file |

Routes: `/`, `/support`, `/terms`, `/privacy`, `/analytics`, `/photo-improvement`, `/ai-processing`, `/credits`.

## Publication status

Visual Plate is available on the [App Store](https://apps.apple.com/app/id6825001762), and the site is live at [visualplate.app](https://visualplate.app). Prices and dish counts are the US App Store offer. The legal routes show the policies in force. Search engines may index the pages listed in `sitemap.xml`; versioned legal pages and the original `visual-plate.vercel.app` address are kept out. The website makes no AI requests.

Brand assets come from Visual Plate’s app resources. Bundling these assets does not grant permission to reuse the Visual Plate name or artwork.

## Support

General enquiries and app support: [hello@visualplate.app](mailto:hello@visualplate.app). Please do not send passwords, payment details or sensitive photos.

### Legal documents

Published policy sources are in `src/legal/`. Each current document has its own version folder; a changed text gets a new folder, and the page it replaces is kept byte for byte in `public/legal/`. `/analytics/` takes its text from the pinned notice the app records consent to (`public/legal/2026-12-04-analytics/`), so the two cannot differ. Versioned HTML and pinned hashes preserve the documents linked to consent records. Local review drafts are excluded from production builds. Support: support@visualplate.app.

On `visualplate.app` and `www.visualplate.app`, all published dated legal URLs (21 October, 22 October, Google sign-in and email-authentication revisions) redirect to the corresponding current policy pages, which display the domain support address. `vercel.json` limits these redirects to the custom domain: the original `visual-plate.vercel.app/legal/...` URLs used in consent records continue to serve their pinned document bytes.

### Website screen captures — 27 December 2026

The results, dish detail, Library, iPhone Duo and story images show the 1.0.6 design with a Japanese sample menu. They were captured in the iPhone simulator with sample dishes and photos placed in the app; they are not a real scan. `src/content/photo-credits.json` lists the photos. The phone images are 804 × 1748 WebP files. The iPhone Duo image comes from the inner display of an unfolded iPhone Duo simulator, placed in Apple’s device frame; the stories come from the app’s own export. Every iPhone capture is shown inside Apple’s iPhone 18 Pro (Silver) frame: `public/brand/iphone-18-pro-silver.webp` is laid over the capture by the `.device` rules in `src/styles.css`, so captures stay plain screenshots.

### Sections from the December draft — 14 December 2026

The story, questions and orange closing sections come from commit `441b9e6`; the rest of the page keeps the published layout. On phones, `site.js` points the `#download` links straight at the App Store; elsewhere they scroll to the closing section and its QR code. The fixed download card hides once the closing section, which has its own QR code, enters the window. Check layout changes in Safari itself: Playwright’s WebKit has missed a Safari-only fault. Avoid CSS `filter` on pictures; it drew a black square in WebKit.

### Four steps and the dish band — 27 December 2026

“From menu to meal” shows four steps in one row, laid out like the App Store pictures. Each `.shot` is a size container and everything inside it uses `cqw`, so a step scales like a picture. Up to 960 px the row scrolls sideways. There is no script; the section works without JavaScript.

The second and third steps are posters: the dish’s Japanese name as an SVG, the plate cut out over it, and the app’s own words on a card. The dish band below the iPhone Duo is one full-width photo with the same kind of card. Card texts repeat the app’s catalogue; change them together. The band’s card has no allergen list, because the yakitori in the photo has sesame seeds and the catalogue record does not list sesame.

### Plans — 14 December 2026

One panel holds the free dishes, the characters and the features all plans share on the left, and the three plans on the right. There is no separate character section. The plan cards have no buttons, because a plan can only be bought in the app. The counting rule (“Each dish from a new scan counts”) uses the wording of the app’s plans screen; change them together. Prices and dish counts come from `src/content/landing.json`, and the build fails if they differ from the approved offer.

### Hero scene — 27 December 2026

The opening is orange and is itself the table: the menu, the chopsticks and the plates lie directly on the page colour. It plays a 14-second loop: an iPhone comes in from below, scans the menu, shows the results screen, and a tap on Oyakodon opens its detail screen. It is CSS animation over the five pictures in `public/hero/` and `public/screens/detail-oyakodon.webp`, not a video file, so it stays sharp and needs no player.

`table.webp` is a see-through Blender render that holds only the objects and their shadows (a Japanese sample menu, chopsticks, tea, soy sauce and a cut-out photo of gyoza), so the orange always comes from `--accent`. It is wider and taller than the scene and its outer 6% fades to nothing, so no shadow ends in a straight line; keep both when rendering again. `table-soft.webp` is the same picture, blurred. `camera.webp`, `results.webp` and `rows.webp` are cut from simulator captures; the camera area is transparent and shows the same table. The scan line and the marks on the dish names illustrate the scan and are not app interface; neither is the darker row at the tap. The positions of the marks and rows in `src/styles.css` follow these pictures; change them together.

`--scene` on `.hero` is the scene’s height and everything inside is sized in `cqh`. `.hero` pulls itself up by exactly the top padding of `.page-shell` (100px, 86px up to 700px wide); change them together or a white strip appears. With reduced motion the results screen with its five dishes stands still; `src/site.js` waits for the pictures, rests the loop off screen and runs the pause button. WebKit’s `takeSnapshot` does not show running opacity animations: pause and seek them before taking a picture.
