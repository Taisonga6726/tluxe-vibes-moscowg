# src

## Home page
- Home cards: `.home-card`, `--home-card-*` tokens, not catalog tokens. Why: own look.
- Hero picture: full-bleed scene, text-free except the painted name; live `HeroBannerText` over it from 1024px, below otherwise. Why: text animates.
- Hero scene has no frame or side fade, only a bottom dissolve on `.home-banner-art`; overlay positions are % of the scene and hidden below 1024px where it is cropped. Why: scene is the page backdrop.
- Living hero: `HeroLivingScene` (WebGL) moves only the zones texture areas (R sky, G sea, B edge ribbons); person, table, columns, ceiling, painted name stay still; scene and zones are cropped together. Why: one crop, nothing drifts behind the person.
- Hero lettering: `VIBE CODE` owns its glowing line (`::after`), top with the headline, bottom with the lead; logo `.home-hero-logo` in the ceiling strip from 1024px. Why: owner's alignment.
- Contacts: `ContactIcons` on home and catalog, signs via `BrandRoundIcon`. Why: one row.
- Home card surface: `--home-surface-*`, not `--home-card-*`. Why: VIBE extrusion uses the latter.
- Menu: `siteMenu` (`src/lib/home.ts`, tested), services only via «Каталог услуг». Why: no duplicate.
- Hero `VIBE CODE` 3D: extrusion on a `data-text` copy under the face. Why: clip-text has no shadow.
- Home background: once on `.home-page`; `.home-section` only spaces. Why: seamless.
- Home copy: `src/lib/home.ts`; services from `services` rows. Why: one source.
- Gold text: thin dark edge, no extrusion/glow. Why: sharp.
- Hero backdrop: never regenerate the person; paste original pixels, light-only colour fit allowed; no CSS-drawn arcs or top fade. Why: owner's rule.
- Icon art: owner's satin PNG pointers `src/assets/icons/brand-icon-<sign>.png.asset.json`, picked up by name; drawn sign only where none exists. Why: add icons without code.
- Round icons: thin rim; rim glint and stars live in `BrandRoundIcon`/`.brand-round-icon`, CSS-only. Why: every icon sparkles alike.
- Under the hero: project title + subtitle, then intro, then «Каталог услуг». Why: owner's order.
