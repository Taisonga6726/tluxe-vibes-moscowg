# src

## Home page
- Home cards: `.home-card`, `--home-card-*` tokens, not catalog tokens. Why: own look.
- Hero picture: text-free CDN pointer; live `HeroBannerText` over it from 1024px, below otherwise. Why: text animates.
- Hero edge mask on `.home-banner-art`; card glints CSS-only, reduced-motion safe. Why: owner's look.
- Hero ribbons: `HeroLivingRibbons` warps only ribbon zones, never portrait or name. Why: person still.
- Logo ribbons: `HeroLogoRibbons` draws CSS-blurred token-colour strands; no gold body on the right. Why: glow, not bands.
- Contacts: `ContactIcons` on home and catalog, signs via `BrandRoundIcon`. Why: one row.
- Home card surface: `--home-surface-*`, not `--home-card-*`. Why: VIBE extrusion uses the latter.
- Menu: `siteMenu` (`src/lib/home.ts`, tested), services only via «Каталог услуг». Why: no duplicate.
- Hero `VIBE CODE` 3D: extrusion on a `data-text` copy under the face. Why: clip-text has no shadow.
- Home background: once on `.home-page`; `.home-section` only spaces. Why: seamless.
- Home copy: `src/lib/home.ts`; services from `services` rows. Why: one source.
- Gold text: thin dark edge, no extrusion/glow. Why: sharp.
- Hero backdrop: owner's original golden hall with only the chandelier removed; never redraw the scene or the person; `.home-hero-vault` (CSS) carries the hall light up to the logo. Why: owner's rule.
- Icon art: owner's satin PNG pointers `src/assets/icons/brand-icon-<sign>.png.asset.json`, picked up by name; drawn sign only where none exists. Why: add icons without code.
- Round icons: thin rim; rim glint and stars live in `BrandRoundIcon`/`.brand-round-icon`, CSS-only. Why: every icon sparkles alike.
