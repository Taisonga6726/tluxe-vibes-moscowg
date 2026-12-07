# src

## Home page
- Home cards: `.home-card`, `--home-card-*` tokens, not catalog tokens. Why: own look.
- Hero picture: full-bleed scene, text-free except the painted name; live `HeroBannerText` over it from 1024px, below otherwise. Why: text animates.
- Hero scene has no frame or side fade, only a bottom dissolve on `.home-banner-art`; overlay positions are % of the scene and hidden below 1024px where it is cropped. Why: scene is the page backdrop.
- Hero ribbons are painted in the scene; `HeroLivingRibbons`/`HeroLogoRibbons` are kept unimported. Why: they were tied to the old framed picture.
- Hero logo: `.home-hero-logo` sits inside the scene under the ceiling from 1024px, above it otherwise. Why: owner wants the logo in the picture.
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
