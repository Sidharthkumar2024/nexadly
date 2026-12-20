# Public experience refresh - 2026-12-20

## Scope

Installed the upstream UI UX Pro Max skill under `.agents/skills/ui-ux-pro-max`, retaining its MIT license and source revision. The global skill already existed; this project installation is versioned for future checkouts. Design decisions and overrides are in `design-system/nexadly-editorial`.

Replaced the public header/footer ribbon presentation with a simple Nexadly wordmark, used Inter for readable text and headings, and replaced decorative home mockups with a useful product navigator and consistent product cards. Original owned product film and two captioned Hindi explainers are present on the homepage with user-controlled playback.

Lipi Now is included in the six-product directory, menus, footer, homepage feature and `/products/lipi-now/`, with features, setup workflow, compatibility notes, FAQ, canonical metadata and sitemap entry. Source: https://lipinow.com/ inspected on 2026-12-20. Product page content is paraphrased from the public offering; no universal printer or real-order acceptance claim is made. Current downloads, plans and signing status stay on the product website.

## Validation

Corporate private and public builds and metadata/link checks passed. Mobile 375px and desktop 1440px layouts were inspected. The product menu and Lipi Now detail navigation worked, with no horizontal overflow in the inspected views. Homepage contains three owned videos. Preview remains noindex. These are local and source results, not production deployment.

## Brand restoration and product journal follow-up

Restored the original Nexadly ribbon logo in corporate header/footer and the official mark in the Nexa Flow public lockup. Product cards again include their original illustrative visuals, with matched card heights, gentle depth and reduced-motion-safe hover feedback.

Added six original full-length guides, one for each product, through `src/productJournal.mjs`. All six appear on the homepage and Blog & guides index, link to their product pages and are included in the public sitemap with article metadata. Existing general guides are retained. Copy explains workflows and dependencies without asserting untested provider or hardware acceptance. Corporate checks passed for 63 HTML pages and 7,324 internal links/assets. Desktop product tiles measured equal height; inspected homepage and Lipi Now article reflowed at 375px without horizontal overflow.
