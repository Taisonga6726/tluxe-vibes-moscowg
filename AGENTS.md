
## Cases (portfolio)
- Case pages are data-driven: one row in the `cases` table per case, rendered by `src/pages/CaseDetail.tsx` at `/cases/:slug`. Why: new cases are added as rows, without code changes.
- Case media lives in the `service-images` bucket under `cases/<slug>/`. Why: one place for admin-managed media.
- Display rules for a case (empty blocks hidden, project link only for a real URL) live in `src/lib/cases.ts` with tests. Why: the owner's rules must not regress.
- Legacy `/case/:id` + `src/lib/serviceImages.ts` hold invented demo cases; do not extend them. Why: they are retired when the catalog is replaced.
- Schema changes go through `lov_database--migration` (drizzle/migrations). Why: it is the applied migration history.
