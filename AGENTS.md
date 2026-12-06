
## Cases (portfolio)
- Case pages are data-driven: one row in the `cases` table per case, rendered by `src/pages/CaseDetail.tsx` at `/cases/:slug`. Why: new cases are added as rows, without code changes.
- Case media lives in the `service-images` bucket under `cases/<slug>/`. Why: one place for admin-managed media.
- Display rules for a case (empty blocks hidden, project link only for a real URL) live in `src/lib/cases.ts` with tests. Why: the owner's rules must not regress.
- Legacy `src/pages/CasePage.tsx` + `src/lib/serviceImages.ts` (invented demo cases) are retired: `/case/:id` redirects to `/catalog`; keep the files, never import them. Why: the owner asked not to delete source materials.
- Schema changes go through `lov_database--migration` (drizzle/migrations). Why: it is the applied migration history.

## Services catalog
- Catalog-specific visual styles and cards are isolated from shared service cards so catalog restyling does not alter the home page.
- Public pages read only `services` rows with `is_active = true`, ordered by `number`; a retired service is hidden with `is_active = false`, never deleted. Why: old rows are kept as source material.
- Price format, service numbering, shown blocks, the turnkey offer and the price note live in `src/lib/catalog.ts` with tests. Why: the owner's display rules must not regress.
- Service → examples → cases: `/service/:id/examples` lists published `cases` by `service_id`. Why: a service can have several cases without code changes.
