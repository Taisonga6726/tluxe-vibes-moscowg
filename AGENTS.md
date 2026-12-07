
## Cases (portfolio)
- Case pages are data-driven: one row in the `cases` table per case, rendered by `src/pages/CaseDetail.tsx` at `/cases/:slug`. Why: new cases are added as rows, without code changes.
- Case media lives in the `service-images` bucket under `cases/<slug>/`. Why: one place for admin-managed media.
- Display rules for a case live in `src/lib/cases.ts` with tests: hide empty blocks, always reserve the bottom project action and disable it without a real URL. Why: owners can supply work links later without fake destinations.
- Render the enlarged case gallery through a document-body portal. Why: page decoration stacking contexts must not put gallery controls behind the site header.
- Portfolio navigation uses published cases belonging to active services in service-number/sort-order sequence, cycling to the first; reset scroll and media on navigation. Why: visitors can browse projects consecutively without stale playback or returning to the catalog.
- Hydrate the admin view from the real auth session and subscribe to session changes, never a browser-storage flag. Why: existing signed-in sessions must open the panel without bypassing authentication.
- Legacy `src/pages/CasePage.tsx` + `src/lib/serviceImages.ts` (invented demo cases) are retired: `/case/:id` redirects to `/catalog`; keep the files, never import them. Why: the owner asked not to delete source materials.
- Schema changes go through `lov_database--migration` (drizzle/migrations). Why: it is the applied migration history.

## Services catalog
- All live-page actions use the shared Button variants and global button tokens; page wrappers must not override button colours. Why: primary, secondary and icon actions remain visually consistent across dark and light surfaces.
- Catalog and portfolio visual styles are scoped to their page wrappers; shared service cards and home-page branding stay independent. Why: one brand system across the catalog-to-case flow without restyling the home page.
- Use BrandServiceIcon for numbered service imagery and BrandPortfolioHeader for examples/case headers. Why: new cases inherit consistent brand presentation without per-case layout changes.
- Use BrandSilkBackground only inside catalog/portfolio wrappers, with noninteractive sticky decorative layers and reduced-motion fallback. Why: continuous edge ornament stays behind content without affecting other pages or controls.
- Share light-card surface and text tokens across catalog, service detail and portfolio wrappers, with ornament composited above the page background and below content. Why: all catalog-to-case transitions remain visually consistent without changing the global theme.
- Public pages read only `services` rows with `is_active = true`, ordered by `number`; a retired service is hidden with `is_active = false`, never deleted. Why: old rows are kept as source material.
- Price format, service numbering, shown blocks, the turnkey offer and the price note live in `src/lib/catalog.ts` with tests. Why: the owner's display rules must not regress.
- The examples page ends with «Назад в каталог» and the next active service by number (wrapping to the first) via `nextService` in `src/lib/catalog.ts`. Why: visitors browse services consecutively from the bottom of the page.
- Service → examples → cases: `/service/:id/examples` lists published `cases` by `service_id`. Why: a service can have several cases without code changes.
- The edge ornament image is a transparent cut-out (ribbons only), drawn with normal blending above the page background and below content. Why: an opaque image shows as a rectangular slab over the background.
- Animate the side ornament with separate original-colour transparent ribbon layers and downward travelling canvas deformation; pause offscreen, in hidden tabs and for reduced motion. Why: the ribbons must bend independently without hue transformation or shifted duplicate overlays.
- Light-card headings, body text and accent labels read the shared `--catalog-card-heading`, `--catalog-card-body` and `--catalog-card-accent` tokens. Why: one heading colour and one text colour across catalog, service, examples and case cards.

## Informational-site phase
- Keep the public app read-only: redirect retired admin/cart routes to the catalog and leave their source files unimported. Why: this phase presents services and portfolio without collecting orders or offering administration.
- Limit browser database access to active services and published cases; deny order access and storage writes. Why: hiding administrative UI does not secure data.
- Define retired public routes in `src/lib/site.ts` and test their destinations. Why: direct old links must not reactivate deferred workflows.

## Navigation and page titles
- Scroll reset on forward navigation lives only in `src/components/ScrollToTop.tsx` (skips browser Back/Forward); pages do not reset scroll themselves. Why: every new page opens from the top without breaking Back.
- Site-level title, description and language live in `index.html`; each page sets its tab title through `usePageTitle`. Why: crawlers read only the static head, visitors see the page name in the tab.

## Home page
- Home cards (reasons and `ServiceCard`) use the `.home-card` surface and `--home-card-*` tokens in `src/index.css`, separate from catalog tokens. Why: the home page keeps its own dark-turquoise gold look without coupling to catalog wrappers.
- Hero picture: text-free CDN pointer (name block painted); wording is live text in `HeroBannerText`, over the picture from 1024px, below it otherwise. Why: text animates, stays readable.
- Hero edge mask on `.home-banner-art`; card outline/glints CSS-only, reduced-motion safe. Why: owner's look.
- Hero ribbons: `HeroLivingRibbons` warps only feathered ribbon zones, never portrait or name. Why: ribbons alive, person still.
- Logo ribbons: `HeroLogoRibbons` canvas draws token-coloured strands from the measured logo into the banner's arc points; non-interactive, paused offscreen/hidden, static for reduced motion. Why: ornament starts at the logo.
- Hero `VIBE CODE` is raised: extrusion on a `data-text` copy under the gradient face; note line types left-aligned. Why: clip-text can't carry shadows; typing reads left to right.
- Home background: once on `.home-page`; `.home-section` only spaces. Why: seamless.
- Home copy: `src/lib/home.ts`; service text/prices from `services` rows. Why: one source.
- Gold text: thin dark edge, no extrusion/glow. Why: sharp.
