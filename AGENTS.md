# Architecture rules
- Deduplicate React and React DOM and pre-optimize core React/router/head dependencies in Vite to prevent mixed runtime instances after dependency updates.
- Treat design.md as the single editable style source; the Vite design plugin generates shared CSS/button tokens and Tailwind reads its scales to prevent visual drift.
- Membership pages (landing in both languages, quiz, archive) reuse the global brand header/footer plus a membership sub-bar whose destinations live in the typed brand module; header bar heights are published as CSS variables so content and the quiz frame offset correctly. Preserve public quiz/archive URLs and the legacy English redirect to retain bookmarks.
- Store brand destinations and business contact/order constraints in a typed shared module so homepage and upcoming pages use consistent navigation and values.
- Keep product specifications, prices, available sizes and WhatsApp message builders in a tested typed catalog; quote forms validate locally and open WhatsApp without storing data or creating payments.
- Keep service request builders in a tested typed module and reuse one local WhatsApp form for event and contact requests; keep draft Journal content in a shared catalog so listing and articles stay aligned.
- Keep route SEO and floating WhatsApp eligibility in a tested shared catalog; mount Helmet metadata separately from page content and use optimized public share renditions of the actual page images. Static fallback metadata and LocalBusiness live in index.html; client metadata does not provide server-rendered social previews.

- Keep each home section in a separate component composed in the home page, so section changes remain isolated from the rest of the landing.
- Share optimized owner photographs and Spanish alt text through a typed photo catalog backed by CDN pointers; preserve originals and do not substitute a different product for missing photographs.
- Keep monthly capsule preview eligibility in a typed data module with rule tests; the showcase is promotional presentation, not an authentication or content-access gate.
- Keep available capsule editions and their assets in one typed catalog shared by the home showcase and public archive, so piece details and sample eligibility cannot drift between views.
- Load editorial fonts through the shared idempotent hook on each editorial view, so direct archive visits retain the same typography as the home.
- Select quiz result photos by season and the existing outfit color indices; share weekend assets for identical combinations so photography stays aligned with recommendation logic.
- Place gallery photos through the typed gallery catalog (owner batches listed in their own typed batch module), whose filename-prefix rule assigns each photo to its page gallery; galleries open a shared lightbox and render nothing when empty, so new batches only need catalog entries.
- Keep membership promotion and ad tracking (checkout link, price copy, banners, slide-in eligibility, Pixel and Google Ads conversion mapping) in one tested typed module; one delegated tracker handles link clicks and quiz-frame messages, and Google Ads loads only after the shared consent module permits advertising, so membership and quiz content never need editing to be tracked.
