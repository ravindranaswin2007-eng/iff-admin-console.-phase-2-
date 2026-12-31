# IFF Admin Console — Phase 2
Standalone frontend demo. No backend, authentication, live publishing or production connection. Never enter real applicant data or secrets.
## Run locally
Clone this repository, open its folder and run `python3 -m http.server 8000` (Windows: `py -m http.server 8000`). Open http://localhost:8000/. No npm install or build required. For a hosted preview deploy this repository as a static site separately from Phase 1.
## Files
- index.html: accessible page shell and editor dialog
- styles.css: responsive light IFF-inspired theme
- app.mjs: page navigation, form rendering, demo storage and UI actions
- schema.mjs: fields, page names, status and proposed roles
- model.mjs: demo records, validation, CRUD, audit and CSV
- tests.mjs: model smoke tests; run node --test tests.mjs (Node 20+).
## Handover
Clone Phase 1 separately; do not merge this repo into it. Confirm page/section mapping against the actual website. Replace local state operations in app.mjs with an API adapter for authenticated list/create/update/delete/reorder/publish endpoints. Implement server-side authorization, validation, audit and revision persistence. Store media in object storage with signed upload/download URLs; replace data URLs with asset IDs. Public site should consume only published content via read-only API or generated snapshots. Use environment configuration for API base URL; never commit credentials. Role selector is simulation only. Local demo uploads are limited to 1 MB each and browser storage quota applies. Preview is record-level, not a pixel-identical public page.
## Review checklist
Open each page; add/edit/delete a demo record; reload; replace a hero image; reorder hero slots; change CRM status and export CSV; test narrow mobile viewport and keyboard navigation. Confirm production remains unchanged. Browser QA and exact public-page mapping must be completed before acceptance.
