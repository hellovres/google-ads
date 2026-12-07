# Repository instructions

## Secondary page design contract

This applies to secondary pages, article templates, category hubs and any new
layout module under `src/pages/[category]/`, `src/components/article/` or
`src/components/CategoryHubShowcase.astro`.

Before implementing or reviewing those pages:

1. Read `docs/secondary-page-design-constraints.md`.
2. Select one primary layout: narrative, comparison, timeline/route or visual
   discovery. A page may use one supporting module, but the primary layout must
   remain clear.
3. Follow the page-to-layout mapping in the constraint document.
4. Do not use a generic article list or repeated equal card grid as the primary
   content structure.
5. Preserve the shared page shell: one H1, breadcrumb, quick decision summary,
   content-appropriate module and verification information.
6. Run `npm run check:qa` and `npm run build` after layout or content changes.

If a requested design conflicts with the constraint document, update the
constraint document explicitly before changing the implementation.
